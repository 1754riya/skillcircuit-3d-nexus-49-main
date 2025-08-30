import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Code, 
  Shield, 
  Database, 
  Zap, 
  Target, 
  Users, 
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';
import Laptop3D from '@/components/3d/Laptop3D';
import Header from '@/components/layout/Header';

export default function Landing() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Mock Interviews',
      description: 'Practice with AI interviewers for both technical and behavioral questions',
      color: 'text-blue-400'
    },
    {
      icon: TrendingUp,
      title: 'Dynamic Learning Roadmaps',
      description: 'Personalized skill tracks with progress tracking and company-specific prep',
      color: 'text-green-400'
    },
    {
      icon: Target,
      title: 'ATS Resume Builder',
      description: 'Build optimized resumes with real-time ATS scoring and suggestions',
      color: 'text-purple-400'
    },
    {
      icon: Zap,
      title: 'Unified Analytics',
      description: 'Connect GitHub, LeetCode, HackerRank for comprehensive progress insights',
      color: 'text-yellow-400'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Access to exclusive Discord community and tech opportunities',
      color: 'text-red-400'
    },
    {
      icon: CheckCircle,
      title: 'Automated Job Applications',
      description: 'Smart job recommendations based on your skills and preferences',
      color: 'text-cyan-400'
    }
  ];

  const skillCategories = [
    {
      name: 'Data Science',
      icon: Database,
      description: 'ML, Statistics, Python, R',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10'
    },
    {
      name: 'Software Engineering',
      icon: Code,
      description: 'Algorithms, System Design, Full-stack',
      color: 'text-green-400',
      bgColor: 'bg-green-400/10'
    },
    {
      name: 'Web3/Blockchain',
      icon: Brain,
      description: 'Smart Contracts, DeFi, Solidity',
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10'
    },
    {
      name: 'Cybersecurity',
      icon: Shield,
      description: 'Network Security, Ethical Hacking',
      color: 'text-red-400',
      bgColor: 'bg-red-400/10'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer at Google',
      content: 'SkillCircuit helped me land my dream job at Google. The AI mock interviews were incredibly realistic!',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Data Scientist at Microsoft',
      content: 'The personalized roadmaps and progress tracking kept me motivated throughout my learning journey.',
      rating: 5
    },
    {
      name: 'Priya Patel',
      role: 'Blockchain Developer at Coinbase',
      content: 'Amazing platform! The Web3 track helped me transition from traditional development to blockchain.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  ✨ AI-Powered Learning Platform
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Master Tech Skills,
                  <br />
                  <span className="bg-gradient-cyber bg-clip-text text-transparent">
                    Land Dream Jobs
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Your comprehensive platform for skill development, interview preparation, 
                  and career acceleration in Data Science, Software Engineering, Web3, and Cybersecurity.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/auth">
                  <Button variant="hero" size="xl">
                    <Play className="mr-2 h-5 w-5" />
                    Start Free Trial
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button variant="neon" size="xl">
                    Watch Demo
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Free 7-day trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            <div className="relative h-[500px]">
              <div className="absolute inset-0 bg-gradient-radial from-primary/20 to-transparent animate-pulse-glow" />
              <Laptop3D className="animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Everything You Need to
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Succeed</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive tools and resources designed to accelerate your tech career journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="cyber-border tech-glow group">
                <CardHeader>
                  <div className={`p-3 rounded-lg bg-gradient-to-br from-background to-muted w-fit`}>
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Master In-Demand
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Tech Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose your path and follow structured learning roadmaps designed by industry experts
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((skill, index) => (
              <Card key={index} className="cyber-border tech-glow group cursor-pointer">
                <CardHeader className="text-center">
                  <div className={`mx-auto p-4 rounded-lg ${skill.bgColor} w-fit`}>
                    <skill.icon className={`h-8 w-8 ${skill.color}`} />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {skill.name}
                  </CardTitle>
                  <CardDescription>{skill.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-primary/10">
                    Explore Track <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Success Stories from Our
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Community</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass">
                <CardHeader>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Ready to Transform Your
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Tech Career?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of developers who have accelerated their careers with SkillCircuit
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/signup">
                <Button variant="hero" size="xl">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="neon" size="xl">
                  View Pricing
                </Button>
              </Link>
            </div>
            <div className="text-sm text-muted-foreground">
              Start with our free trial • No commitment required
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}