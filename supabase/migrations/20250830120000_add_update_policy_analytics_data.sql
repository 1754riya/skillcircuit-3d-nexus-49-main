-- Allow authenticated users to UPDATE their own analytics_data rows
CREATE POLICY IF NOT EXISTS "Authenticated users can update their own analytics data"
ON public.analytics_data
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);


