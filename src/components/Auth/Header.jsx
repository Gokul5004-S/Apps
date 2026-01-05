import React from 'react'
import './Header.css'

export default function Header() {
    return (
        <header className="header">
            <div className="logo-section">
                <h2>Floor Nav</h2>
            </div>
            <nav className="nav-buttons">
                <button className="btn btn-login" onClick={() => console.log('Login clicked')}>
                    Login
                </button>
                <button className="btn btn-signin" onClick={() => console.log('Sign In clicked')}>
                    Sign In
                </button>
            </nav>
        </header>
    )
}
