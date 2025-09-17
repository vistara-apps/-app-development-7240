import React from 'react'
import { TrendingUp, Eye, Heart, Download, Users, Calendar } from 'lucide-react'
import Card from './ui/Card'

const Analytics = () => {
  const metrics = [
    { label: 'Total Views', value: '12.4K', change: '+15%', icon: Eye },
    { label: 'Saved Assets', value: '2,847', change: '+23%', icon: Heart },
    { label: 'Collections', value: '47', change: '+8%', icon: Download },
    { label: 'Community Reach', value: '5.2K', change: '+31%', icon: Users },
  ]

  const trendingCategories = [
    { name: 'UI/UX Design', percentage: 34, color: 'bg-accent' },
    { name: 'Photography', percentage: 28, color: 'bg-primary' },
    { name: 'Illustration', percentage: 22, color: 'bg-purple-500' },
    { name: 'Branding', percentage: 16, color: 'bg-blue-500' },
  ]

  return (
    <section className="py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-text-primary mb-2">Analytics Dashboard</h2>
        <p className="text-text-secondary">Track your visual content performance and trends</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} variant="elevated" className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-8 h-8 text-accent" />
                <span className="text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded">
                  {metric.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">{metric.value}</div>
              <div className="text-sm text-text-secondary">{metric.label}</div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="elevated" className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-accent" />
            Trending Categories
          </h3>
          <div className="space-y-4">
            {trendingCategories.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-primary">{category.name}</span>
                  <span className="text-text-secondary">{category.percentage}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className={`${category.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="elevated" className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" />
            Activity Timeline
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <div className="flex-1">
                <p className="text-text-primary text-sm">New collection "Web Design Trends" created</p>
                <p className="text-text-secondary text-xs">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <div className="flex-1">
                <p className="text-text-primary text-sm">12 new assets saved to "Inspiration"</p>
                <p className="text-text-secondary text-xs">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-text-primary text-sm">Weekly analytics report generated</p>
                <p className="text-text-secondary text-xs">1 day ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

export default Analytics