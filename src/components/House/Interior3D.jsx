import React from 'react'
import { Text } from '@react-three/drei'

const WALL_HEIGHT = 2.5
const WALL_THICKNESS = 0.2
const FLOOR_WIDTH = 20
const FLOOR_DEPTH = 28

function Wall({ position, args, color = '#bdc3c7' }) {
    return (
        <mesh position={position}>
            <boxGeometry args={args} />
            <meshStandardMaterial color={color} />
        </mesh>
    )
}

function GlassDoor({ position, rotation = [0, 0, 0] }) {
    return (
        <mesh position={position} rotation={rotation}>
            <boxGeometry args={[1.5, 2.2, 0.1]} />
            <meshPhysicalMaterial
                color="#a5c9ca"
                transmission={0.9}
                opacity={0.3}
                transparent
                roughness={0.0}
                thickness={0.1}
            />
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.6, 2.3, 0.05]} />
                <meshStandardMaterial color="#7f8c8d" wireframe />
            </mesh>
        </mesh>
    )
}

function Furniture({ position, args, color, rotation = [0, 0, 0] }) {
    return (
        <mesh position={position} rotation={rotation}>
            <boxGeometry args={args} />
            <meshStandardMaterial color={color} />
        </mesh>
    )
}

function RoomLabel({ position, label }) {
    return (
        <Text
            position={[position[0], WALL_HEIGHT + 0.5, position[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.8}
            color="#333"
        >
            {label}
        </Text>
    )
}

function StandardOfficeLayout() {
    return (
        <group>
            {/* 1. Top Section - Services (Left) vs Open Reception (Right) */}
            <Wall position={[-1.5, WALL_HEIGHT / 2, -10]} args={[WALL_THICKNESS, WALL_HEIGHT, 8]} />
            <GlassDoor position={[-1.5, 1.1, -5]} rotation={[0, Math.PI / 2, 0]} />
            <Wall position={[-1.5, WALL_HEIGHT / 2, -4.5]} args={[WALL_THICKNESS, WALL_HEIGHT, 1]} />

            {/* Horizontal Divider at z=-4 */}
            <Wall position={[-5.75, WALL_HEIGHT / 2, -4]} args={[8.5, WALL_HEIGHT, WALL_THICKNESS]} />

            {/* Pantry/Toilet Divider */}
            <Wall position={[-5.75, WALL_HEIGHT / 2, -9]} args={[8.5, WALL_HEIGHT, WALL_THICKNESS]} />
            <RoomLabel position={[-6, 0, -11.5]} label="Toilet" />
            <RoomLabel position={[-6, 0, -6.5]} label="Pantry" />

            {/* Reception Area (Open) */}
            <RoomLabel position={[4, 0, -9]} label="Reception Area" />
            <Furniture position={[5, 0.5, -6]} args={[4, 1, 1]} color="#f39c12" />
            <Furniture position={[8, 0.4, -12]} args={[1.5, 0.8, 3]} color="#95a5a6" />

            {/* 2. Middle Section - Conf (Left) vs Workstations (Right) */}
            <Wall position={[-1.5, WALL_HEIGHT / 2, -2]} args={[WALL_THICKNESS, WALL_HEIGHT, 4]} />
            <GlassDoor position={[-1.5, 1.1, 1]} rotation={[0, Math.PI / 2, 0]} />
            <Wall position={[-1.5, WALL_HEIGHT / 2, 4]} args={[WALL_THICKNESS, WALL_HEIGHT, 4]} />

            {/* Horizontal Divider at z=6 */}
            <Wall position={[-5.75, WALL_HEIGHT / 2, 6]} args={[8.5, WALL_HEIGHT, WALL_THICKNESS]} />

            <RoomLabel position={[-5.5, 0, 1]} label="Conference" />
            <Furniture position={[-6, 0.75, 1]} args={[3, 0.1, 6]} color="#8e44ad" />

            <RoomLabel position={[5, 0, 1]} label="Workstations" />
            <Furniture position={[5, 0.75, -1]} args={[6, 0.1, 2]} color="#27ae60" />
            <Furniture position={[5, 0.75, 3]} args={[6, 0.1, 2]} color="#27ae60" />

            {/* 3. Bottom Section - MD Cabin */}
            <Wall position={[5.75, WALL_HEIGHT / 2, 6]} args={[8.5, WALL_HEIGHT, WALL_THICKNESS]} />

            {/* MD Door & Entrance */}
            <GlassDoor position={[0, 1.1, 6]} rotation={[0, 0, 0]} />
            <Wall position={[-1.25, WALL_HEIGHT / 2, 6]} args={[0.5, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[1.25, WALL_HEIGHT / 2, 6]} args={[0.5, WALL_HEIGHT, WALL_THICKNESS]} />

            {/* Internal Divider */}
            <Wall position={[2, WALL_HEIGHT / 2, 10]} args={[WALL_THICKNESS, WALL_HEIGHT, 4]} />

            <RoomLabel position={[-4, 0, 10]} label="MD Work" />
            <Furniture position={[-5, 0.75, 10]} args={[2.5, 0.1, 5]} color="#c0392b" />

            <RoomLabel position={[6, 0, 10]} label="MD Leisure" />
            <Furniture position={[6, 0.4, 9]} args={[4, 0.8, 1.5]} color="#e67e22" />
            <Furniture position={[6, 0.4, 12]} args={[2, 0.5, 1]} color="#d35400" />
        </group>
    )
}

function ConferenceFloorLayout() {
    // Generate rows of chairs
    const rows = 6
    const cols = 8
    const chairs = []

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            chairs.push(
                <Furniture
                    key={`chair-${r}-${c}`}
                    position={[-7 + c * 2, 0.4, -2 + r * 2]} // Grid mainly in the center/back
                    args={[1, 0.8, 1]}
                    color="#34495e"
                />
            )
        }
    }

    return (
        <group>
            <RoomLabel position={[0, 0, 0]} label="Conference Hall / Auditorium" />

            {/* Stage Area (Top / Back) */}
            <mesh position={[0, 0.5, -10]}>
                <boxGeometry args={[16, 1, 6]} />
                <meshStandardMaterial color="#8e44ad" /> {/* Purple stage */}
            </mesh>

            {/* Podium */}
            <Furniture position={[0, 1.5, -8]} args={[2, 1.2, 1]} color="#f1c40f" />

            {/* Big TV on the Wall behind Stage */}
            <mesh position={[0, 2, -13.8]}>
                <planeGeometry args={[10, 6]} />
                <meshStandardMaterial color="black" />
            </mesh>

            {/* Audience Area */}
            {chairs}

            {/* Back Amenities (Toilet/Pantry minimal) */}
            {/* Just simple separators at huge back distance? Or keep open hall. */}
            {/* Let's put a small Refreshment area at the back (z=10) */}
            <Furniture position={[6, 0.5, 12]} args={[6, 0.9, 1]} color="#e67e22" />
            <RoomLabel position={[6, 0, 12]} label="Refreshments" />

        </group>
    )
}

function CafeteriaFloorLayout() {
    // Generate Dining Tables
    const rows = 5
    const cols = 6
    const diningSets = []

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            // Skip corners where amenities are
            const x = -6 + c * 2.5
            const z = -6 + r * 3

            // Skip Top Left (Food) and Top Right (Restroom) and Bottom Right (Wash)
            // Simple bounding box checks
            if (z < -8 && x < -4) continue; // Top Left
            if (z < -8 && x > 4) continue;  // Top Right
            if (z > 8 && x > 4) continue;   // Bottom Right

            diningSets.push(
                <group key={`table-${r}-${c}`} position={[x, 0, z]}>
                    {/* Round Table */}
                    <Furniture position={[0, 0.4, 0]} args={[1.5, 0.8, 1.5]} color="#ecf0f1" />
                    {/* Chairs */}
                    <Furniture position={[0.8, 0.4, 0]} args={[0.5, 0.5, 0.5]} color="#e74c3c" />
                    <Furniture position={[-0.8, 0.4, 0]} args={[0.5, 0.5, 0.5]} color="#e74c3c" />
                    <Furniture position={[0, 0.4, 0.8]} args={[0.5, 0.5, 0.5]} color="#e74c3c" />
                    <Furniture position={[0, 0.4, -0.8]} args={[0.5, 0.5, 0.5]} color="#e74c3c" />
                </group>
            )
        }
    }

    return (
        <group>
            <RoomLabel position={[0, 0, 0]} label="Cafeteria" />

            {/* 1. Food Corner (Top Left) */}
            <RoomLabel position={[-7, 0, -12]} label="Food Service" />
            {/* L-Shaped Counter */}
            <Furniture position={[-7.5, 0.6, -13]} args={[5, 1.2, 1]} color="#e67e22" />
            <Furniture position={[-9.5, 0.6, -11]} args={[1, 1.2, 5]} color="#e67e22" />
            {/* Sneeze Guard / Top */}
            <mesh position={[-7.5, 1.5, -13]}>
                <boxGeometry args={[5, 0.1, 1]} />
                <meshStandardMaterial color="#f1c40f" transparent opacity={0.5} />
            </mesh>

            {/* 2. Restrooms (Top Right) - Enclosed */}
            <Wall position={[5.5, WALL_HEIGHT / 2, -10]} args={[1, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[9.5, WALL_HEIGHT / 2, -10]} args={[1, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[5, WALL_HEIGHT / 2, -12]} args={[WALL_THICKNESS, WALL_HEIGHT, 4]} />
            <GlassDoor position={[7.5, 1.1, -10]} rotation={[0, 0, 0]} />
            <RoomLabel position={[7.5, 0, -12]} label="Restroom" />

            {/* 3. Cleanup Corner (Bottom Right) */}
            <RoomLabel position={[7.5, 0, 12]} label="Wash Area" />
            {/* Plate Collection Bin */}
            <Furniture position={[8, 0.5, 10]} args={[2, 1, 2]} color="#7f8c8d" />
            <RoomLabel position={[8, 0, 10]} label="Plate Return" />
            {/* Sinks */}
            <Furniture position={[5, 0.6, 13]} args={[4, 1.2, 1]} color="#3498db" />

            {/* 4. Dining Area */}
            {diningSets}
        </group>
    )
}

function GameRoomLayout() {
    return (
        <group>
            {/* 1. Billiards Area (Center Left) */}
            {/* Table Surface */}
            <Furniture position={[-5, 0.85, 0]} args={[4, 0.2, 7]} color="#27ae60" /> {/* Green Felt */}
            {/* Frame/Legs */}
            <Furniture position={[-5, 0.8, 0]} args={[4.2, 0.2, 7.2]} color="#8e44ad" /> {/* Wood Frame */}
            <Furniture position={[-6.8, 0.4, -3.3]} args={[0.3, 0.8, 0.3]} color="#5D4037" />
            <Furniture position={[-3.2, 0.4, -3.3]} args={[0.3, 0.8, 0.3]} color="#5D4037" />
            <Furniture position={[-6.8, 0.4, 3.3]} args={[0.3, 0.8, 0.3]} color="#5D4037" />
            <Furniture position={[-3.2, 0.4, 3.3]} args={[0.3, 0.8, 0.3]} color="#5D4037" />

            {/* 2. Table Tennis Area (Center Right) */}
            {/* Table Top */}
            <Furniture position={[5, 0.76, 0]} args={[5, 0.1, 9]} color="#2980b9" /> {/* Blue Top */}
            {/* Net */}
            <mesh position={[5, 0.9, 0]}>
                <boxGeometry args={[5, 0.2, 0.05]} />
                <meshStandardMaterial color="#ecf0f1" transparent opacity={0.8} />
            </mesh>
            {/* Legs */}
            <Furniture position={[5, 0.38, 3]} args={[4, 0.76, 0.1]} color="#2c3e50" />
            <Furniture position={[5, 0.38, -3]} args={[4, 0.76, 0.1]} color="#2c3e50" />

            {/* 3. Carrom Area (Back Wall) */}
            {/* Board 1 */}
            <Furniture position={[-4, 0.7, 12]} args={[2, 0.1, 2]} color="#f5deb3" /> {/* Beige Board */}
            <Furniture position={[-4, 0, 12]} args={[1, 0.7, 1]} color="#7f8c8d" /> {/* Stand */}
            {/* Board 2 */}
            <Furniture position={[0, 0.7, 12]} args={[2, 0.1, 2]} color="#f5deb3" />
            <Furniture position={[0, 0, 12]} args={[1, 0.7, 1]} color="#7f8c8d" />
            {/* Board 3 */}
            <Furniture position={[4, 0.7, 12]} args={[2, 0.1, 2]} color="#f5deb3" />
            <Furniture position={[4, 0, 12]} args={[1, 0.7, 1]} color="#7f8c8d" />

            {/* Lounge Seating (Top) */}
            <Furniture position={[-8, 0.4, -10]} args={[3, 0.6, 3]} color="#e74c3c" /> {/* Bean Bag */}
            <Furniture position={[8, 0.4, -10]} args={[3, 0.6, 3]} color="#9b59b6" /> {/* Bean Bag */}
        </group>
    )
}

function GroundFloorLayout() {
    return (
        <group>
            <RoomLabel position={[0, 0, 0]} label="Reception Hall" />

            {/* 1. Reception Desk (Center Back/Mid) */}
            <RoomLabel position={[0, 0, -5]} label="Reception" />

            {/* Main Desk */}
            <Furniture position={[0, 0.6, -7]} args={[6, 1.2, 1]} color="#2c3e50" />
            <Furniture position={[0, 0.6, -6]} args={[2, 1.2, 1]} color="#2c3e50" />
            {/* Logo/Sign on Desk */}
            <mesh position={[0, 0.8, -6.4]}>
                <boxGeometry args={[1, 0.5, 0.1]} />
                <meshStandardMaterial color="#f1c40f" />
            </mesh>

            {/* 2. Client Waiting Area (Center) */}
            <RoomLabel position={[-5, 0, 0]} label="Waiting Lounge" />
            {/* Sofa 1 */}
            <Furniture position={[-6, 0.4, 0]} args={[3, 0.8, 1.5]} color="#95a5a6" rotation={[0, Math.PI / 2, 0]} />
            {/* Sofa 2 */}
            <Furniture position={[-6, 0.4, 4]} args={[3, 0.8, 1.5]} color="#95a5a6" rotation={[0, Math.PI / 2, 0]} />
            {/* Coffee Table */}
            <Furniture position={[-4, 0.3, 2]} args={[2, 0.4, 2]} color="#34495e" />

            {/* 3. Restroom (Top Right Corner) */}
            <Wall position={[5.5, WALL_HEIGHT / 2, -10]} args={[1, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[9.5, WALL_HEIGHT / 2, -10]} args={[1, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[5, WALL_HEIGHT / 2, -12]} args={[WALL_THICKNESS, WALL_HEIGHT, 4]} />
            <GlassDoor position={[7.5, 1.1, -10]} rotation={[0, 0, 0]} />
            <RoomLabel position={[7.5, 0, -12]} label="Restroom" />

            {/* 4. Advertisement (Large Wall Poster) */}
            <mesh position={[7, 1.5, 5]} rotation={[0, -Math.PI / 2, 0]}>
                <planeGeometry args={[6, 3]} />
                <meshStandardMaterial color="#e74c3c" /> {/* Red Ad Background */}
            </mesh>
            <Text
                position={[6.9, 1.5, 5]}
                rotation={[0, -Math.PI / 2, 0]}
                fontSize={0.8}
                color="white"
            >
                ADVERTISEMENT
            </Text>
            {/* Frame */}
            <mesh position={[7.05, 1.5, 5]} rotation={[0, -Math.PI / 2, 0]}>
                <boxGeometry args={[6.2, 3.2, 0.05]} />
                <meshStandardMaterial color="#222" />
            </mesh>

        </group>
    )
}

export default function Interior3D({ floorNumber }) {
    return (
        <group>
            {/* Floor - Common */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                <planeGeometry args={[FLOOR_WIDTH, FLOOR_DEPTH]} />
                <meshStandardMaterial color="#ecf0f1" />
            </mesh>

            {/* --- Outer Walls - Common --- */}
            <Wall position={[0, WALL_HEIGHT / 2, -14]} args={[FLOOR_WIDTH, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[0, WALL_HEIGHT / 2, 14]} args={[FLOOR_WIDTH, WALL_HEIGHT, WALL_THICKNESS]} />
            <Wall position={[-10, WALL_HEIGHT / 2, 0]} args={[WALL_THICKNESS, WALL_HEIGHT, FLOOR_DEPTH]} />
            <Wall position={[10, WALL_HEIGHT / 2, 0]} args={[WALL_THICKNESS, WALL_HEIGHT, FLOOR_DEPTH]} />

            {/* Conditional Layout */}
            {(floorNumber === 10) ? (
                <GameRoomLayout />
            ) : (floorNumber === 8) ? (
                <ConferenceFloorLayout />
            ) : (floorNumber === 4 || floorNumber === 9) ? (
                <CafeteriaFloorLayout />
            ) : (floorNumber === 1) ? (
                <GroundFloorLayout />
            ) : (
                <StandardOfficeLayout />
            )}

        </group>
    )
}
