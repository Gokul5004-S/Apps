import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html, Environment } from '@react-three/drei'
import * as THREE from 'three'
import Interior3D from './Interior3D'
import './InteriorView.css'

export default function InteriorView({ onBack, floorNumber, onChangeFloor }) {
    const handlePrev = () => {
        if (floorNumber > 1 && onChangeFloor) onChangeFloor(floorNumber - 1)
    }

    const handleNext = () => {
        if (floorNumber < 10 && onChangeFloor) onChangeFloor(floorNumber + 1)
    }

    return (
        <div className="interior-view">
            <button className="back-button" onClick={onBack}>
                ← Back to Model
            </button>
            <h2>Interior View - Floor {floorNumber}</h2>

            <div className="interior-image-container">
                {/* Navigation Arrows */}
                {floorNumber > 1 && (
                    <button className="nav-arrow nav-prev" onClick={handlePrev} title="Previous Floor">
                        ▼
                    </button>
                )}

                {floorNumber < 10 && (
                    <button className="nav-arrow nav-next" onClick={handleNext} title="Next Floor">
                        ▲
                    </button>
                )}

                <Canvas camera={{ position: [0, 15, 10], fov: 45 }}>
                    <ambientLight intensity={0.7} />
                    <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

                    <Suspense fallback={<Html center>Building Room...</Html>}>
                        <Interior3D floorNumber={floorNumber} />
                        <Environment preset="city" />
                    </Suspense>

                    {/* Controls: Full 3D Rotation Enabled */}
                    <OrbitControls
                        enableRotate={true}
                        enablePan={true}
                        enableZoom={true}
                        maxPolarAngle={Math.PI / 2.1} // Prevent going under the floor
                    />
                </Canvas>

                {/* Interaction Hint */}
                <div style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 0,
                    width: '100%',
                    textAlign: 'center',
                    pointerEvents: 'none',
                    color: '#888',
                    fontSize: '0.8rem',
                    background: 'rgba(255,255,255,0.8)',
                    padding: '5px'
                }}>
                    Left Click to Rotate • Right Click or Shift+Click to Pan • Scroll to Zoom
                </div>
            </div>
        </div>
    )
}
