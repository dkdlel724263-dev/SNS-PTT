
import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'choice';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary', className = '' }) => {
  const baseStyles = "px-6 py-3 rounded-2xl font-bold transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center text-center";
  const variants = {
    primary: "bg-sky-400 text-white hover:bg-sky-500",
    secondary: "bg-white text-sky-500 border-2 border-sky-400 hover:bg-sky-50",
    danger: "bg-pink-400 text-white hover:bg-pink-500",
    choice: "bg-white text-slate-700 border-2 border-slate-100 hover:border-sky-300 hover:bg-sky-50 text-left justify-start w-full py-4 px-5"
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
