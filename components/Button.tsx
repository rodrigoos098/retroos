import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
    children, 
    variant = 'primary', 
    className = '', 
    icon,
    ...props 
}) => {
    const baseStyle = "flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed text-sm";
    
    const variants = {
        primary: "bg-orange-600 hover:bg-orange-500 text-white focus:ring-orange-500 shadow-lg shadow-orange-900/20",
        secondary: "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 focus:ring-zinc-500 border border-zinc-700",
        danger: "bg-red-600 hover:bg-red-500 text-white focus:ring-red-500",
        ghost: "bg-transparent hover:bg-zinc-800 text-zinc-400 hover:text-white"
    };

    return (
        <button 
            className={`${baseStyle} ${variants[variant]} ${className}`} 
            {...props}
        >
            {icon && <span className="w-4 h-4">{icon}</span>}
            {children}
        </button>
    );
};