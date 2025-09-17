import React, { useState } from 'react'
import { Heart, Download, Eye, Plus, X } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import Button from './Button'
import SaveAssetModal from '../SaveAssetModal'

const AssetCard = ({ asset, variant = 'gridItem', openModal, showRemove = false, collectionId }) => {
  const { savedAssets, removeAssetFromCollection } = useUser()
  const [isLiked, setIsLiked] = useState(savedAssets.some(saved => saved.id === asset.id))
  const [showSaveModal, setShowSaveModal] = useState(false)

  const handleSave = () => {
    setShowSaveModal(true)
  }

  const handleRemove = () => {
    if (collectionId) {
      removeAssetFromCollection(asset.id, collectionId)
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleViewDetails = () => {
    openModal(
      <div className="p-6">
        <img 
          src={asset.url} 
          alt={asset.title}
          className="w-full h-96 object-cover rounded-lg mb-4"
        />
        <h3 className="text-xl font-semibold text-text-primary mb-2">{asset.title}</h3>
        <p className="text-text-secondary mb-4">{asset.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {asset.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-accent/20 text-accent text-xs rounded">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-text-secondary text-sm">
            <span className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              {asset.views}
            </span>
            <span className="flex items-center">
              <Heart className="w-4 h-4 mr-1" />
              {asset.likes}
            </span>
          </div>
          <Button variant="primary" onClick={handleSave}>
            Save to Collection
          </Button>
        </div>
      </div>
    )
  }

  if (variant === 'listItem') {
    return (
      <>
        <div className="bg-surface rounded-lg p-4 border border-white/10 hover:border-white/20 transition-all duration-200">
          <div className="flex items-center space-x-4">
            <img 
              src={asset.url} 
              alt={asset.title}
              className="w-20 h-20 object-cover rounded-lg cursor-pointer"
              onClick={handleViewDetails}
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-primary mb-1">{asset.title}</h3>
              <p className="text-text-secondary text-sm mb-2">{asset.description}</p>
              <div className="flex flex-wrap gap-1">
                {asset.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="px-2 py-1 bg-accent/20 text-accent text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="icon" onClick={handleLike}>
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              {showRemove ? (
                <Button variant="icon" onClick={handleRemove}>
                  <X className="w-4 h-4" />
                </Button>
              ) : (
                <Button variant="icon" onClick={handleSave}>
                  <Plus className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
        {showSaveModal && (
          <SaveAssetModal 
            asset={asset} 
            onClose={() => setShowSaveModal(false)} 
          />
        )}
      </>
    )
  }

  return (
    <>
      <div className="group bg-surface rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-200 animate-scale-in">
        <div className="relative overflow-hidden">
          <img 
            src={asset.url} 
            alt={asset.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={handleViewDetails}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="absolute bottom-3 left-3 right-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-white text-sm">
                  <span className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {asset.views}
                  </span>
                  <span className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    {asset.likes}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="icon" onClick={handleLike} className="bg-white/20 backdrop-blur-sm">
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </Button>
                  {showRemove ? (
                    <Button variant="icon" onClick={handleRemove} className="bg-white/20 backdrop-blur-sm">
                      <X className="w-4 h-4 text-white" />
                    </Button>
                  ) : (
                    <Button variant="icon" onClick={handleSave} className="bg-white/20 backdrop-blur-sm">
                      <Plus className="w-4 h-4 text-white" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-1">{asset.title}</h3>
          <div className="flex flex-wrap gap-1 mb-3">
            {asset.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-2 py-1 bg-accent/20 text-accent text-xs rounded">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-text-secondary text-sm line-clamp-2">{asset.description}</p>
        </div>
      </div>
      {showSaveModal && (
        <SaveAssetModal 
          asset={asset} 
          onClose={() => setShowSaveModal(false)} 
        />
      )}
    </>
  )
}

export default AssetCard