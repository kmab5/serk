"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sphere, Box, Cylinder, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// Timeline node component
function TimelineNode({
    position,
    color,
    scale = 1,
}: {
    position: [number, number, number];
    color: string;
    scale?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
            meshRef.current.rotation.x =
                Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
            <group position={position}>
                <RoundedBox
                    ref={meshRef}
                    args={[2 * scale, 2 * scale, 2 * scale]}
                    radius={0.3}>
                    <meshStandardMaterial
                        color={color}
                        metalness={0.6}
                        roughness={0.3}
                    />
                </RoundedBox>
                {/* Glow effect */}
                <Sphere args={[1.5 * scale, 16, 16]}>
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={0.1}
                    />
                </Sphere>
            </group>
        </Float>
    );
}

// Connection beam between nodes
function ConnectionBeam({
    start,
    end,
    color,
}: {
    start: [number, number, number];
    end: [number, number, number];
    color: string;
}) {
    const direction = new THREE.Vector3(
        end[0] - start[0],
        end[1] - start[1],
        end[2] - start[2],
    );
    const length = direction.length();
    const midPoint: [number, number, number] = [
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2,
        (start[2] + end[2]) / 2,
    ];

    return (
        <group position={midPoint}>
            <Cylinder
                args={[0.05, 0.05, length, 8]}
                rotation={[
                    0,
                    0,
                    Math.atan2(direction.y, direction.x) + Math.PI / 2,
                ]}>
                <meshStandardMaterial
                    color={color}
                    transparent
                    opacity={0.4}
                    emissive={color}
                    emissiveIntensity={0.3}
                />
            </Cylinder>
        </group>
    );
}

// Floating stat card
function StatCard({
    position,
    rotation = [0, 0, 0],
}: {
    position: [number, number, number];
    rotation?: [number, number, number];
}) {
    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
            <group position={position} rotation={rotation}>
                <RoundedBox args={[4, 2.5, 0.2]} radius={0.2}>
                    <meshStandardMaterial
                        color="#2a3032"
                        metalness={0.3}
                        roughness={0.7}
                        transparent
                        opacity={0.9}
                    />
                </RoundedBox>
                {/* Accent line */}
                <Box args={[3.5, 0.1, 0.05]} position={[0, -0.8, 0.15]}>
                    <meshStandardMaterial
                        color="#e9bd20"
                        emissive="#e9bd20"
                        emissiveIntensity={0.5}
                    />
                </Box>
            </group>
        </Float>
    );
}

// Central infographic structure
function InfographicCore() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Central hexagon platform */}
            <Cylinder
                args={[5, 5, 0.5, 6]}
                position={[0, 0, 0]}
                rotation={[0, 0, 0]}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.7}
                    roughness={0.3}
                    transparent
                    opacity={0.8}
                />
            </Cylinder>

            {/* Inner ring */}
            <Cylinder args={[3, 3, 0.8, 32]} position={[0, 0.2, 0]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    metalness={0.8}
                    roughness={0.2}
                />
            </Cylinder>

            {/* Core sphere */}
            <Sphere args={[1.5, 32, 32]} position={[0, 1.5, 0]}>
                <meshStandardMaterial
                    color="#fef8f9"
                    emissive="#fef8f9"
                    emissiveIntensity={0.3}
                    metalness={0.5}
                    roughness={0.5}
                />
            </Sphere>

            {/* Orbiting elements */}
            {[0, 1, 2, 3].map((i) => {
                const angle = (i / 4) * Math.PI * 2;
                const x = Math.cos(angle) * 8;
                const z = Math.sin(angle) * 8;
                const colors = ["#e9bd20", "#19a399", "#e9bd20", "#19a399"];

                return (
                    <Float
                        key={i}
                        speed={1 + i * 0.3}
                        rotationIntensity={0.5}
                        floatIntensity={0.8}>
                        <Sphere position={[x, 2, z]} args={[0.8, 16, 16]}>
                            <meshStandardMaterial
                                color={colors[i]}
                                metalness={0.7}
                                roughness={0.3}
                            />
                        </Sphere>
                        {/* Connection line to center */}
                        <Cylinder
                            args={[0.03, 0.03, 8, 8]}
                            position={[x / 2, 1.5, z / 2]}
                            rotation={[0, -angle, Math.PI / 2]}>
                            <meshStandardMaterial
                                color={colors[i]}
                                transparent
                                opacity={0.3}
                            />
                        </Cylinder>
                    </Float>
                );
            })}
        </group>
    );
}

export default function AboutScene() {
    return (
        <group>
            {/* Central infographic */}
            <InfographicCore />

            {/* Timeline nodes representing company history */}
            <TimelineNode position={[-12, 5, 5]} color="#e9bd20" scale={0.8} />
            <TimelineNode position={[-8, -4, 8]} color="#19a399" scale={0.6} />
            <TimelineNode position={[10, 3, 3]} color="#e9bd20" scale={0.7} />
            <TimelineNode position={[14, -2, 6]} color="#19a399" scale={0.5} />

            {/* Floating stat cards */}
            <StatCard position={[-15, 0, -5]} rotation={[0, 0.3, 0]} />
            <StatCard position={[15, 2, -3]} rotation={[0, -0.4, 0]} />
            <StatCard position={[0, -8, 5]} rotation={[0.2, 0, 0]} />

            {/* Scene lighting */}
            <pointLight
                position={[0, 10, 0]}
                intensity={2}
                color="#fef8f9"
                distance={30}
            />
            <pointLight
                position={[-10, 0, 10]}
                intensity={1}
                color="#19a399"
                distance={25}
            />
            <pointLight
                position={[10, 0, 10]}
                intensity={1}
                color="#e9bd20"
                distance={25}
            />
        </group>
    );
}
