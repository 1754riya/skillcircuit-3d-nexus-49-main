-- Harden function with fixed search_path and security definer
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Replace RLS policies to restrict to authenticated role only
-- platform_connections
DROP POLICY IF EXISTS "Users can view their own platform connections" ON public.platform_connections;
DROP POLICY IF EXISTS "Users can create their own platform connections" ON public.platform_connections;
DROP POLICY IF EXISTS "Users can update their own platform connections" ON public.platform_connections;
DROP POLICY IF EXISTS "Users can delete their own platform connections" ON public.platform_connections;

CREATE POLICY "Authenticated users can view their own platform connections"
ON public.platform_connections
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can create their own platform connections"
ON public.platform_connections
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can update their own platform connections"
ON public.platform_connections
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can delete their own platform connections"
ON public.platform_connections
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- analytics_data
DROP POLICY IF EXISTS "Users can view their own analytics data" ON public.analytics_data;
DROP POLICY IF EXISTS "Users can create their own analytics data" ON public.analytics_data;

CREATE POLICY "Authenticated users can view their own analytics data"
ON public.analytics_data
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can create their own analytics data"
ON public.analytics_data
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- achievements
DROP POLICY IF EXISTS "Users can view their own achievements" ON public.achievements;
DROP POLICY IF EXISTS "Users can create their own achievements" ON public.achievements;

CREATE POLICY "Authenticated users can view their own achievements"
ON public.achievements
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can create their own achievements"
ON public.achievements
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
