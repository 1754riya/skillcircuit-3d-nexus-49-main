import { useState } from "react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { MapPin, Briefcase, Zap, Filter, Search, Building2, Clock, DollarSign, Bot } from "lucide-react";

export default function JobApplications() {
  const [autoApply, setAutoApply] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [workModeFilter, setWorkModeFilter] = useState("all");

  const jobRecommendations = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp",
      location: "San Francisco, CA",
      workMode: "Remote",
      salary: "$150k - $200k",
      match: 95,
      posted: "2 days ago",
      skills: ["React", "Node.js", "AWS", "Python"],
      applied: false
    },
    {
      id: 2,
      title: "Full Stack Developer", 
      company: "StartupXYZ",
      location: "New York, NY",
      workMode: "Hybrid",
      salary: "$120k - $160k",
      match: 88,
      posted: "1 day ago",
      skills: ["JavaScript", "MongoDB", "Docker", "GraphQL"],
      applied: true
    },
    {
      id: 3,
      title: "DevOps Engineer",
      company: "CloudSystems",
      location: "Austin, TX", 
      workMode: "On-site",
      salary: "$130k - $180k",
      match: 92,
      posted: "3 days ago",
      skills: ["Kubernetes", "Terraform", "Jenkins", "AWS"],
      applied: false
    },
    {
      id: 4,
      title: "Machine Learning Engineer",
      company: "AI Innovations",
      location: "Seattle, WA",
      workMode: "Remote",
      salary: "$160k - $220k",
      match: 87,
      posted: "1 week ago",
      skills: ["Python", "TensorFlow", "Pandas", "MLOps"],
      applied: false
    },
    {
      id: 5,
      title: "Frontend Developer",
      company: "DesignCo",
      location: "Los Angeles, CA",
      workMode: "Hybrid",
      salary: "$100k - $140k", 
      match: 91,
      posted: "4 days ago",
      skills: ["React", "TypeScript", "Tailwind", "Figma"],
      applied: false
    },
    {
      id: 6,
      title: "Backend Engineer",
      company: "DataFlow",
      location: "Chicago, IL",
      workMode: "Remote",
      salary: "$140k - $190k",
      match: 89,
      posted: "5 days ago",
      skills: ["Go", "PostgreSQL", "Redis", "Microservices"],
      applied: false
    }
  ];

  const getMatchColor = (match: number) => {
    if (match >= 90) return "text-green-400 bg-green-500/10 border-green-500/20";
    if (match >= 80) return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    if (match >= 70) return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
    return "text-red-400 bg-red-500/10 border-red-500/20";
  };

  const getWorkModeColor = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "remote": return "text-green-400 bg-green-500/10 border-green-500/20";
      case "hybrid": return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "on-site": return "text-purple-400 bg-purple-500/10 border-purple-500/20";
      default: return "text-muted-foreground bg-muted/10 border-muted/20";
    }
  };

  const filteredJobs = jobRecommendations.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesWorkMode = workModeFilter === "all" || job.workMode.toLowerCase() === workModeFilter.toLowerCase();
    
    return matchesSearch && matchesLocation && matchesWorkMode;
  });

  return (
    <div className="min-h-screen bg-gradient-radial">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
            Automated Job Applications
          </h1>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Let AI find and apply to the perfect jobs for you based on your skills, experience, and preferences
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Bot className="w-4 h-4 mr-1" />
              AI-Powered Matching
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Zap className="w-4 h-4 mr-1" />
              Auto-Apply
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Building2 className="w-4 h-4 mr-1" />
              Top Companies
            </Badge>
          </div>
        </div>

        {/* Controls */}
        <Card className="glass border-primary/20 mb-8">
          <CardHeader>
            <CardTitle className="font-display text-xl flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" />
                Job Search Controls
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Auto-Apply</span>
                <Switch 
                  checked={autoApply}
                  onCheckedChange={setAutoApply}
                />
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <Input
                  placeholder="Search jobs or companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <Input
                placeholder="Location (e.g., San Francisco)"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
              <select 
                className="px-3 py-2 bg-background border border-input rounded-md text-sm"
                value={workModeFilter}
                onChange={(e) => setWorkModeFilter(e.target.value)}
              >
                <option value="all">All Work Modes</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="on-site">On-site</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="glass border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-cyber rounded-xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary">{filteredJobs.length}</h3>
              <p className="text-sm text-muted-foreground">Available Jobs</p>
            </CardContent>
          </Card>

          <Card className="glass border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary">
                {jobRecommendations.filter(job => job.applied).length}
              </h3>
              <p className="text-sm text-muted-foreground">Applications Sent</p>
            </CardContent>
          </Card>

          <Card className="glass border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary">
                {new Set(jobRecommendations.map(job => job.company)).size}
              </h3>
              <p className="text-sm text-muted-foreground">Companies</p>
            </CardContent>
          </Card>

          <Card className="glass border-primary/20">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-cyber rounded-xl flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary">$155k</h3>
              <p className="text-sm text-muted-foreground">Avg. Salary</p>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8" />

        {/* Job Listings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Recommended Jobs</h2>
            <Badge variant="outline" className="font-mono">
              {filteredJobs.length} matches found
            </Badge>
          </div>

          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="glass border-primary/20 hover:border-primary/40 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-display text-xl font-semibold mb-1">{job.title}</h3>
                          <p className="text-muted-foreground font-medium">{job.company}</p>
                        </div>
                        <Badge className={`${getMatchColor(job.match)} font-mono`}>
                          {job.match}% match
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          <Badge variant="outline" className={getWorkModeColor(job.workMode)}>
                            {job.workMode}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.posted}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 lg:w-48">
                      {job.applied ? (
                        <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/30 justify-center">
                          Applied ✓
                        </Badge>
                      ) : (
                        <>
                          <Button variant="cyber" className="w-full">
                            Apply Now
                          </Button>
                          {autoApply && (
                            <p className="text-xs text-muted-foreground text-center">
                              Will auto-apply in next batch
                            </p>
                          )}
                        </>
                      )}
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Auto-Apply Settings */}
        {autoApply && (
          <Card className="glass border-primary/20 mt-8">
            <CardHeader>
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                Auto-Apply Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <h4 className="font-semibold mb-2">✨ AI will automatically apply to jobs with:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• 85%+ skill match with your profile</li>
                  <li>• Salary range within your preferences</li>
                  <li>• Work mode matching your settings</li>
                  <li>• Companies not in your exclude list</li>
                </ul>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Next auto-apply batch in:</span>
                <Badge variant="outline" className="font-mono">2 hours</Badge>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}