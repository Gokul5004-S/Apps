import React from 'react'
import './LandingView.css'

export default function LandingView({ onStart }) {
    return (
        <div className="hero">
            <h1>Navigate with Ease</h1>
            <p>
                Seamless floor navigation and management for your modern workspace.
                Find your way around faster and smarter.
            </p>
            <button className="cta-button" onClick={onStart}>
                Get Started
            </button>
        </div>
    )
}
