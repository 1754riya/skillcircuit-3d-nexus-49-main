import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  FileText, 
  Zap, 
  Target, 
  CheckCircle, 
  AlertCircle, 
  Lightbulb, 
  Download, 
  Eye, 
  Plus, 
  Trash2,
  Save,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  gpa?: string;
}

interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    professionalTitle: string;
    summary: string;
  };
  experience: Experience[];
  education: Education[];
  skills: {
    programmingLanguages: string;
    frameworks: string;
    tools: string;
    databases: string;
  };
}

export default function ResumeBuilder() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [atsScore, setAtsScore] = useState(0);
  const [atsAnalysis, setAtsAnalysis] = useState<any>(null);
  const [geminiAnalysis, setGeminiAnalysis] = useState<any>(null);
  const [optimizationSuggestions, setOptimizationSuggestions] = useState<any>(null);
  const [showAtsResults, setShowAtsResults] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      linkedin: "",
      professionalTitle: "",
      summary: ""
    },
    experience: [{
      id: crypto.randomUUID(),
      jobTitle: "",
      company: "",
      startDate: "",
      endDate: "",
      description: ""
    }],
    education: [{
      id: crypto.randomUUID(),
      degree: "",
      institution: "",
      graduationYear: "",
      gpa: ""
    }],
    skills: {
      programmingLanguages: "",
      frameworks: "",
      tools: "",
      databases: ""
    }
  });

  const templates = [
    { id: 1, name: "Tech Professional", preview: "Modern, clean design for software engineers", score: "95% ATS Compatible" },
    { id: 2, name: "Data Scientist", preview: "Analytics-focused layout with visualization space", score: "92% ATS Compatible" },
    { id: 3, name: "Product Manager", preview: "Business-oriented template with impact metrics", score: "89% ATS Compatible" },
    { id: 4, name: "DevOps Engineer", preview: "Infrastructure-focused with technical skills", score: "94% ATS Compatible" }
  ];

  const suggestions = [
    { type: "critical", text: "Add more quantifiable achievements with specific numbers" },
    { type: "warning", text: "Include relevant keywords: 'machine learning', 'cloud computing'" },
    { type: "info", text: "Consider adding a professional summary section" },
    { type: "success", text: "Great use of action verbs throughout your experience" }
  ];

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertCircle className="w-4 h-4 text-red-400" />;
      case "warning": return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case "info": return <Lightbulb className="w-4 h-4 text-blue-400" />;
      case "success": return <CheckCircle className="w-4 h-4 text-green-400" />;
      default: return <Lightbulb className="w-4 h-4 text-blue-400" />;
    }
  };

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: crypto.randomUUID(),
        jobTitle: "",
        company: "",
        startDate: "",
        endDate: "",
        description: ""
      }]
    }));
  };

  const removeExperience = (id: string) => {
    if (resumeData.experience.length > 1) {
      setResumeData(prev => ({
        ...prev,
        experience: prev.experience.filter(exp => exp.id !== id)
      }));
    }
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, {
        id: crypto.randomUUID(),
        degree: "",
        institution: "",
        graduationYear: "",
        gpa: ""
      }]
    }));
  };

  const removeEducation = (id: string) => {
    if (resumeData.education.length > 1) {
      setResumeData(prev => ({
        ...prev,
        education: prev.education.filter(edu => edu.id !== id)
      }));
    }
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const updateSkills = (field: keyof ResumeData['skills'], value: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: { ...prev.skills, [field]: value }
    }));
  };

  const calculateATSScore = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to use ATS scoring",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // Create a realistic job description for scoring
      const mockJobDescription = `We are seeking a talented Software Engineer to join our dynamic development team. 

Requirements:
- Strong proficiency in ${resumeData.skills.programmingLanguages || 'programming languages'} 
- Experience with ${resumeData.skills.frameworks || 'modern frameworks and libraries'}
- Knowledge of ${resumeData.skills.databases || 'database technologies'}
- Familiarity with ${resumeData.skills.tools || 'development tools and platforms'}
- Experience with software development methodologies and best practices
- Strong problem-solving skills and attention to detail
- Ability to work in a collaborative team environment

Responsibilities:
- Design and develop scalable software solutions
- Write clean, maintainable, and efficient code
- Collaborate with cross-functional teams
- Participate in code reviews and technical discussions
- Troubleshoot and debug complex issues
- Stay updated with emerging technologies and industry trends

Nice to have:
- Experience with cloud platforms and DevOps practices
- Knowledge of agile development methodologies
- Contributions to open-source projects
- Experience with testing frameworks and CI/CD pipelines`;
      
      const response = await fetch('http://localhost:3001/api/resume/ats-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: JSON.stringify(resumeData),
          jobDescription: mockJobDescription
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAtsScore(data.analysis.finalScore || 75);
        setAtsAnalysis(data.analysis);
        setGeminiAnalysis(data.geminiAnalysis);
        setOptimizationSuggestions(data.optimizationSuggestions);
        setShowAtsResults(true);
        
        toast({
          title: "ATS Score Updated",
          description: `Your resume scored ${data.analysis.finalScore || 75}/100${data.analysis.aiEnhanced ? ' (AI Enhanced)' : ''}`,
        });
      } else {
        // Fallback to calculated score
        const calculatedScore = Math.min(95, Math.max(40, 
          (resumeData.personalInfo.summary.length > 50 ? 20 : 0) +
          (resumeData.experience.length * 15) +
          (resumeData.skills.programmingLanguages.length > 10 ? 20 : 0) +
          (resumeData.skills.frameworks.length > 10 ? 20 : 0) +
          (resumeData.education.length * 10)
        ));
        setAtsScore(calculatedScore);
        toast({
          title: "ATS Score Calculated",
          description: `Your resume scored ${calculatedScore}/100`,
        });
      }
    } catch (error) {
      console.error('ATS scoring error:', error);
      // Fallback calculation
      const fallbackScore = Math.min(95, Math.max(40, 
        (resumeData.personalInfo.summary.length > 50 ? 20 : 0) +
        (resumeData.experience.length * 15) +
        (resumeData.skills.programmingLanguages.length > 10 ? 20 : 0) +
        (resumeData.skills.frameworks.length > 10 ? 20 : 0) +
        (resumeData.education.length * 10)
      ));
      setAtsScore(fallbackScore);
      toast({
        title: "ATS Score Calculated",
        description: `Your resume scored ${fallbackScore}/100 (offline calculation)`,
      });
    } finally {
      setLoading(false);
    }
  };

  const saveResume = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to save your resume",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // Save to localStorage for now (in production, save to database)
      localStorage.setItem('skillcircuit-resume', JSON.stringify(resumeData));
      toast({
        title: "Resume Saved",
        description: "Your resume has been saved successfully",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save resume. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadResume = () => {
    try {
      const saved = localStorage.getItem('skillcircuit-resume');
      if (saved) {
        setResumeData(JSON.parse(saved));
        toast({
          title: "Resume Loaded",
          description: "Your saved resume has been loaded",
        });
      }
    } catch (error) {
      toast({
        title: "Load Failed",
        description: "Failed to load saved resume",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    loadResume();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-radial">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
            ATS-Optimized Resume Builder
          </h1>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Build professional resumes that pass ATS systems and impress hiring managers
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Target className="w-4 h-4 mr-1" />
              ATS Optimized
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Zap className="w-4 h-4 mr-1" />
              Auto-Fill
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <FileText className="w-4 h-4 mr-1" />
              Professional Templates
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Resume Builder Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Template Selection */}
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Choose Template
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        selectedTemplate === template.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <h3 className="font-display font-semibold mb-2">{template.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{template.preview}</p>
                      <Badge variant="outline" className="text-xs">{template.score}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="glass border-primary/20">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="font-display text-xl">Personal Information</CardTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={loadResume}>
                    <Zap className="w-4 h-4 mr-1" />
                    Load Saved
                  </Button>
                  <Button variant="ghost" size="sm" onClick={saveResume} disabled={loading}>
                    {loading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Save className="w-4 h-4 mr-1" />}
                    Save
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Full Name" 
                    value={resumeData.personalInfo.fullName}
                    onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  />
                  <Input 
                    placeholder="Email Address" 
                    value={resumeData.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  />
                  <Input 
                    placeholder="Phone Number" 
                    value={resumeData.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  />
                  <Input 
                    placeholder="LinkedIn Profile" 
                    value={resumeData.personalInfo.linkedin}
                    onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                  />
                </div>
                <Input 
                  placeholder="Professional Title" 
                  value={resumeData.personalInfo.professionalTitle}
                  onChange={(e) => updatePersonalInfo('professionalTitle', e.target.value)}
                />
                <Textarea 
                  placeholder="Professional Summary (2-3 sentences)" 
                  rows={3}
                  value={resumeData.personalInfo.summary}
                  onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                />
              </CardContent>
            </Card>

            {/* Experience Section */}
            <Card className="glass border-primary/20">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="font-display text-xl">Work Experience</CardTitle>
                <Button variant="ghost" size="sm" onClick={addExperience}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add Experience
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {resumeData.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 border rounded-xl relative">
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <Input 
                        placeholder="Job Title" 
                        value={exp.jobTitle}
                        onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)}
                      />
                      <Input 
                        placeholder="Company Name" 
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      />
                      <Input 
                        placeholder="Start Date" 
                        type="month" 
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                      />
                      <Input 
                        placeholder="End Date" 
                        type="month" 
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                      />
                    </div>
                    <Textarea 
                      placeholder="• Achieved 25% performance improvement by implementing..."
                      rows={4}
                      className="mb-2"
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mb-2">💡 Use action verbs and quantify your achievements</p>
                    {resumeData.experience.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                        onClick={() => removeExperience(exp.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Education Section */}
            <Card className="glass border-primary/20">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="font-display text-xl">Education</CardTitle>
                <Button variant="ghost" size="sm" onClick={addEducation}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add Education
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {resumeData.education.map((edu, index) => (
                  <div key={edu.id} className="p-4 border rounded-xl relative">
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <Input 
                        placeholder="Degree" 
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      />
                      <Input 
                        placeholder="Institution" 
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      />
                      <Input 
                        placeholder="Graduation Year" 
                        value={edu.graduationYear}
                        onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)}
                      />
                      <Input 
                        placeholder="GPA (optional)" 
                        value={edu.gpa}
                        onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                      />
                    </div>
                    {resumeData.education.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                        onClick={() => removeEducation(edu.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Skills Section */}
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="font-display text-xl">Skills & Technologies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Programming Languages</label>
                    <Input 
                      placeholder="Python, JavaScript, Java..." 
                      value={resumeData.skills.programmingLanguages}
                      onChange={(e) => updateSkills('programmingLanguages', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Frameworks & Libraries</label>
                    <Input 
                      placeholder="React, Django, TensorFlow..." 
                      value={resumeData.skills.frameworks}
                      onChange={(e) => updateSkills('frameworks', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tools & Platforms</label>
                    <Input 
                      placeholder="AWS, Docker, Git..." 
                      value={resumeData.skills.tools}
                      onChange={(e) => updateSkills('tools', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Databases</label>
                    <Input 
                      placeholder="PostgreSQL, MongoDB..." 
                      value={resumeData.skills.databases}
                      onChange={(e) => updateSkills('databases', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ATS Score & Suggestions Panel */}
          <div className="space-y-8">
            {/* ATS Score */}
            <Card className="glass border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="font-display text-xl">ATS Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="relative w-24 h-24 mx-auto">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-muted"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${atsScore * 2.51} 251`}
                      className="text-primary"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-primary">{atsScore}</span>
                  </div>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold mb-1">
                    {atsScore >= 80 ? 'Excellent' : atsScore >= 60 ? 'Good' : 'Needs Improvement'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {atsScore >= 80 ? 'High chance of passing ATS' : 'Follow suggestions to improve'}
                  </p>
                  {atsAnalysis?.aiEnhanced && (
                    <p className="text-xs text-green-600 font-medium mt-1">
                      🤖 AI Enhanced Analysis
                    </p>
                  )}
                </div>
                <Progress value={atsScore} className="h-2" />
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={calculateATSScore}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Target className="w-4 h-4 mr-2" />}
                  {loading ? 'Analyzing...' : 'Analyze with AI'}
                </Button>
                
                {loading && (
                  <p className="text-xs text-muted-foreground text-center">
                    🤖 AI analysis in progress... This may take a few seconds
                  </p>
                )}
                
                {/* <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={async () => {
                    try {
                      const response = await fetch('http://localhost:3001/health');
                      if (response.ok) {
                        toast({
                          title: "✅ Backend Connected",
                          description: "ATS service is running and ready",
                        });
                      } else {
                        toast({
                          title: "❌ Backend Error",
                          description: "ATS service returned an error",
                          variant: "destructive"
                        });
                      }
                    } catch (error) {
                      toast({
                        title: "❌ Connection Failed",
                        description: "Cannot connect to ATS service. Make sure the backend is running.",
                        variant: "destructive"
                      });
                    }
                  }}
                  className="w-full mt-2"
                >
                  🔍 Test Connection
                </Button> */}
              </CardContent>
            </Card>

            {/* ATS Analysis Results */}
            {showAtsResults && atsAnalysis && (
              <Card className="glass border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display text-xl flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    ATS Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Score Breakdown */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center p-3 bg-muted/20 rounded-lg">
                      <p className="font-semibold">Keyword Score</p>
                      <p className="text-primary">{atsAnalysis.detailedScores?.keywordScore || 'N/A'}/100</p>
                    </div>
                    <div className="text-center p-3 bg-muted/20 rounded-lg">
                      <p className="font-semibold">Content Score</p>
                      <p className="text-primary">{atsAnalysis.detailedScores?.contentScore || 'N/A'}/100</p>
                    </div>
                    <div className="text-center p-3 bg-muted/20 rounded-lg">
                      <p className="font-semibold">Structure Score</p>
                      <p className="text-primary">{atsAnalysis.detailedScores?.structureScore || 'N/A'}/100</p>
                    </div>
                    <div className="text-center p-3 bg-muted/20 rounded-lg">
                      <p className="font-semibold">Relevance Score</p>
                      <p className="text-primary">{atsAnalysis.detailedScores?.relevanceScore || 'N/A'}/100</p>
                    </div>
                  </div>
                  
                  {/* AI Enhancement Status */}
                  {atsAnalysis.aiEnhanced && (
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-sm text-green-600 font-medium">🤖 AI Enhanced Analysis</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Gemini AI Analysis */}
            {showAtsResults && geminiAnalysis && (
              <Card className="glass border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display text-xl flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Strengths */}
                  {geminiAnalysis.strengths && geminiAnalysis.strengths.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-green-600 mb-2">✅ Strengths</h4>
                      <ul className="space-y-1">
                        {geminiAnalysis.strengths.map((strength: string, index: number) => (
                          <li key={index} className="text-sm text-green-700 bg-green-50 p-2 rounded">
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Weaknesses */}
                  {geminiAnalysis.weaknesses && geminiAnalysis.weaknesses.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-orange-600 mb-2">⚠️ Areas for Improvement</h4>
                      <ul className="space-y-1">
                        {geminiAnalysis.weaknesses.map((weakness: string, index: number) => (
                          <li key={index} className="text-sm text-orange-700 bg-orange-50 p-2 rounded">
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Improvement Suggestions */}
                  {geminiAnalysis.improvementSuggestions && geminiAnalysis.improvementSuggestions.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-blue-600 mb-2">💡 Suggestions</h4>
                      <ul className="space-y-1">
                        {geminiAnalysis.improvementSuggestions.map((suggestion: string, index: number) => (
                          <li key={index} className="text-sm text-blue-700 bg-blue-50 p-2 rounded">
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Overall Assessment */}
                  {geminiAnalysis.overallAssessment && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">📊 Overall Assessment</h4>
                      <p className="text-sm text-blue-700">{geminiAnalysis.overallAssessment}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Optimization Suggestions */}
            {showAtsResults && optimizationSuggestions && (
              <Card className="glass border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display text-xl flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Optimization Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {optimizationSuggestions.suggestions?.map((suggestion: any, index: number) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={suggestion.priority === 'High' ? 'destructive' : 'secondary'}>
                          {suggestion.priority}
                        </Badge>
                        <span className="text-sm font-medium">{suggestion.category}</span>
                      </div>
                      <p className="text-sm mb-2">{suggestion.suggestion}</p>
                      <p className="text-xs text-muted-foreground">{suggestion.impact}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Fallback Suggestions */}
            {!showAtsResults && (
              <Card className="glass border-primary/20">
                <CardHeader>
                  <CardTitle className="font-display text-xl flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    General Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
                      {getSuggestionIcon(suggestion.type)}
                      <p className="text-sm flex-1">{suggestion.text}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button 
                variant="cyber" 
                className="w-full"
                onClick={() => setShowPreview(!showPreview)}
              >
                <Eye className="w-4 h-4 mr-2" />
                {showPreview ? 'Hide Preview' : 'Preview Resume'}
              </Button>
              <Button variant="neon" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        {showPreview && (
          <Card className="glass border-primary/20 mt-8">
            <CardHeader>
              <CardTitle className="font-display text-xl">Resume Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white text-black p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
                <div className="text-center mb-6">
                  <h1 className="text-3xl font-bold mb-2">{resumeData.personalInfo.fullName || 'Your Name'}</h1>
                  <p className="text-xl text-gray-600 mb-2">{resumeData.personalInfo.professionalTitle || 'Professional Title'}</p>
                  <div className="text-sm text-gray-500 space-x-4">
                    {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                    {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                    {resumeData.personalInfo.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
                  </div>
                </div>

                {resumeData.personalInfo.summary && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300">Professional Summary</h2>
                    <p className="text-gray-700">{resumeData.personalInfo.summary}</p>
                  </div>
                )}

                {resumeData.experience.some(exp => exp.jobTitle || exp.company) && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300">Work Experience</h2>
                    {resumeData.experience.map((exp, index) => (
                      exp.jobTitle || exp.company ? (
                        <div key={exp.id} className="mb-4">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-semibold">{exp.jobTitle || 'Job Title'}</h3>
                            <span className="text-sm text-gray-600">
                              {exp.startDate && exp.endDate ? `${exp.startDate} - ${exp.endDate}` : 'Date Range'}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{exp.company || 'Company Name'}</p>
                          {exp.description && <p className="text-gray-700">{exp.description}</p>}
                        </div>
                      ) : null
                    ))}
                  </div>
                )}

                {resumeData.education.some(edu => edu.degree || edu.institution) && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300">Education</h2>
                    {resumeData.education.map((edu, index) => (
                      edu.degree || edu.institution ? (
                        <div key={edu.id} className="mb-4">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-semibold">{edu.degree || 'Degree'}</h3>
                            <span className="text-sm text-gray-600">{edu.graduationYear || 'Year'}</span>
                          </div>
                          <p className="text-gray-600 mb-2">{edu.institution || 'Institution'}</p>
                          {edu.gpa && <p className="text-gray-700">GPA: {edu.gpa}</p>}
                        </div>
                      ) : null
                    ))}
                  </div>
                )}

                {Object.values(resumeData.skills).some(skill => skill) && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 border-b-2 border-gray-300">Skills & Technologies</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {resumeData.skills.programmingLanguages && (
                        <div>
                          <h4 className="font-semibold">Programming Languages</h4>
                          <p className="text-gray-700">{resumeData.skills.programmingLanguages}</p>
                        </div>
                      )}
                      {resumeData.skills.frameworks && (
                        <div>
                          <h4 className="font-semibold">Frameworks & Libraries</h4>
                          <p className="text-gray-700">{resumeData.skills.frameworks}</p>
                        </div>
                      )}
                      {resumeData.skills.tools && (
                        <div>
                          <h4 className="font-semibold">Tools & Platforms</h4>
                          <p className="text-gray-700">{resumeData.skills.tools}</p>
                        </div>
                      )}
                      {resumeData.skills.databases && (
                        <div>
                          <h4 className="font-semibold">Databases</h4>
                          <p className="text-gray-700">{resumeData.skills.databases}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}