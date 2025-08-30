import { supabase } from "@/integrations/supabase/client";

export type Platform = "github" | "leetcode" | "codeforces" | "codechef";

const ENDPOINTS = {
  leetcode: 'https://leetcode-stats-api.herokuapp.com',
  leetcodeGraphQL: 'https://leetcode.com/graphql',
} as const;

export type PlatformConnection = {
  platform: Platform;
  username: string;
  access_token?: string | null;
};

// Simple in-memory cache (5 minutes)
const CACHE_MS = 5 * 60 * 1000;
const cache = new Map<string, { data: any; ts: number }>();
function getFromCache<T>(key: string): T | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.ts > CACHE_MS) {
    cache.delete(key);
    return null;
  }
  return hit.data as T;
}
function setCache(key: string, data: any) {
  cache.set(key, { data, ts: Date.now() });
}

export async function getUserPlatformConnections(userId: string) {
  const { data, error } = await supabase
    .from("platform_connections")
    .select("platform, username, access_token")
    .eq("user_id", userId)
    .eq("is_active", true);
  if (error) throw error;
  return (data || []) as PlatformConnection[];
}

export async function upsertPlatformConnection(userId: string, conn: PlatformConnection) {
  const { error } = await supabase.from("platform_connections").upsert({
    user_id: userId,
    platform: conn.platform,
    username: conn.username,
    access_token: conn.access_token ?? null,
    is_active: true,
  }, { onConflict: "user_id,platform" });
  if (error) throw error;
}

// GitHub public stats
export async function fetchGithubStats(username: string, token?: string, force = false) {
  const cacheKey = `github_${username}`;
  if (!force) {
    const cached = getFromCache<{ followers: number; following: number; publicRepos: number; stars: number }>(cacheKey);
    if (cached) return cached;
  }
  const headers: Record<string, string> = { "Accept": "application/vnd.github+json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const userResp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers });
  if (!userResp.ok) throw new Error("GitHub user not found");
  const user = await userResp.json();

  const reposResp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`, { headers });
  const repos = reposResp.ok ? await reposResp.json() : [];
  const stars = Array.isArray(repos) ? repos.reduce((sum: number, r: any) => sum + (r.stargazers_count || 0), 0) : 0;

  const result = {
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    publicRepos: user.public_repos ?? 0,
    stars,
  };
  setCache(cacheKey, result);
  return result;
}

// LeetCode (unofficial) – scrape public profile JSON endpoint
export async function fetchLeetCodeStats(username: string, force = false) {
  const cacheKey = `leetcode_${username}`;
  if (!force) {
    const cached = getFromCache<{ problemsSolved: number; easy: number; medium: number; hard: number; ranking: number | null }>(cacheKey);
    if (cached) return cached;
  }
  // Avoid CORS errors in the browser: call from server/proxy only
  if (typeof window !== 'undefined') {
    throw new Error('LeetCode fetch blocked by CORS in browser - use server proxy');
  }
  // Try official GraphQL (may be blocked by CORS in browsers)
  try {
    const body = {
      query: `\n        query getUserProfile($username: String!) {\n          matchedUser(username: $username) {\n            username\n            submitStatsGlobal { acSubmissionNum { difficulty count } }\n            profile { ranking }\n          }\n        }\n      `,
      variables: { username }
    };
    const resp = await fetch(ENDPOINTS.leetcodeGraphQL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (resp.ok) {
      const json = await resp.json();
      const matched = json?.data?.matchedUser;
      const list = matched?.submitStatsGlobal?.acSubmissionNum || [];
      const byDiff = (diff: string) => list.find((x: any) => (x.difficulty || "").toLowerCase() === diff)?.count || 0;
      const total = list.reduce((s: number, x: any) => s + (x.count || 0), 0);
      const result = {
        problemsSolved: total,
        easy: byDiff("easy"),
        medium: byDiff("medium"),
        hard: byDiff("hard"),
        ranking: matched?.profile?.ranking ?? null,
      };
      setCache(cacheKey, result);
      return result;
    }
  } catch (_) {
    // fall through
  }
  try {
    const resp = await fetch(`${ENDPOINTS.leetcode}/${encodeURIComponent(username)}`);
    if (resp.ok) {
      const j = await resp.json();
      const result = {
        problemsSolved: j?.totalSolved ?? 0,
        easy: j?.easySolved ?? 0,
        medium: j?.mediumSolved ?? 0,
        hard: j?.hardSolved ?? 0,
        ranking: j?.ranking ?? null,
      };
      setCache(cacheKey, result);
      return result;
    }
  } catch (_) {
    // fall through
  }
  throw new Error("LeetCode data unavailable");
}

// Codeforces public API
export async function fetchCodeforcesStats(handle: string, force = false) {
  const cacheKey = `codeforces_${handle}`;
  if (!force) {
    const cached = getFromCache<{ rating: number; maxRating: number; rank: string; maxRank: string; problemsSolved: number }>(cacheKey);
    if (cached) return cached;
  }

  const resp = await fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`);
  if (!resp.ok) throw new Error("Codeforces handle not found");
  const json = await resp.json();
  const u = json?.result?.[0];
  // Also fetch submissions to compute unique problems solved
  let problemsSolved = 0;
  try {
    const subResp = await fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=1000`);
    if (subResp.ok) {
      const s = await subResp.json();
      const accepted = (s?.result || []).filter((x: any) => x.verdict === 'OK');
      const uniq = new Set<string>();
      for (const it of accepted) {
        const pid = `${it.problem?.contestId}-${it.problem?.index}`;
        uniq.add(pid);
      }
      problemsSolved = uniq.size;
    }
  } catch (_) {}

  const result = {
    rating: u?.rating ?? 0,
    maxRating: u?.maxRating ?? 0,
    rank: u?.rank ?? "",
    maxRank: u?.maxRank ?? "",
    problemsSolved,
  };
  setCache(cacheKey, result);
  return result;
}

// CodeChef – there is no simple public JSON; use placeholder until backend proxy is added
export async function fetchCodechefStats(username: string) {
  // Placeholder: return minimal structure; replace with server proxy later
  return {
    rating: null,
    stars: null,
    contests: null,
  };
}

export async function saveAnalyticsMetrics(userId: string, platform: Platform, metrics: Record<string, number>) {
  const date = new Date().toISOString().slice(0, 10);
  const rows = Object.entries(metrics).map(([metric_type, metric_value]) => ({
    user_id: userId,
    platform,
    metric_type,
    metric_value,
    date,
  }));
  if (rows.length === 0) return;
  const { error } = await supabase.from("analytics_data").upsert(rows, { onConflict: "user_id,platform,metric_type,date" });
  if (error) throw error;
}

export type AnalyticsRow = { platform: Platform; metric_type: string; metric_value: number; date: string };

export async function getAnalyticsRows(userId: string, sinceISO?: string) {
  let q = supabase
    .from("analytics_data")
    .select("platform, metric_type, metric_value, date")
    .eq("user_id", userId)
    .order("date", { ascending: true });
  if (sinceISO) q = q.gte("date", sinceISO);
  const { data, error } = await q;
  if (error) throw error;
  return (data || []) as AnalyticsRow[];
}


