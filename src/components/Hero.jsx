import React from 'react'
import { Sparkles, Zap, TrendingUp } from 'lucide-react'
import Button from './ui/Button'

const Hero = () => {
  return (
    <section className="py-16 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-text-primary mb-6 leading-tight">
          Ignite Your <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Visual Inspiration</span>
        </h1>
        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
          Master your creative assets with AI-powered discovery, smart organization, and insightful analytics.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button variant="primary" className="px-8 py-3 text-lg">
            Start Discovering
          </Button>
          <Button variant="outline" className="px-8 py-3 text-lg">
            Watch Demo
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <Sparkles className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">Smart Discovery</h3>
            <p className="text-text-secondary text-sm">AI-powered recommendations tailored to your creative style</p>
          </div>
          <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">Instant Organization</h3>
            <p className="text-text-secondary text-sm">Effortlessly save and categorize your visual inspiration</p>
          </div>
          <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <TrendingUp className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">Analytics Insights</h3>
            <p className="text-text-secondary text-sm">Track trends and optimize your creative strategy</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero