import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Video, Phone, Bot, Zap, Clock, Target } from "lucide-react";

export default function MockInterviews() {
  const [isWidgetLoaded, setIsWidgetLoaded] = useState(false);

  useEffect(() => {
    // Load OmniDimension AI Agent Widget
    const script = document.createElement('script');
    script.id = 'omnidimension-web-widget';
    script.async = true;
    script.src = 'https://backend.omnidim.io/web_widget.js?secret_key=55db55b115c3f7c8b9d3d1b742f639da';
    script.onload = () => {
      setIsWidgetLoaded(true);
      console.log('OmniDimension AI Widget loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load OmniDimension AI Widget');
    };
    document.body.appendChild(script);

    return () => {
      const existingScript = document.getElementById('omnidimension-web-widget');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  const openAIWidget = () => {
    if (isWidgetLoaded) {
      // Trigger the AI widget to open
      window.dispatchEvent(new CustomEvent('open-ai-widget'));
    } else {
      console.warn('AI Widget not loaded yet');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-radial">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent">
            AI-Powered Mock Interviews
          </h1>
          <p className="font-sans text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Practice with our advanced AI interviewer and get personalized feedback to ace your next tech interview
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Bot className="w-4 h-4 mr-1" />
              AI-Powered
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Zap className="w-4 h-4 mr-1" />
              Real-time Feedback
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Target className="w-4 h-4 mr-1" />
              Company-Specific
            </Badge>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Web Call Option */}
          <Card className="glass border-primary/20 hover:border-primary/40 transition-all duration-300 group">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-cyber rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow transition-all duration-300">
                <Video className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="font-display text-2xl">Video Interview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-center">
                Experience a realistic video interview with our AI interviewer. Get visual feedback and practice your body language.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>30-60 minutes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="w-4 h-4 text-primary" />
                  <span>Technical & Behavioral Questions</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  <span>Instant Feedback & Scoring</span>
                </div>
              </div>
              <Button variant="cyber" className="w-full" onClick={openAIWidget}>
                <Video className="w-4 h-4 mr-2" />
                Start Video Interview
              </Button>
            </CardContent>
          </Card>

          {/* Phone Call Option */}
          <Card className="glass border-primary/20 hover:border-primary/40 transition-all duration-300 group">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-secondary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow-secondary transition-all duration-300">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="font-display text-2xl">Phone Interview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-center">
                Focus purely on your communication skills with audio-only interviews. Perfect for phone screening practice.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>20-45 minutes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="w-4 h-4 text-primary" />
                  <span>Communication Focus</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  <span>Voice Analysis & Tips</span>
                </div>
              </div>
              <Button variant="neon" className="w-full" onClick={openAIWidget}>
                <Phone className="w-4 h-4 mr-2" />
                Start Phone Interview
              </Button>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-12" />

        {/* Interview Categories */}
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-bold mb-4">Interview Categories</h2>
          <p className="text-muted-foreground">Choose your focus area for targeted practice</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { name: "Data Science", count: "50+ Questions", color: "bg-blue-500/10 border-blue-500/20 text-blue-400" },
            { name: "Software Engineering", count: "100+ Questions", color: "bg-green-500/10 border-green-500/20 text-green-400" },
            { name: "Web3/Blockchain", count: "30+ Questions", color: "bg-purple-500/10 border-purple-500/20 text-purple-400" },
            { name: "Cybersecurity", count: "40+ Questions", color: "bg-red-500/10 border-red-500/20 text-red-400" }
          ].map((category) => (
            <Card key={category.name} className={`glass ${category.color} cursor-pointer hover:scale-105 transition-all duration-300`}>
              <CardContent className="p-4 text-center">
                <h3 className="font-display font-semibold mb-1">{category.name}</h3>
                <p className="text-xs opacity-80">{category.count}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Widget Integration */}
        <div className="text-center">
          {isWidgetLoaded ? (
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                <Bot className="w-4 h-4 mr-2" />
                AI Interview Agent Ready
              </Badge>
              <div className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
                <h3 className="font-display text-xl font-semibold mb-2">Ready to Start Your Interview?</h3>
                <p className="text-muted-foreground mb-4">
                  Our AI interviewer is powered by OmniDimension's advanced conversational AI. 
                  Choose your preferred interview mode above to begin your practice session.
                </p>
                <Button variant="cyber" onClick={openAIWidget} className="mr-4">
                  <Zap className="w-4 h-4 mr-2" />
                  Quick Start Interview
                </Button>
                <Button variant="ghost" className="text-primary">
                  Learn More About AI Interviews
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                <Clock className="w-4 h-4 mr-2" />
                Loading AI Interview Agent...
              </Badge>
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}