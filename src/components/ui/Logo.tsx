import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  userLogo?: string; // This will be the user's uploaded logo
}

export default function Logo({ className = "", showText = true, size = 'md', userLogo }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10', 
    lg: 'h-12 w-12'
  };

  const textSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <Link 
      to="/" 
      className={`flex items-center space-x-3 group transition-transform hover:scale-105 ${className}`}
    >
      
      <img 
        src={userLogo || "./assets/skillcircuit-logo.png"} 
        alt="SkillCircuit Logo" 
        className={`${sizeClasses[size]} object-contain`}
      />
      {showText && (
        <span className={`${textSizeClasses[size]} font-display font-bold text-foreground tracking-tight`}>
          SkillCircuit
        </span>
      )}
    </Link>
  );
}