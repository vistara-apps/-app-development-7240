import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import CollectionCard from './ui/CollectionCard'
import AssetCard from './ui/AssetCard'
import Button from './ui/Button'
import Input from './ui/Input'
import { Plus, Grid, List } from 'lucide-react'

const Collections = ({ openModal }) => {
  const { collections, createCollection } = useUser()
  const [viewMode, setViewMode] = useState('grid')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [newCollectionDescription, setNewCollectionDescription] = useState('')
  const [selectedCollection, setSelectedCollection] = useState(null)

  const handleCreateCollection = (e) => {
    e.preventDefault()
    if (newCollectionName.trim()) {
      createCollection(newCollectionName, newCollectionDescription)
      setNewCollectionName('')
      setNewCollectionDescription('')
      setShowCreateForm(false)
    }
  }

  if (selectedCollection) {
    return (
      <section className="py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button 
              variant="secondary" 
              onClick={() => setSelectedCollection(null)}
              className="mb-4"
            >
              ← Back to Collections
            </Button>
            <h2 className="text-3xl font-semibold text-text-primary">{selectedCollection.name}</h2>
            <p className="text-text-secondary">{selectedCollection.description}</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {selectedCollection.assets.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-secondary mb-4">No assets in this collection yet</p>
            <Button variant="primary">Add Assets</Button>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
          }>
            {selectedCollection.assets.map((asset) => (
              <AssetCard 
                key={asset.id} 
                asset={asset} 
                variant={viewMode === 'grid' ? 'gridItem' : 'listItem'}
                openModal={openModal}
                showRemove={true}
                collectionId={selectedCollection.id}
              />
            ))}
          </div>
        )}
      </section>
    )
  }

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary mb-2">My Collections</h2>
          <p className="text-text-secondary">Organize your visual inspiration</p>
        </div>
        
        <Button 
          variant="primary" 
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Collection</span>
        </Button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateCollection} className="bg-surface rounded-lg p-6 mb-8 border border-white/10">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Collection</h3>
          <div className="space-y-4">
            <Input
              placeholder="Collection name"
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
              required
            />
            <Input
              type="textarea"
              placeholder="Description (optional)"
              value={newCollectionDescription}
              onChange={(e) => setNewCollectionDescription(e.target.value)}
            />
            <div className="flex items-center space-x-4">
              <Button type="submit" variant="primary">Create Collection</Button>
              <Button 
                type="button" 
                variant="secondary" 
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <CollectionCard 
            key={collection.id} 
            collection={collection}
            onClick={() => setSelectedCollection(collection)}
          />
        ))}
      </div>
    </section>
  )
}

export default Collections