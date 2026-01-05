import React from 'react'
import House3D from './House3D'
import './SelectionView.css'

export default function SelectionView({ onBack, onSelectHouse }) {
    return (
        <div className="selection-view">
            <button className="back-button" onClick={onBack}>
                ← Back
            </button>
            <h2>Select a Floor Plan</h2>
            <div className="house-model-container" style={{ width: '100%', maxWidth: '800px', padding: 0, overflow: 'hidden' }}>
                <House3D onSelect={onSelectHouse} />
                <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', paddingBottom: '1rem' }}>
                    Unit 101 (Interactive 3D Model: Drag to Spin, Click to View Interior)
                </p>
            </div>
        </div>
    )
}
