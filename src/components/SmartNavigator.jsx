import React, { useState, useEffect, useRef } from 'react'
import './SmartNavigator.css'

export default function SmartNavigator({ onNavigate }) {
    const [isOpen, setIsOpen] = useState(false) // Start closed
    const [query, setQuery] = useState('')
    const [messages, setMessages] = useState([
        { text: 'Where would you like to go?', sender: 'bot' }
    ])
    const [step, setStep] = useState('idle') // idle, asking_cafeteria, asking_floor_for_bathroom
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(scrollToBottom, [messages])

    const handleSend = () => {
        if (!query.trim()) return

        // Add user message
        const newMessages = [...messages, { text: query, sender: 'user' }]
        setMessages(newMessages)
        const userInput = query.toLowerCase()
        setQuery('')

        // Process Input based on current step
        setTimeout(() => {
            processInput(userInput, newMessages)
        }, 500)
    }

    const addBotMessage = (text, currentMsgs) => {
        setMessages([...currentMsgs, { text, sender: 'bot' }])
    }

    const processInput = (input, currentMsgs) => {
        // --- STEP: ASKING CAFETERIA OPTION ---
        if (step === 'asking_cafeteria') {
            if (input.includes('4')) {
                addBotMessage("Navigating to 4th Floor Cafeteria.", currentMsgs)
                onNavigate(4)
                setStep('idle')
            } else if (input.includes('9')) {
                addBotMessage("Navigating to 9th Floor Cafeteria.", currentMsgs)
                onNavigate(9)
                setStep('idle')
            } else {
                addBotMessage("Please type '4' or '9'.", currentMsgs)
            }
            return
        }

        // --- STEP: ASKING FLOOR FOR BATHROOM ---
        if (step === 'asking_floor_for_bathroom') {
            const match = input.match(/(\d+)/)
            if (match) {
                const floor = parseInt(match[0], 10)
                if (floor >= 1 && floor <= 10) {
                    addBotMessage(`Navigating to Nearest Restroom on Floor ${floor}.`, currentMsgs)
                    onNavigate(floor)
                    setStep('idle')
                } else {
                    addBotMessage("Please enter a valid floor number (1-10).", currentMsgs)
                }
            } else {
                addBotMessage("I didn't catch the floor number. Which floor are you on?", currentMsgs)
            }
            return
        }

        // --- STEP: IDLE (NEW REQUEST) ---

        // 1. Game Room
        if (input.includes('game') || input.includes('play') || input.includes('pool') || input.includes('tennis') || input.includes('carrom')) {
            addBotMessage("Navigating to Game Room on Floor 10.", currentMsgs)
            onNavigate(10)
            return
        }

        // 2. Conference
        if (input.includes('conference') || input.includes('meeting') || input.includes('hall')) {
            addBotMessage("Navigating to Conference Hall on Floor 8.", currentMsgs)
            onNavigate(8)
            return
        }

        // 3. Reception
        if (input.includes('reception') || input.includes('desk') || input.includes('entrance') || input.includes('ground')) {
            addBotMessage("Navigating to Reception on Floor 1.", currentMsgs)
            onNavigate(1)
            return
        }

        // 4. Cafeteria (Ambiguous)
        if (input.includes('cafeteria') || input.includes('food') || input.includes('lunch') || input.includes('eat')) {
            addBotMessage("We have cafeterias on Floor 4 and Floor 9. Which one would you like?", currentMsgs)
            setStep('asking_cafeteria')
            return
        }

        // 5. Appears to be asking generally about a floor number
        const floorMatch = input.match(/floor\s*(\d+)/) || input.match(/^(\d+)(st|nd|rd|th)?$/)
        if (floorMatch) {
            const floor = parseInt(floorMatch[1] || floorMatch[0], 10)
            if (floor >= 1 && floor <= 10) {
                addBotMessage(`Taking you to Floor ${floor}.`, currentMsgs)
                onNavigate(floor)
                return
            }
        }

        // 6. Bathroom (Needs Context)
        if (input.includes('bathroom') || input.includes('restroom') || input.includes('toilet') || input.includes('wash')) {
            addBotMessage("Which floor are you currently on?", currentMsgs)
            setStep('asking_floor_for_bathroom')
            return
        }

        // Default
        addBotMessage("I didn't understand that. Try 'Game Room', 'Cafeteria', or 'Bathroom'.", currentMsgs)
    }

    if (!isOpen) {
        return (
            <button className="smart-navigator-toggle" onClick={() => setIsOpen(true)}>
                <span style={{ fontSize: '1.5rem' }}>🤖</span>
                <span className="toggle-label">Navigate</span>
            </button>
        )
    }

    return (
        <div className="smart-navigator">
            <div className="navigator-header">
                <span>AI Assistant</span>
                <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
            </div>
            <div className="chat-window">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.sender}`}>
                        {msg.text}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="input-area">
                <input
                    type="text"
                    placeholder="Where to? (e.g. Cafeteria, Bathroom)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    autoFocus
                />
                <button onClick={handleSend}>➤</button>
            </div>
        </div>
    )
}
