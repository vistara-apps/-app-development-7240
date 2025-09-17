import React, { useState, useEffect } from 'react'
import AssetCard from './ui/AssetCard'
import Button from './ui/Button'
import { Shuffle, Filter } from 'lucide-react'
import { mockAssets } from '../data/mockAssets'

const DiscoveryFeed = ({ openModal }) => {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'design', 'photography', 'illustration', 'ui/ux', 'branding']

  useEffect(() => {
    // Simulate API call with mock data
    setTimeout(() => {
      setAssets(mockAssets)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredAssets = selectedCategory === 'all' 
    ? assets 
    : assets.filter(asset => asset.tags.includes(selectedCategory))

  if (loading) {
    return (
      <section className="py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-surface rounded-lg h-64 animate-pulse"></div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary mb-2">Trending Visuals</h2>
          <p className="text-text-secondary">Curated inspiration from expert collections</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <Button variant="outline" className="flex items-center space-x-2">
            <Shuffle className="w-4 h-4" />
            <span>Shuffle</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'secondary'}
            onClick={() => setSelectedCategory(category)}
            className="capitalize"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAssets.map((asset) => (
          <AssetCard 
            key={asset.id} 
            asset={asset} 
            variant="gridItem"
            openModal={openModal}
          />
        ))}
      </div>
    </section>
  )
}

export default DiscoveryFeed