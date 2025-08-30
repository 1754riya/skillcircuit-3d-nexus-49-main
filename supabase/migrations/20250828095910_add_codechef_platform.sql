-- Include codechef in platform enum constraints
ALTER TABLE public.platform_connections
  DROP CONSTRAINT platform_connections_platform_check,
  ADD CONSTRAINT platform_connections_platform_check CHECK (platform IN ('github','leetcode','hackerrank','codeforces','codechef'));

ALTER TABLE public.analytics_data
  DROP CONSTRAINT analytics_data_platform_check,
  ADD CONSTRAINT analytics_data_platform_check CHECK (platform IN ('github','leetcode','hackerrank','codeforces','codechef'));

