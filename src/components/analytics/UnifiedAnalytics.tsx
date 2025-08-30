import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, Plus, Edit } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { 
  fetchGithubStats,
  fetchLeetCodeStats,
  fetchCodeforcesStats,
  fetchCodechefStats,
  getUserPlatformConnections,
  upsertPlatformConnection,
  saveAnalyticsMetrics,
  getAnalyticsRows,
  type Platform
} from "@/integrations/analytics/fetchers";


const skillProgress = [
  { skill: "Data Structures", progress: 85, category: "Core CS" },
  { skill: "Algorithms", progress: 78, category: "Core CS" },
  { skill: "System Design", progress: 62, category: "Architecture" },
  { skill: "React/Frontend", progress: 92, category: "Web Dev" },
  { skill: "Node.js/Backend", progress: 74, category: "Web Dev" },
  { skill: "Machine Learning", progress: 45, category: "AI/ML" },
  { skill: "DevOps/AWS", progress: 58, category: "Infrastructure" },
  { skill: "Cybersecurity", progress: 33, category: "Security" }
];

const interviewData = [
  { company: "Google", stage: "Technical", status: "Completed", score: 85, date: "2024-01-15" },
  { company: "Meta", stage: "System Design", status: "Scheduled", score: null, date: "2024-01-22" },
  { company: "Amazon", stage: "Final", status: "Passed", score: 92, date: "2024-01-10" },
  { company: "Netflix", stage: "Behavioral", status: "In Progress", score: null, date: "2024-01-18" }
];

const goals = [
  { id: 1, title: "Solve 300 LeetCode Problems", current: 245, target: 300, deadline: "2024-02-01", category: "Coding" },
  { id: 2, title: "Complete System Design Course", current: 8, target: 12, deadline: "2024-01-31", category: "Learning" },
  { id: 3, title: "Get 5 Interview Offers", current: 3, target: 5, deadline: "2024-03-01", category: "Career" },
  { id: 4, title: "Contribute to 3 Open Source Projects", current: 1, target: 3, deadline: "2024-04-01", category: "GitHub" }
];

const performanceMetrics = [
  { metric: "Problem Solving Speed", value: 78, change: "+12%" },
  { metric: "Code Quality Score", value: 85, change: "+8%" },
  { metric: "Interview Success Rate", value: 73, change: "+15%" },
  { metric: "Learning Velocity", value: 92, change: "+5%" }
];

export default function UnifiedAnalytics() {
  const { user } = useAuth();
  const [newGoal, setNewGoal] = useState({ title: "", target: "", deadline: "", category: "Coding" });
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [usernames, setUsernames] = useState<Record<Platform, string>>({
    github: "",
    leetcode: "",
    codeforces: "",
    codechef: "",
  });
  const [loadingStats, setLoadingStats] = useState<Record<Platform, boolean>>({
    github: false,
    leetcode: false,
    codeforces: false,
    codechef: false,
  });
  const [stats, setStats] = useState<{ 
    github?: { followers: number; following: number; publicRepos: number; stars: number };
    leetcode?: { problemsSolved: number; easy: number; medium: number; hard: number; ranking: number | null };
    codeforces?: { rating: number; maxRating: number; rank: string; maxRank: string };
    codechef?: { rating: number | null; stars: number | null; contests: number | null };
  }>({});
  const [overviewSeries, setOverviewSeries] = useState<Array<{ date: string; github?: number; leetcode?: number; codeforces?: number; codechef?: number }>>([]);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [dbPlatform, setDbPlatform] = useState<{ 
    github?: { followers: number; following: number; publicRepos: number; stars: number };
    leetcode?: { problemsSolved: number; easy: number; medium: number; hard: number; ranking: number | null };
    codeforces?: { rating: number; maxRating: number; rank: string; maxRank: string };
    codechef?: { rating: number | null; stars: number | null; contests: number | null };
  }>({});
  const [syncing, setSyncing] = useState(false);

  const addNewGoal = () => {
    if (newGoal.title && newGoal.target && newGoal.deadline) {
      setNewGoal({ title: "", target: "", deadline: "", category: "Coding" });
      setShowAddGoal(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    let ignore = false;
    (async () => {
      try {
        const conns = await getUserPlatformConnections(user.id);
        if (ignore) return;
        const next: Record<Platform, string> = { github: "", leetcode: "", codeforces: "", codechef: "" };
        conns.forEach(c => { next[c.platform] = c.username || ""; });
        setUsernames(next);
      } catch (e) {
        // noop
      }
    })();
    return () => { ignore = true; };
  }, [user]);

  const saveConnection = async (platform: Platform) => {
    if (!user) return;
    await upsertPlatformConnection(user.id, { platform, username: usernames[platform] });
    await fetchPlatformStats(platform);
    await refreshRows();
  };

  const fetchPlatformStats = async (platform: Platform) => {
    const username = usernames[platform];
    if (!username) return;
    setLoadingStats(prev => ({ ...prev, [platform]: true }));
    try {
      if (platform === "github") {
        const s = await fetchGithubStats(username);
        setStats(prev => ({ ...prev, github: s }));
        if (user) {
          try {
            await saveAnalyticsMetrics(user.id, "github", {
              followers: s.followers,
              following: s.following,
              publicRepos: s.publicRepos,
              stars: s.stars,
            });
          } catch (e) {
            // ignore persistence errors in UI
            // console.warn('save github metrics failed', e);
          }
        }
      } else if (platform === "leetcode") {
        try {
          const s = await fetchLeetCodeStats(username);
          setStats(prev => ({ ...prev, leetcode: s }));
          if (user) {
            try {
              await saveAnalyticsMetrics(user.id, "leetcode", {
                problemsSolved: s.problemsSolved,
                easy: s.easy,
                medium: s.medium,
                hard: s.hard,
                ranking: s.ranking ?? 0,
              });
            } catch {}
          }
        } catch {
          // CORS or API failure; skip silently
        }
      } else if (platform === "codeforces") {
        const s = await fetchCodeforcesStats(username);
        setStats(prev => ({ ...prev, codeforces: s }));
        if (user) {
          try {
            await saveAnalyticsMetrics(user.id, "codeforces", {
              rating: s.rating,
              maxRating: s.maxRating,
            });
          } catch {}
        }
      } else if (platform === "codechef") {
        const s = await fetchCodechefStats(username);
        setStats(prev => ({ ...prev, codechef: s }));
        if (user) {
          try {
            const rating = s.rating ?? 0;
            const stars = s.stars ?? 0;
            const contests = s.contests ?? 0;
            await saveAnalyticsMetrics(user.id, "codechef", { rating, stars, contests });
          } catch {}
        }
      }
    } finally {
      setLoadingStats(prev => ({ ...prev, [platform]: false }));
    }
  };

  const syncAll = async () => {
    if (!user) return;
    setSyncing(true);
    try {
      // Refresh usernames from DB in case Profile was updated elsewhere
      const conns = await getUserPlatformConnections(user.id);
      const next: Record<Platform, string> = { github: "", leetcode: "", codeforces: "", codechef: "" };
      const platformsToSync: Platform[] = [];
      conns.forEach((c) => {
        if (c.username) {
          next[c.platform as Platform] = c.username;
          platformsToSync.push(c.platform as Platform);
        }
      });
      setUsernames(next);

      if (platformsToSync.length) {
        // Force-refresh to bypass cache
        await Promise.all(platformsToSync.map(async (p) => {
          const username = next[p];
          if (!username) return;
          setLoadingStats(prev => ({ ...prev, [p]: true }));
          try {
            if (p === 'github') {
              const s = await fetchGithubStats(username, undefined, true);
              setStats(prev => ({ ...prev, github: s }));
              await saveAnalyticsMetrics(user.id, 'github', {
                followers: s.followers,
                following: s.following,
                publicRepos: s.publicRepos,
                stars: s.stars,
              });
            } else if (p === 'leetcode') {
              const s = await fetchLeetCodeStats(username, true);
              setStats(prev => ({ ...prev, leetcode: s }));
              await saveAnalyticsMetrics(user.id, 'leetcode', {
                problemsSolved: s.problemsSolved,
                easy: s.easy,
                medium: s.medium,
                hard: s.hard,
                ranking: s.ranking ?? 0,
              });
            } else if (p === 'codeforces') {
              const s = await fetchCodeforcesStats(username, true);
              setStats(prev => ({ ...prev, codeforces: s }));
              await saveAnalyticsMetrics(user.id, 'codeforces', {
                rating: s.rating,
                maxRating: s.maxRating,
              });
            } else if (p === 'codechef') {
              const s = await fetchCodechefStats(username);
              setStats(prev => ({ ...prev, codechef: s }));
              await saveAnalyticsMetrics(user.id, 'codechef', {
                rating: s.rating ?? 0,
                stars: s.stars ?? 0,
                contests: s.contests ?? 0,
              });
            }
          } finally {
            setLoadingStats(prev => ({ ...prev, [p]: false }));
          }
        }));
      }
      await refreshRows();
    } finally {
      setSyncing(false);
    }
  };

  const refreshRows = async () => {
    if (!user) return;
    setLoadingOverview(true);
    try {
      const since = new Date();
      since.setDate(since.getDate() - 90);
      const rows = await getAnalyticsRows(user.id, since.toISOString().slice(0,10));
      // group by date
      const byDate: Record<string, { date: string; github?: number; leetcode?: number; codeforces?: number; codechef?: number }> = {};
      const latestByPlatform: Record<Platform, Record<string, number>> = {
        github: {}, leetcode: {}, codeforces: {}, codechef: {}
      };
      for (const r of rows) {
        if (!byDate[r.date]) byDate[r.date] = { date: r.date } as any;
        if (r.platform === "leetcode") {
          if (r.metric_type === "problemsSolved") byDate[r.date].leetcode = r.metric_value;
          latestByPlatform.leetcode[r.metric_type] = r.metric_value;
        } else if (r.platform === "github") {
          // use composite: publicRepos + stars
          if (r.metric_type === "publicRepos") {
            const current = byDate[r.date].github ?? 0;
            byDate[r.date].github = current + r.metric_value;
          } else if (r.metric_type === "stars") {
            const current = byDate[r.date].github ?? 0;
            byDate[r.date].github = current + r.metric_value;
          }
          latestByPlatform.github[r.metric_type] = r.metric_value;
        } else if (r.platform === "codeforces") {
          if (r.metric_type === "rating") byDate[r.date].codeforces = r.metric_value;
          latestByPlatform.codeforces[r.metric_type] = r.metric_value;
        } else if (r.platform === "codechef") {
          if (r.metric_type === "rating") byDate[r.date].codechef = r.metric_value;
          latestByPlatform.codechef[r.metric_type] = r.metric_value;
        }
      }
      const series = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
      setOverviewSeries(series);

      // Map latest metrics to platform card shapes
      const nextDbPlatform: typeof dbPlatform = {};
      if (Object.keys(latestByPlatform.github).length) {
        nextDbPlatform.github = {
          followers: latestByPlatform.github["followers"] ?? 0,
          following: latestByPlatform.github["following"] ?? 0,
          publicRepos: latestByPlatform.github["publicRepos"] ?? 0,
          stars: latestByPlatform.github["stars"] ?? 0,
        };
      }
      if (Object.keys(latestByPlatform.leetcode).length) {
        nextDbPlatform.leetcode = {
          problemsSolved: latestByPlatform.leetcode["problemsSolved"] ?? 0,
          easy: latestByPlatform.leetcode["easy"] ?? 0,
          medium: latestByPlatform.leetcode["medium"] ?? 0,
          hard: latestByPlatform.leetcode["hard"] ?? 0,
          ranking: (latestByPlatform.leetcode["ranking"] ?? 0) || null,
        };
      }
      if (Object.keys(latestByPlatform.codeforces).length) {
        nextDbPlatform.codeforces = {
          rating: latestByPlatform.codeforces["rating"] ?? 0,
          maxRating: latestByPlatform.codeforces["maxRating"] ?? 0,
          rank: "",
          maxRank: "",
        };
      }
      if (Object.keys(latestByPlatform.codechef).length) {
        nextDbPlatform.codechef = {
          rating: latestByPlatform.codechef["rating"] ?? null,
          stars: latestByPlatform.codechef["stars"] ?? null,
          contests: latestByPlatform.codechef["contests"] ?? null,
        };
      }
      setDbPlatform(nextDbPlatform);
    } finally {
      setLoadingOverview(false);
    }
  };

  useEffect(() => {
    refreshRows();
  }, [user]);

  return (
    <div className="min-h-screen bg-background pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-orbitron font-bold mb-4">
            <span className="gradient-cyber bg-clip-text text-transparent">Unified Progress Analytics</span>
          </h1>
          <p className="text-muted-foreground text-lg">Track your coding journey across platforms with insights and goals.</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="platforms">Platforms</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric) => (
                <Card key={metric.metric} className="hover-glow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{metric.metric}</p>
                        <p className="text-3xl font-orbitron font-bold text-primary">{metric.value}%</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4 text-neon-green" />
                        <span className="text-sm text-neon-green font-medium">{metric.change}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="hover-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <span>Monthly Progress Across Platforms</span>
                </CardTitle>
                <CardDescription>Track your coding activity and growth over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={overviewSeries}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="leetcode" name="LeetCode" fill="#8b5cf6" />
                    <Bar dataKey="github" name="GitHub" fill="#06b6d4" />
                    <Bar dataKey="codeforces" name="CodeForces" fill="#10b981" />
                    <Bar dataKey="codechef" name="CodeChef" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="platforms" className="space-y-6">
            <Card className="hover-glow">
              <CardHeader>
                <CardTitle>Platform Connections</CardTitle>
                <CardDescription>Manage connections on your Profile page</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                {/* <div className="text-sm text-muted-foreground">
                  Configure your usernames at Profile → we’ll use them to pull stats.
                </div>
                <Link to="/profile">
                  <Button asChild variant="outline">
                    <span>Open Profile</span>
                  </Button>
                </Link> */}
                <Button onClick={syncAll} disabled={syncing}>
                  {syncing ? 'Syncing…' : 'Sync Stats'}
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle>GitHub</CardTitle>
                  <CardDescription>{usernames.github || "Not connected"}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loadingOverview ? (
                    <div className="text-sm text-muted-foreground">Loading…</div>
                  ) : dbPlatform.github ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.github.followers}</div>
                        <div className="text-sm text-muted-foreground">Followers</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.github.publicRepos}</div>
                        <div className="text-sm text-muted-foreground">Public Repos</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.github.stars}</div>
                        <div className="text-sm text-muted-foreground">Stars</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.github.following}</div>
                        <div className="text-sm text-muted-foreground">Following</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">No saved stats yet. Open Profile to add usernames, then Sync.</div>
                  )}
                </CardContent>
              </Card>

              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle>LeetCode</CardTitle>
                  <CardDescription>{usernames.leetcode || "Not connected"}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loadingOverview ? (
                    <div className="text-sm text-muted-foreground">Loading…</div>
                  ) : dbPlatform.leetcode ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.leetcode.problemsSolved}</div>
                        <div className="text-sm text-muted-foreground">Solved</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.leetcode.ranking ?? "-"}</div>
                        <div className="text-sm text-muted-foreground">Ranking</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.leetcode.easy}</div>
                        <div className="text-sm text-muted-foreground">Easy</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.leetcode.medium}</div>
                        <div className="text-sm text-muted-foreground">Medium</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.leetcode.hard}</div>
                        <div className="text-sm text-muted-foreground">Hard</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">No saved stats yet. Open Profile to add usernames, then Sync.</div>
                  )}
                </CardContent>
              </Card>

              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle>Codeforces</CardTitle>
                  <CardDescription>{usernames.codeforces || "Not connected"}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loadingOverview ? (
                    <div className="text-sm text-muted-foreground">Loading…</div>
                  ) : dbPlatform.codeforces ? (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.codeforces.rating}</div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.codeforces.maxRating}</div>
                        <div className="text-sm text-muted-foreground">Max Rating</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold capitalize">{dbPlatform.codeforces.rank || '-'}</div>
                        <div className="text-sm text-muted-foreground">Rank</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold capitalize">{dbPlatform.codeforces.maxRank || '-'}</div>
                        <div className="text-sm text-muted-foreground">Max Rank</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">No saved stats yet. Open Profile to add usernames, then Sync.</div>
                  )}
                </CardContent>
              </Card>

              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle>CodeChef</CardTitle>
                  <CardDescription>{usernames.codechef || "Not connected"}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {loadingOverview ? (
                    <div className="text-sm text-muted-foreground">Loading…</div>
                  ) : dbPlatform.codechef ? (
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.codechef.rating ?? '-'}</div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.codechef.stars ?? '-'}</div>
                        <div className="text-sm text-muted-foreground">Stars</div>
                      </div>
                      <div className="p-3 rounded bg-card/50">
                        <div className="text-xl font-bold">{dbPlatform.codechef.contests ?? '-'}</div>
                        <div className="text-sm text-muted-foreground">Contests</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">No saved stats yet. Open Profile to add usernames, then Sync.</div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {skillProgress.map((skill) => (
                <Card key={skill.skill} className="hover-glow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold">{skill.skill}</h3>
                        <Badge variant="outline" className="mt-1">{skill.category}</Badge>
                      </div>
                      <span className="text-2xl font-bold text-primary">{skill.progress}%</span>
                    </div>
                    <Progress value={skill.progress} className="h-2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="interviews" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {interviewData.map((interview, index) => (
                <Card key={index} className="hover-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{interview.company}</span>
                      <Badge 
                        variant={
                          interview.status === "Passed" ? "default" :
                          interview.status === "Completed" ? "secondary" :
                          interview.status === "Scheduled" ? "outline" : "destructive"
                        }
                      >
                        {interview.status}
                      </Badge>
                    </CardTitle>
                    <CardDescription>{interview.stage} Interview</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Date</span>
                        <span className="text-sm font-medium">{interview.date}</span>
                      </div>
                      {interview.score && (
                        <div className="flex justify-between">
                          <span className="text-sm">Score</span>
                          <span className="text-sm font-medium text-primary">{interview.score}%</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">My Goals</h3>
              <Button 
                onClick={() => setShowAddGoal(true)}
                className="flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Goal</span>
              </Button>
            </div>

            {showAddGoal && (
              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle>Add New Goal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="goal-title">Goal Title</Label>
                      <Input
                        id="goal-title"
                        value={newGoal.title}
                        onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                        placeholder="e.g., Solve 100 LeetCode Problems"
                      />
                    </div>
                    <div>
                      <Label htmlFor="goal-target">Target</Label>
                      <Input
                        id="goal-target"
                        type="number"
                        value={newGoal.target}
                        onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <Label htmlFor="goal-deadline">Deadline</Label>
                      <Input
                        id="goal-deadline"
                        type="date"
                        value={newGoal.deadline}
                        onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="goal-category">Category</Label>
                      <Input
                        id="goal-category"
                        value={newGoal.category}
                        onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                        placeholder="Coding"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={addNewGoal}>Add Goal</Button>
                    <Button variant="outline" onClick={() => setShowAddGoal(false)}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {goals.map((goal) => (
                <Card key={goal.id} className="hover-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{goal.title}</span>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </CardTitle>
                    <CardDescription>
                      <Badge variant="outline">{goal.category}</Badge>
                      <span className="ml-2">Due: {goal.deadline}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Progress</span>
                        <span className="font-medium">{goal.current}/{goal.target}</span>
                      </div>
                      <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                      <div className="text-sm text-muted-foreground">
                        {Math.round((goal.current / goal.target) * 100)}% Complete
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


