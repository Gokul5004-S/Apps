import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Grid, Text } from '@react-three/drei'

// Constants
const HOUSE_WIDTH = 20
const HOUSE_DEPTH = 10
const FLOOR_HEIGHT = 3
const NUM_FLOORS = 10

function Floor({ position, hasDoor, floorIndex, hovered, onSelect }) {
    const [floorHovered, setFloorHovered] = useState(false)

    const handlePointerOver = (e) => {
        e.stopPropagation()
        setFloorHovered(true)
    }

    const handlePointerOut = (e) => {
        e.stopPropagation()
        setFloorHovered(false)
    }

    const handleClick = (e) => {
        e.stopPropagation()
        onSelect(floorIndex)
    }

    return (
        <group
            position={position}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
        >
            {/* Floor Body */}
            <mesh position={[0, FLOOR_HEIGHT / 2, 0]}>
                <boxGeometry args={[HOUSE_WIDTH, FLOOR_HEIGHT, HOUSE_DEPTH]} />
                <meshStandardMaterial
                    color={floorHovered ? "#f39c12" : ((floorIndex % 2 === 0) ? "#ecf0f1" : "#bdc3c7")}
                />
            </mesh>

            {/* Floor Number Text */}
            <Text
                position={[-HOUSE_WIDTH / 2 + 2, FLOOR_HEIGHT / 2, HOUSE_DEPTH / 2 + 0.1]}
                fontSize={1.5}
                color="#2c3e50"
                anchorX="center"
                anchorY="middle"
            >
                {floorIndex + 1}
            </Text>

            {/* Door (Only if hasDoor is true) */}
            {hasDoor && (
                <mesh position={[0, FLOOR_HEIGHT / 2 - 0.5, HOUSE_DEPTH / 2 + 0.05]}>
                    <planeGeometry args={[2, 2]} />
                    <meshStandardMaterial color="#34495e" />
                </mesh>
            )}

            {/* Windows (On every floor) */}
            <mesh position={[-5, FLOOR_HEIGHT / 2, HOUSE_DEPTH / 2 + 0.05]}>
                <planeGeometry args={[3, 1.5]} />
                <meshStandardMaterial color="#3498db" />
            </mesh>

            <mesh position={[5, FLOOR_HEIGHT / 2, HOUSE_DEPTH / 2 + 0.05]}>
                <planeGeometry args={[3, 1.5]} />
                <meshStandardMaterial color="#3498db" />
            </mesh>
        </group>
    )
}

function House({ onSelectFloor }) {
    const groupRef = useRef()

    // Create an array of floor indices [0, 1, ... 9]
    const floors = Array.from({ length: NUM_FLOORS }, (_, i) => i)

    return (
        <group ref={groupRef}>
            {/* Stack Floors */}
            {floors.map((i) => (
                <Floor
                    key={i}
                    floorIndex={i}
                    position={[0, i * FLOOR_HEIGHT, 0]}
                    hasDoor={i === 0}
                    onSelect={onSelectFloor}
                />
            ))}

            {/* Roof (On top of the last floor) */}
            <mesh position={[0, NUM_FLOORS * FLOOR_HEIGHT + 0.1, 0]}>
                <boxGeometry args={[HOUSE_WIDTH + 1, 0.2, HOUSE_DEPTH + 1]} />
                <meshStandardMaterial color="#2c3e50" />
            </mesh>
        </group>
    )
}

export default function House3D({ onSelect }) {
    // Center the tall building vertically roughly
    const buildingCenterY = (NUM_FLOORS * FLOOR_HEIGHT) / 2

    return (
        <div style={{ width: '100%', height: '400px', cursor: 'grab' }}>
            <Canvas camera={{ position: [40, buildingCenterY, 40], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[20, 50, 20]} intensity={1} castShadow />

                <House onSelectFloor={onSelect} />

                <OrbitControls
                    enableZoom={true}
                    autoRotate={false}
                    maxPolarAngle={Math.PI / 1.6}
                    target={[0, buildingCenterY, 0]} // Orbit around the center of the building
                />
                <Grid infiniteGrid fadeDistance={60} fadeStrength={5} position={[0, -0.1, 0]} />
                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
