import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [collections, setCollections] = useState([
    {
      id: 1,
      name: 'Moodboard 1',
      description: 'Creative inspiration for web design',
      assets: [],
      tags: ['web', 'design', 'inspiration']
    }
  ])
  const [savedAssets, setSavedAssets] = useState([])

  useEffect(() => {
    // Simulate user login
    setUser({
      id: 1,
      username: 'creative_user',
      email: 'user@example.com',
      subscriptionTier: 'Pro',
      preferences: ['design', 'photography', 'illustration']
    })
  }, [])

  const saveAsset = (asset, collectionId) => {
    const updatedCollections = collections.map(collection => {
      if (collection.id === collectionId) {
        return {
          ...collection,
          assets: [...collection.assets, asset]
        }
      }
      return collection
    })
    setCollections(updatedCollections)
    
    if (!savedAssets.find(saved => saved.id === asset.id)) {
      setSavedAssets([...savedAssets, asset])
    }
  }

  const createCollection = (name, description) => {
    const newCollection = {
      id: Date.now(),
      name,
      description,
      assets: [],
      tags: []
    }
    setCollections([...collections, newCollection])
    return newCollection
  }

  const removeAssetFromCollection = (assetId, collectionId) => {
    const updatedCollections = collections.map(collection => {
      if (collection.id === collectionId) {
        return {
          ...collection,
          assets: collection.assets.filter(asset => asset.id !== assetId)
        }
      }
      return collection
    })
    setCollections(updatedCollections)
  }

  return (
    <UserContext.Provider value={{
      user,
      collections,
      savedAssets,
      saveAsset,
      createCollection,
      removeAssetFromCollection
    }}>
      {children}
    </UserContext.Provider>
  )
}