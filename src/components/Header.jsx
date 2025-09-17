import React from 'react'
import { Search, User, Grid, BarChart3, Heart } from 'lucide-react'
import Button from './ui/Button'

const Header = ({ currentView, setCurrentView }) => {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg"></div>
              <span className="text-xl font-bold text-text-primary">VisuSpark</span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              <Button
                variant={currentView === 'discover' ? 'primary' : 'secondary'}
                onClick={() => setCurrentView('discover')}
                className="flex items-center space-x-2"
              >
                <Search className="w-4 h-4" />
                <span>Discover</span>
              </Button>
              <Button
                variant={currentView === 'collections' ? 'primary' : 'secondary'}
                onClick={() => setCurrentView('collections')}
                className="flex items-center space-x-2"
              >
                <Grid className="w-4 h-4" />
                <span>Collections</span>
              </Button>
              <Button
                variant={currentView === 'analytics' ? 'primary' : 'secondary'}
                onClick={() => setCurrentView('analytics')}
                className="flex items-center space-x-2"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Analytics</span>
              </Button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center bg-surface rounded-lg px-3 py-2 border border-white/10">
              <Search className="w-4 h-4 text-text-secondary mr-2" />
              <input
                type="text"
                placeholder="Search inspiration..."
                className="bg-transparent text-text-primary placeholder-text-secondary outline-none text-sm w-48"
              />
            </div>
            <Button variant="icon">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header