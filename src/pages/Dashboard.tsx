import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Code, 
  Shield, 
  Database, 
  Target, 
  Calendar, 
  Trophy, 
  TrendingUp,
  BookOpen,
  FileText,
  Users,
  Zap,
  Play,
  Star,
  GitBranch,
  Activity
} from 'lucide-react';
import Laptop3D from '@/components/3d/Laptop3D';
import Header from '@/components/layout/Header';

export default function Dashboard() {
  const [currentStreak, setCurrentStreak] = useState(15);

  const skillCategories = [
    {
      name: 'Data Science',
      icon: Database,
      progress: 65,
      level: 'Intermediate',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      nextMilestone: 'Complete ML Algorithms'
    },
    {
      name: 'Software Engineering',
      icon: Code,
      progress: 80,
      level: 'Advanced',
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      nextMilestone: 'System Design Mastery'
    },
    {
      name: 'Web3/Blockchain',
      icon: Brain,
      progress: 35,
      level: 'Beginner',
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      nextMilestone: 'Smart Contract Basics'
    },
    {
      name: 'Cybersecurity',
      icon: Shield,
      progress: 45,
      level: 'Beginner',
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
      nextMilestone: 'Network Security Fundamentals'
    }
  ];

  const recentActivities = [
    { type: 'interview', company: 'Google', status: 'completed', score: 85 },
    { type: 'roadmap', skill: 'React Advanced Patterns', progress: 75 },
    { type: 'resume', action: 'Updated ATS Score', improvement: '+12%' },
    { type: 'challenge', platform: 'LeetCode', problems: 5 }
  ];

  const targetCompanies = [
    { name: 'Google', logo: '🟦', status: 'In Progress', match: 78 },
    { name: 'Microsoft', logo: '🟩', status: 'Ready to Apply', match: 92 },
    { name: 'Apple', logo: '⚫', status: 'Skill Gap', match: 65 },
    { name: 'Netflix', logo: '🟥', status: 'Interview Ready', match: 88 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header isLoggedIn={true} userPlan="premium" />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section with 3D Laptop */}
        <section className="relative grid lg:grid-cols-2 gap-12 items-center min-h-[400px]">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                Welcome Back,
              </h1>
              <p className="text-xl text-muted-foreground">
                Ready to level up your tech skills?
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{currentStreak}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">4</div>
                <div className="text-sm text-muted-foreground">Skills Active</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">127</div>
                <div className="text-sm text-muted-foreground">Total XP</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg">
                <Play className="mr-2 h-5 w-5" />
                Start AI Interview
              </Button>
              <Button variant="neon" size="lg">
                <BookOpen className="mr-2 h-5 w-5" />
                Continue Learning
              </Button>
            </div>
          </div>

          <div className="relative h-[400px]">
            <div className="absolute inset-0 bg-gradient-radial from-primary/20 to-transparent animate-pulse-glow" />
            <Laptop3D className="animate-float" />
          </div>
        </section>

        {/* Skill Categories */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Your Skills</h2>
            <Link to="/roadmaps">
              <Button variant="outline">
                View All Roadmaps <GitBranch className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((skill) => (
              <Card key={skill.name} className="cyber-border tech-glow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${skill.bgColor}`}>
                      <skill.icon className={`h-6 w-6 ${skill.color}`} />
                    </div>
                    <Badge variant="outline">{skill.level}</Badge>
                  </div>
                  <CardTitle className="text-lg">{skill.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">{skill.progress}%</span>
                    </div>
                    <Progress value={skill.progress} className="h-2" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Next: {skill.nextMilestone}
                  </p>
                  <Button variant="ghost" size="sm" className="w-full">
                    Continue <TrendingUp className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Target Companies & Quick Actions */}
        <section className="grid lg:grid-cols-3 gap-8">
          {/* Target Companies */}
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="mr-2 h-5 w-5 text-primary" />
                  Target Companies
                </CardTitle>
                <CardDescription>
                  Track your preparation progress for dream companies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {targetCompanies.map((company) => (
                  <div key={company.name} className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{company.logo}</div>
                      <div>
                        <h4 className="font-semibold">{company.name}</h4>
                        <p className="text-sm text-muted-foreground">{company.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-sm font-medium">{company.match}% Match</div>
                        <Progress value={company.match} className="w-20 h-2" />
                      </div>
                      <Button variant="ghost" size="sm">
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Brain className="mr-2 h-4 w-4" />
                  AI Mock Interview
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Update Resume
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="mr-2 h-4 w-4" />
                  Sync Platforms
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Join Community
                </Button>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>Today's Goal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Complete 3 coding challenges</span>
                  </div>
                  <Progress value={66} className="h-2" />
                  <p className="text-xs text-muted-foreground">2 of 3 completed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="mr-2 h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg border border-border/30">
                    <div className="flex-shrink-0">
                      {activity.type === 'interview' && <Brain className="h-5 w-5 text-blue-400" />}
                      {activity.type === 'roadmap' && <BookOpen className="h-5 w-5 text-green-400" />}
                      {activity.type === 'resume' && <FileText className="h-5 w-5 text-purple-400" />}
                      {activity.type === 'challenge' && <Code className="h-5 w-5 text-orange-400" />}
                    </div>
                    <div className="flex-grow">
                      {activity.type === 'interview' && (
                        <p className="text-sm">
                          Completed mock interview for <span className="font-medium">{activity.company}</span> 
                          <Badge variant="outline" className="ml-2">Score: {activity.score}%</Badge>
                        </p>
                      )}
                      {activity.type === 'roadmap' && (
                        <p className="text-sm">
                          Progress in <span className="font-medium">{activity.skill}</span>
                          <Badge variant="outline" className="ml-2">{activity.progress}% complete</Badge>
                        </p>
                      )}
                      {activity.type === 'resume' && (
                        <p className="text-sm">
                          <span className="font-medium">{activity.action}</span>
                          <Badge variant="outline" className="ml-2">{activity.improvement}</Badge>
                        </p>
                      )}
                      {activity.type === 'challenge' && (
                        <p className="text-sm">
                          Solved <span className="font-medium">{activity.problems} problems</span> on {activity.platform}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}