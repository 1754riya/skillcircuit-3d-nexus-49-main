-- Create table for platform connections
CREATE TABLE public.platform_connections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('github', 'leetcode', 'hackerrank', 'codeforces')),
  username TEXT NOT NULL,
  access_token TEXT, -- For OAuth platforms like GitHub
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_synced_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, platform)
);

-- Create table for analytics data
CREATE TABLE public.analytics_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('github', 'leetcode', 'hackerrank', 'codeforces')),
  metric_type TEXT NOT NULL, -- 'commits', 'problems_solved', 'rating', 'contests', etc.
  metric_value INTEGER NOT NULL DEFAULT 0,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, platform, metric_type, date)
);

-- Create table for achievements
CREATE TABLE public.achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  platform TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  rarity TEXT NOT NULL CHECK (rarity IN ('Common', 'Uncommon', 'Rare', 'Epic', 'Legendary')),
  earned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.platform_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Create policies for platform_connections
CREATE POLICY "Users can view their own platform connections" 
ON public.platform_connections 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own platform connections" 
ON public.platform_connections 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own platform connections" 
ON public.platform_connections 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own platform connections" 
ON public.platform_connections 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create policies for analytics_data
CREATE POLICY "Users can view their own analytics data" 
ON public.analytics_data 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own analytics data" 
ON public.analytics_data 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create policies for achievements
CREATE POLICY "Users can view their own achievements" 
ON public.achievements 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own achievements" 
ON public.achievements 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
NEW.updated_at = now();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_platform_connections_updated_at
BEFORE UPDATE ON public.platform_connections
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_platform_connections_user_id ON public.platform_connections(user_id);
CREATE INDEX idx_analytics_data_user_id ON public.analytics_data(user_id);
CREATE INDEX idx_analytics_data_date ON public.analytics_data(date);
CREATE INDEX idx_achievements_user_id ON public.achievements(user_id);