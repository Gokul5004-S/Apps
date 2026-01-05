import { useState } from 'react'
import './App.css'
import Header from './components/Auth/Header'
import LandingView from './components/Home/LandingView'
import SelectionView from './components/House/SelectionView'
import InteriorView from './components/House/InteriorView'

import SmartNavigator from './components/SmartNavigator'

function App() {
  const [currentView, setCurrentView] = useState('landing') // 'landing', 'selection', 'interior'
  const [selectedFloor, setSelectedFloor] = useState(1)

  const navigateTo = (view) => {
    setCurrentView(view)
  }

  // Expects 0-based index for SelectionView click compatibility
  const handleSelectFloor = (floorIndex) => {
    setSelectedFloor(floorIndex + 1)
    navigateTo('interior')
  }

  // Expects 1-based floor number from SmartNavigator
  const handleDirectNavigation = (floorNumber) => {
    // Boundary check
    if (floorNumber < 1 || floorNumber > 10) return;

    setSelectedFloor(floorNumber)
    navigateTo('interior')
  }

  return (
    <div className="container">
      {/* Header */}
      <Header />

      {/* View Content */}
      <main className="main-content" style={{ flex: 1, display: 'flex' }}>

        {/* Landing View */}
        {currentView === 'landing' && (
          <LandingView onStart={() => navigateTo('selection')} />
        )}

        {/* Selection View (3D Model) */}
        {currentView === 'selection' && (
          <SelectionView
            onBack={() => navigateTo('landing')}
            onSelectHouse={(floorIndex) => handleSelectFloor(floorIndex)}
          />
        )}

        {/* Interior View */}
        {currentView === 'interior' && (
          <InteriorView
            onBack={() => navigateTo('selection')}
            floorNumber={selectedFloor}
            onChangeFloor={setSelectedFloor}
          />
        )}

      </main>

      {/* Smart Navigation Overlay (Always Visible) */}
      <SmartNavigator onNavigate={handleDirectNavigation} />
    </div>
  )
}

export default App
