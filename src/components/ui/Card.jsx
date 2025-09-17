import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-surface border border-white/10 rounded-lg'
  
  const variants = {
    default: '',
    elevated: 'shadow-card',
    minimal: 'border-0 bg-transparent'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card