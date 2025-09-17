import React from 'react'
import { Folder, Eye } from 'lucide-react'

const CollectionCard = ({ collection, onClick }) => {
  const previewImages = collection.assets.slice(0, 4)
  
  return (
    <div 
      className="bg-surface rounded-lg p-4 border border-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      <div className="mb-4">
        {previewImages.length > 0 ? (
          <div className="grid grid-cols-2 gap-1 h-32 rounded-lg overflow-hidden">
            {previewImages.map((asset, index) => (
              <img
                key={index}
                src={asset.url}
                alt=""
                className="w-full h-full object-cover"
              />
            ))}
            {previewImages.length < 4 && (
              [...Array(4 - previewImages.length)].map((_, index) => (
                <div key={`empty-${index}`} className="bg-surface border border-white/10 flex items-center justify-center">
                  <Folder className="w-6 h-6 text-text-secondary" />
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="h-32 bg-surface border border-white/10 rounded-lg flex items-center justify-center">
            <Folder className="w-8 h-8 text-text-secondary" />
          </div>
        )}
      </div>
      
      <div>
        <h3 className="font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
          {collection.name}
        </h3>
        <p className="text-text-secondary text-sm mb-3 line-clamp-2">
          {collection.description || 'No description'}
        </p>
        <div className="flex items-center justify-between text-text-secondary text-sm">
          <span>{collection.assets.length} assets</span>
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>Private</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollectionCard