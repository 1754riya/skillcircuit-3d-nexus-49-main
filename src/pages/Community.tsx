import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, ExternalLink, Users, TrendingUp, Lightbulb, Briefcase, Award, Heart } from "lucide-react";

export default function Community() {
  const [searchTerm, setSearchTerm] = useState("");

  const communityInsights = [
    {
      id: 1,
      type: "opportunity",
      title: "Google Summer of Code 2024 Applications Open",
      content: "Great opportunity for students to contribute to open source projects. Deadline: March 20th",
      author: "alex_dev",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      tags: ["GSoC", "Open Source", "Opportunity"]
    },
    {
      id: 2,
      type: "insight",
      title: "System Design Interview Tips from FAANG Engineer",
      content: "Just cleared my Meta L5 interview. Key tip: Always start with requirements gathering before jumping into design.",
      author: "sarah_swe", 
      timestamp: "4 hours ago",
      likes: 47,
      comments: 15,
      tags: ["System Design", "Interview", "Meta"]
    },
    {
      id: 3,
      type: "discussion",
      title: "Best Resources for Learning Machine Learning in 2024",
      content: "Compiled a list of the most effective ML resources based on community feedback. Andrew Ng's course still tops the list!",
      author: "ml_enthusiast",
      timestamp: "6 hours ago", 
      likes: 32,
      comments: 12,
      tags: ["Machine Learning", "Resources", "Education"]
    },
    {
      id: 4,
      type: "opportunity",
      title: "YC Startup Looking for Technical Co-founder",
      content: "AI-powered healthcare startup seeking CTO. Equity + competitive salary. Must have experience with Python/ML.",
      author: "startup_founder",
      timestamp: "8 hours ago",
      likes: 18,
      comments: 6,
      tags: ["Startup", "CTO", "Healthcare", "AI"]
    },
    {
      id: 5,
      type: "achievement",
      title: "Just landed my first FAANG offer! 🎉",
      content: "After 6 months of prep with SkillCircuit, finally got an offer from Amazon! The mock interviews were game-changing.",
      author: "coding_newbie",
      timestamp: "12 hours ago",
      likes: 89,
      comments: 23,
      tags: ["Success Story", "Amazon", "FAANG"]
    },
    {
      id: 6,
      type: "insight",
      title: "Remote Work Trends in Tech - 2024 Report",
      content: "Analyzed 1000+ tech job postings. 67% now offer remote options, up from 43% last year. Full analysis in comments.",
      author: "data_analyst_pro",
      timestamp: "1 day ago",
      likes: 56,
      comments: 19,
      tags: ["Remote Work", "Trends", "Data Analysis"]
    }
  ];

  const trendingTopics = [
    { name: "System Design", posts: 156, growth: "+23%" },
    { name: "AI/ML Jobs", posts: 89, growth: "+45%" },
    { name: "Interview Prep", posts: 234, growth: "+12%" },
    { name: "Open Source", posts: 67, growth: "+18%" },
    { name: "Startup Life", posts: 43, growth: "+67%" },
    { name: "Career Advice", posts: 178, growth: "+9%" }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "opportunity": return <Briefcase className="w-4 h-4 text-green-400" />;
      case "insight": return <Lightbulb className="w-4 h-4 text-blue-400" />;
      case "discussion": return <MessageCircle className="w-4 h-4 text-purple-400" />;
      case "achievement": return <Award className="w-4 h-4 text-yellow-400" />;
      default: return <MessageCircle className="w-4 h-4 text-blue-400" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "opportunity": return "text-green-400 bg-green-500/10 border-green-500/20";
      case "insight": return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "discussion": return "text-purple-400 bg-purple-500/10 border-purple-500/20";
      case "achievement": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      default: return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    }
  };

  const filteredInsights = communityInsights.filter(insight =>
    insight.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    insight.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    insight.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-radial">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
            Community Hub
          </h1>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Connect with fellow developers, share insights, discover opportunities, and grow together
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Users className="w-4 h-4 mr-1" />
              12.5k Members
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <MessageCircle className="w-4 h-4 mr-1" />
              Active Discussions
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <TrendingUp className="w-4 h-4 mr-1" />
              Daily Insights
            </Badge>
          </div>
        </div>

        {/* Discord Integration */}
        <Card className="glass border-primary/20 mb-8">
          <CardHeader className="text-center">
            <CardTitle className="font-display text-2xl flex items-center justify-center gap-2">
              <MessageCircle className="w-6 h-6 text-primary" />
              Join Our Discord Community
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect with thousands of developers, participate in live discussions, get real-time help, 
              and stay updated with the latest tech opportunities and insights.
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="cyber" size="lg" className="px-8">
                <a href="https://discord.gg/YK5CZ5JF" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                </a>
                Join Discord Server
              </Button>
              <Button variant="neon" size="lg" className="px-8">
                <Users className="w-4 h-4 mr-2" />
                Community Guidelines
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filter */}
            <Card className="glass border-primary/20">
              <CardContent className="p-4">
                <Input
                  placeholder="Search insights, opportunities, discussions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* Community Feed */}
            <div className="space-y-4">
              {filteredInsights.map((insight) => (
                <Card key={insight.id} className="glass border-primary/20 hover:border-primary/40 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          {getTypeIcon(insight.type)}
                          <Badge variant="outline" className={`${getTypeColor(insight.type)} capitalize`}>
                            {insight.type}
                          </Badge>
                          <span className="text-sm text-muted-foreground">•</span>
                          <span className="text-sm text-muted-foreground">@{insight.author}</span>
                          <span className="text-sm text-muted-foreground">•</span>
                          <span className="text-sm text-muted-foreground">{insight.timestamp}</span>
                        </div>

                        <h3 className="font-display text-lg font-semibold mb-2">{insight.title}</h3>
                        <p className="text-muted-foreground mb-4">{insight.content}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {insight.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              #{tag.toLowerCase().replace(' ', '')}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <Heart className="w-4 h-4" />
                            {insight.likes}
                          </button>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            {insight.comments}
                          </button>
                          <button className="hover:text-primary transition-colors">
                            Share
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="font-display text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/20 cursor-pointer transition-colors">
                    <div>
                      <p className="font-medium text-sm">{topic.name}</p>
                      <p className="text-xs text-muted-foreground">{topic.posts} posts</p>
                    </div>
                    <Badge variant="outline" className="text-xs text-green-400 border-green-500/30">
                      {topic.growth}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="font-display text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-primary">12.5k</p>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                </div>
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Online Now</span>
                    <span className="font-mono">1.2k</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Posts Today</span>
                    <span className="font-mono">47</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">New Members</span>
                    <span className="font-mono">23</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="font-display text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Post Job Opening
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Share Insight
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Discussion
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Award className="w-4 h-4 mr-2" />
                  Share Success
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}