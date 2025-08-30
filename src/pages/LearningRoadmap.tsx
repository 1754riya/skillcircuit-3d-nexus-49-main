import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Brain, Target, BookOpen, Zap, TrendingUp } from "lucide-react";
import Header from "@/components/layout/Header";

interface Skill {
  name: string;
  level: number;
}

export default function LearningRoadmap() {
  const [targetRole, setTargetRole] = useState("");
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState([0]);
  const [goal, setGoal] = useState("");
  const [timeline, setTimeline] = useState("");
  const [planType, setPlanType] = useState("");
  const [learningStyle, setLearningStyle] = useState("");
  const [tools, setTools] = useState("");
  const [platforms, setPlatforms] = useState("");
  const [weeklyHours, setWeeklyHours] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRoadmap, setGeneratedRoadmap] = useState("");

  const addSkill = () => {
    if (newSkill.trim()) {
      setSkills([...skills, { name: newSkill.trim(), level: newSkillLevel[0] }]);
      setNewSkill("");
      setNewSkillLevel([0]);
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const generateRoadmap = async () => {
    setIsGenerating(true);
    setTimeout(() => {
      const mockRoadmap = `
🗺️ **Your Personalized ${planType} Learning Roadmap**

🎯 **Target Role:** ${targetRole}
📅 **Timeline:** ${timeline}
⏰ **Weekly Hours:** ${weeklyHours} hours
🎨 **Learning Style:** ${learningStyle}

---

## Week 1-2: Foundation Building
🎯 **Focus Topic:** Core Fundamentals
📚 **Resources:** 
- Official documentation
- YouTube tutorials for ${targetRole}
🛠️ **Tasks:** 
- Set up development environment
- Complete basic exercises
✅ **Milestone:** Environment ready, basic concepts understood
📆 **Deadline:** End of Week 2

## Week 3-4: Intermediate Concepts
🎯 **Focus Topic:** Advanced techniques
📚 **Resources:** 
- Interactive coding platforms
- Project-based learning
🛠️ **Tasks:** 
- Build first project
- Practice daily coding challenges
✅ **Milestone:** Complete first portfolio project
📆 **Deadline:** End of Week 4

## Week 5-6: Practical Application
🎯 **Focus Topic:** Real-world projects
📚 **Resources:** 
- GitHub repositories
- Industry best practices
🛠️ **Tasks:** 
- Collaborate on open source
- Build portfolio projects
✅ **Milestone:** 2-3 projects completed
📆 **Deadline:** End of Week 6

---

📈 **Final Summary Plan:**
- Continue building projects
- Start applying for ${goal}
- Network with professionals
- Keep learning emerging technologies

🧠 **Interview Prep:**
- Practice coding interviews
- Mock behavioral interviews
- Review system design concepts

🎯 **Resume Tips:**
- Highlight projects built
- Showcase technical skills
- Include measurable achievements
      `;
      setGeneratedRoadmap(mockRoadmap);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <div className="container mx-auto px-4 py-8 pt-28">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-6xl font-orbitron font-bold mb-6">
            <span className="text-foreground">Dynamic</span>{" "}
            <span className="gradient-cyber bg-clip-text text-transparent">Learning Roadmaps</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            🎯 Tell us your goals, skills, and available time — and we'll generate a custom roadmap just for you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                🗺️ Your Personalized Roadmap
              </CardTitle>
              <CardDescription>
                Fill out the form below to instantly receive a tailored day-wise or week-wise learning plan.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">👤 Target Role</Label>
                  <Input
                    id="role"
                    placeholder="e.g., Frontend Developer, ML Engineer"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal">🎯 End Goal</Label>
                  <Input
                    id="goal"
                    placeholder="e.g., Internship, FAANG job"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label>🧠 Your Skills & Progress</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Skill name (e.g., React, Python)"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1"
                  />
                  <div className="w-20">
                    <Slider
                      value={newSkillLevel}
                      onValueChange={setNewSkillLevel}
                      max={100}
                      step={10}
                      className="mt-2"
                    />
                    <span className="text-xs text-muted-foreground">{newSkillLevel[0]}%</span>
                  </div>
                  <Button onClick={addSkill} size="sm">Add</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="cursor-pointer hover:bg-destructive/10"
                      onClick={() => removeSkill(index)}
                    >
                      {skill.name} ({skill.level}%) ✕
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="timeline">⏳ Timeline</Label>
                  <Input
                    id="timeline"
                    placeholder="e.g., 6 weeks, 30 days"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">💻 Weekly Hours</Label>
                  <Input
                    id="hours"
                    placeholder="e.g., 20 hours/week"
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>🧩 Roadmap Format</Label>
                  <Select value={planType} onValueChange={setPlanType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day-wise">Day-wise</SelectItem>
                      <SelectItem value="week-wise">Week-wise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>💡 Learning Style</Label>
                  <Select value={learningStyle} onValueChange={setLearningStyle}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hands-on">Hands-on</SelectItem>
                      <SelectItem value="theory-first">Theory-first</SelectItem>
                      <SelectItem value="balanced">Balanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tools">🛠️ Tools You Know</Label>
                <Input
                  id="tools"
                  placeholder="e.g., Git, React, Postman"
                  value={tools}
                  onChange={(e) => setTools(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platforms">📚 Preferred Platforms</Label>
                <Input
                  id="platforms"
                  placeholder="e.g., LeetCode, GitHub, Coursera"
                  value={platforms}
                  onChange={(e) => setPlatforms(e.target.value)}
                />
              </div>

              <Button 
                onClick={generateRoadmap} 
                className="w-full" 
                disabled={isGenerating || !targetRole || !goal}
              >
                {isGenerating ? (
                  <>
                    <Brain className="w-4 h-4 mr-2 animate-spin" />
                    Generating Your Roadmap...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate Roadmap
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-accent" />
                  We'll help you:
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✅</span>
                    <span>Skip what you already know</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✅</span>
                    <span>Focus on your weakest areas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✅</span>
                    <span>Fit it into your timeline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✅</span>
                    <span>Recommend real-world projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✅</span>
                    <span>Prepare you for interviews, jobs, or internships</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-neon-green" />
                  Once submitted, you'll receive:
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span>A detailed roadmap with weekly/daily tasks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🛠️</span>
                    <span>Practice projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📚</span>
                    <span>Recommended resources</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🧠</span>
                    <span>Milestones and checkpoints</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🚀</span>
                    <span>Final resume & interview prep tasks</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {generatedRoadmap && (
          <Card className="mt-8 bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Your Generated Roadmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-background/50 p-6 rounded-lg">
                <pre className="whitespace-pre-wrap text-sm text-foreground">
                  {generatedRoadmap}
                </pre>
              </div>
              <div className="flex justify-center mt-6">
                <Button asChild className="min-w-48">
                  <Link to="/analytics" className="inline-flex items-center justify-center">
                    ← Back to Dashboard
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}