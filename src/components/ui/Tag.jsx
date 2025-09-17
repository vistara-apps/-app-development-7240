import React from 'react'
import { X } from 'lucide-react'

const Tag = ({ children, variant = 'default', onRemove, className = '' }) => {
  const baseClasses = 'inline-flex items-center px-2 py-1 text-xs rounded'
  
  const variants = {
    default: 'bg-accent/20 text-accent',
    removable: 'bg-accent/20 text-accent hover:bg-accent/30'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <span className={classes}>
      {children}
      {variant === 'removable' && onRemove && (
        <button 
          onClick={onRemove}
          className="ml-1 hover:text-accent/70 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  )
}

export default Tag