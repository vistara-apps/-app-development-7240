import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent'
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent to-primary text-white hover:from-accent/90 hover:to-primary/90 shadow-card',
    secondary: 'bg-surface text-text-primary border border-white/10 hover:bg-surface/80 hover:border-white/20',
    outline: 'border border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50',
    icon: 'bg-surface/50 text-text-primary hover:bg-surface border border-white/10 p-2'
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
  
  return (
    <button 
      type={type}
      className={classes} 
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button