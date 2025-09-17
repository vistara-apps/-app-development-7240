import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import Button from './ui/Button'
import Input from './ui/Input'
import { Plus, Check } from 'lucide-react'

const SaveAssetModal = ({ asset, onClose }) => {
  const { collections, saveAsset, createCollection } = useUser()
  const [selectedCollection, setSelectedCollection] = useState(collections[0]?.id || null)
  const [showNewCollectionForm, setShowNewCollectionForm] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (selectedCollection) {
      saveAsset(asset, selectedCollection)
      setSaved(true)
      setTimeout(() => {
        onClose()
      }, 1000)
    }
  }

  const handleCreateAndSave = () => {
    if (newCollectionName.trim()) {
      const newCollection = createCollection(newCollectionName, '')
      saveAsset(asset, newCollection.id)
      setSaved(true)
      setTimeout(() => {
        onClose()
      }, 1000)
    }
  }

  if (saved) {
    return (
      <div className="p-6 text-center">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">Asset Saved!</h3>
        <p className="text-text-secondary">Your asset has been added to the collection.</p>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-start space-x-4 mb-6">
        <img 
          src={asset.url} 
          alt={asset.title}
          className="w-20 h-20 object-cover rounded-lg"
        />
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">{asset.title}</h3>
          <p className="text-text-secondary text-sm">{asset.description}</p>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-md font-semibold text-text-primary mb-3">Save to Collection</h4>
        
        {!showNewCollectionForm ? (
          <div className="space-y-3">
            {collections.map(collection => (
              <label key={collection.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="collection"
                  value={collection.id}
                  checked={selectedCollection === collection.id}
                  onChange={(e) => setSelectedCollection(parseInt(e.target.value))}
                  className="text-accent focus:ring-accent"
                />
                <div>
                  <div className="text-text-primary font-medium">{collection.name}</div>
                  <div className="text-text-secondary text-sm">{collection.assets.length} assets</div>
                </div>
              </label>
            ))}
            
            <button
              onClick={() => setShowNewCollectionForm(true)}
              className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create new collection</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input
              placeholder="Collection name"
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
            />
            <div className="flex items-center space-x-3">
              <Button 
                variant="primary" 
                onClick={handleCreateAndSave}
                disabled={!newCollectionName.trim()}
              >
                Create & Save
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => setShowNewCollectionForm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>

      {!showNewCollectionForm && (
        <div className="flex items-center justify-end space-x-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSave}
            disabled={!selectedCollection}
          >
            Save Asset
          </Button>
        </div>
      )}
    </div>
  )
}

export default SaveAssetModal