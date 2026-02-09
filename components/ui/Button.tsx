import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-blue-600 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.16)] rounded-tl-[50px] rounded-tr-[50px] rounded-br-[50px] rounded-bl-[50px]", // 50px corners as requested
    secondary: "bg-[#232323] text-white hover:bg-[#2a2a2a] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.16)] rounded-[100px]", // 100px corners as requested
    outline: "border border-[#333] text-white hover:bg-white/5 rounded-full",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;