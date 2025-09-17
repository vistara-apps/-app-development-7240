import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DiscoveryFeed from './components/DiscoveryFeed'
import Collections from './components/Collections'
import Analytics from './components/Analytics'
import Modal from './components/Modal'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('discover')
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState(null)

  const openModal = (content) => {
    setModalContent(content)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setModalContent(null)
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-purple-700">
        <Header currentView={currentView} setCurrentView={setCurrentView} />
        
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {currentView === 'discover' && (
            <>
              <Hero />
              <DiscoveryFeed openModal={openModal} />
            </>
          )}
          {currentView === 'collections' && <Collections openModal={openModal} />}
          {currentView === 'analytics' && <Analytics />}
        </main>

        {showModal && (
          <Modal onClose={closeModal}>
            {modalContent}
          </Modal>
        )}
      </div>
    </UserProvider>
  )
}

export default App