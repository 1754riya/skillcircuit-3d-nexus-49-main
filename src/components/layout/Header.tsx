import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut, 
  Sun, 
  Moon,
  Brain,
  Code,
  Shield,
  Database
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import Logo from '@/components/ui/Logo';
import { useAuth } from '@/contexts/AuthContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('light');
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const skillCategories = [
    { name: 'Data Science', icon: Database, path: '/skills/data-science' },
    { name: 'Software Engineering', icon: Code, path: '/skills/software' },
    { name: 'Web3/Blockchain', icon: Brain, path: '/skills/web3' },
    { name: 'Cybersecurity', icon: Shield, path: '/skills/cybersecurity' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        {/* Logo */}
        <Logo />

        <nav className="hidden md:flex items-center space-x-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-foreground font-tech font-medium">
                Skills <Brain className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 glass">
              {skillCategories.map((category) => (
                <DropdownMenuItem 
                  key={category.name}
                  onClick={() => navigate(category.path)}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <category.icon className="h-4 w-4 text-primary" />
                  <span>{category.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user && (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" className="font-tech font-medium">Dashboard</Button>
              </Link>
              <Link to="/mock-interviews">
                <Button variant="ghost" className="font-tech font-medium">AI Interviews</Button>
              </Link>
              <Link to="/learning-roadmap">
                <Button variant="ghost" className="font-tech font-medium">Roadmaps</Button>
              </Link>
              <Link to="/resume-builder">
                <Button variant="ghost" className="font-tech font-medium">Resume Builder</Button>
              </Link>
              <Link to="/analytics">
                <Button variant="ghost" className="font-tech font-medium">Analytics</Button>
              </Link>
              <Link to="/job-applications">
                <Button variant="ghost" className="font-tech font-medium">Jobs</Button>
              </Link>
              <Link to="/community">
                <Button variant="ghost" className="font-tech font-medium">Community</Button>
              </Link>
            </>
          )}

          <Link to="/pricing">
            <Button variant="ghost" className="font-tech font-medium">Pricing</Button>
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-foreground hover:bg-accent"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {user ? (
            <>
              {/* <Badge variant="secondary">
                Free Trial
              </Badge> */}
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 glass" align="end">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={handleSignOut}
                    className="text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/login">
                <Button variant="ghost" className="font-tech font-medium">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button variant="cyber" size="sm" className="font-tech font-semibold">
                  Get Started
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 glass">
          <nav className="container px-4 py-4 space-y-3">
            {skillCategories.map((category) => (
              <Link 
                key={category.name}
                to={category.path}
                className="flex items-center space-x-2 py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <category.icon className="h-4 w-4" />
                <span>{category.name}</span>
              </Link>
            ))}
            
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Dashboard
                  </Button>
                </Link>
                <Link to="/mock-interviews" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    AI Interviews
                  </Button>
                </Link>
                <Link to="/learning-roadmap" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Roadmaps
                  </Button>
                </Link>
                <Link to="/resume-builder" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Resume Builder
                  </Button>
                </Link>
                <Link to="/analytics" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Analytics
                  </Button>
                </Link>
                <Link to="/job-applications" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Jobs
                  </Button>
                </Link>
                <Link to="/community" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Community
                  </Button>
                </Link>
              </>
            ) : (
              <div className="space-y-2 pt-4">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="cyber" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
            
            <Link to="/pricing" onClick={() => setIsMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Pricing
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}