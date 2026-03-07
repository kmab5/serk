"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
    Float,
    RoundedBox,
    Sphere,
    Torus,
    Cylinder,
    Icosahedron,
} from "@react-three/drei";
import * as THREE from "three";

// Service card as a 3D floating panel
function ServiceCard({
    position,
    rotation = [0, 0, 0],
    color,
    icon: Icon,
}: {
    position: [number, number, number];
    rotation?: [number, number, number];
    color: string;
    icon: React.FC<{ position: [number, number, number] }>;
}) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            const hoverOffset =
                Math.sin(state.clock.getElapsedTime() * 2 + position[0]) * 0.1;
            groupRef.current.position.y = position[1] + hoverOffset;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
            <group ref={groupRef} position={position} rotation={rotation}>
                {/* Card background */}
                <RoundedBox args={[6, 8, 0.3]} radius={0.3}>
                    <meshStandardMaterial
                        color="#2a3032"
                        metalness={0.2}
                        roughness={0.8}
                        transparent
                        opacity={0.95}
                    />
                </RoundedBox>

                {/* Accent top border */}
                <RoundedBox
                    args={[5.5, 0.15, 0.1]}
                    position={[0, 3.5, 0.2]}
                    radius={0.05}>
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={0.5}
                    />
                </RoundedBox>

                {/* Icon placeholder area */}
                <group position={[0, 1.5, 0.3]}>
                    <Icon position={[0, 0, 0]} />
                </group>

                {/* Decorative lines */}
                {[0, 1, 2].map((i) => (
                    <RoundedBox
                        key={i}
                        args={[4, 0.1, 0.05]}
                        position={[0, -1.5 - i * 0.8, 0.2]}
                        radius={0.02}>
                        <meshStandardMaterial
                            color="#fef8f9"
                            transparent
                            opacity={0.3}
                        />
                    </RoundedBox>
                ))}

                {/* Card glow */}
                <Sphere args={[5, 16, 16]} position={[0, 0, -1]}>
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={0.05}
                    />
                </Sphere>
            </group>
        </Float>
    );
}

// Icon components for each service
function ImportIcon({ position }: { position: [number, number, number] }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <Icosahedron args={[1.2, 1]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    metalness={0.8}
                    roughness={0.2}
                />
            </Icosahedron>
            {/* Arrow pointing down */}
            <Cylinder
                args={[0, 0.5, 1, 4]}
                position={[0, -1.8, 0]}
                rotation={[0, 0, Math.PI]}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.6}
                    roughness={0.3}
                />
            </Cylinder>
        </group>
    );
}

function ExportIcon({ position }: { position: [number, number, number] }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = -state.clock.getElapsedTime() * 0.5;
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <Sphere args={[1, 32, 32]}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.7}
                    roughness={0.3}
                    wireframe
                />
            </Sphere>
            {/* Arrow pointing up */}
            <Cylinder args={[0, 0.5, 1, 4]} position={[0, 1.8, 0]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    metalness={0.6}
                    roughness={0.3}
                />
            </Cylinder>
        </group>
    );
}

function DistributionIcon({
    position,
}: {
    position: [number, number, number];
}) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.z = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <group ref={groupRef} position={position}>
            {/* Network of connected nodes */}
            <Sphere args={[0.5, 16, 16]} position={[0, 0, 0]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    emissive="#e9bd20"
                    emissiveIntensity={0.3}
                />
            </Sphere>
            {[0, 1, 2, 3, 4, 5].map((i) => {
                const angle = (i / 6) * Math.PI * 2;
                const x = Math.cos(angle) * 1.5;
                const y = Math.sin(angle) * 1.5;
                return (
                    <group key={i}>
                        <Sphere args={[0.25, 8, 8]} position={[x, y, 0]}>
                            <meshStandardMaterial color="#19a399" />
                        </Sphere>
                        <Cylinder
                            args={[0.03, 0.03, 1.5, 4]}
                            position={[x / 2, y / 2, 0]}
                            rotation={[0, 0, angle + Math.PI / 2]}>
                            <meshStandardMaterial
                                color="#fef8f9"
                                transparent
                                opacity={0.5}
                            />
                        </Cylinder>
                    </group>
                );
            })}
        </group>
    );
}

function ConsultingIcon({ position }: { position: [number, number, number] }) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y =
                Math.sin(state.clock.getElapsedTime() * 0.5) * 0.3;
        }
    });

    return (
        <group ref={groupRef} position={position}>
            {/* Stacked elements representing guidance/layers */}
            <RoundedBox args={[2, 0.3, 2]} position={[0, -0.8, 0]} radius={0.1}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.6}
                    roughness={0.4}
                />
            </RoundedBox>
            <RoundedBox
                args={[1.6, 0.3, 1.6]}
                position={[0, -0.3, 0]}
                radius={0.1}>
                <meshStandardMaterial
                    color="#e9bd20"
                    metalness={0.6}
                    roughness={0.4}
                />
            </RoundedBox>
            <RoundedBox
                args={[1.2, 0.3, 1.2]}
                position={[0, 0.2, 0]}
                radius={0.1}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.6}
                    roughness={0.4}
                />
            </RoundedBox>
            {/* Top beacon */}
            <Sphere args={[0.4, 16, 16]} position={[0, 0.9, 0]}>
                <meshStandardMaterial
                    color="#fef8f9"
                    emissive="#fef8f9"
                    emissiveIntensity={0.5}
                />
            </Sphere>
        </group>
    );
}

// Central decorative element
function CentralOrb() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
            groupRef.current.rotation.x =
                Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Torus args={[4, 0.1, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    metalness={0.9}
                    roughness={0.1}
                />
            </Torus>
            <Torus args={[4, 0.1, 16, 64]} rotation={[Math.PI / 3, 0.5, 0]}>
                <meshStandardMaterial
                    color="#19a399"
                    metalness={0.9}
                    roughness={0.1}
                />
            </Torus>
            <Torus args={[4, 0.1, 16, 64]} rotation={[Math.PI / 4, -0.3, 0.5]}>
                <meshStandardMaterial
                    color="#fef8f9"
                    metalness={0.9}
                    roughness={0.1}
                    transparent
                    opacity={0.5}
                />
            </Torus>
        </group>
    );
}

export default function ServicesScene() {
    const services = [
        {
            position: [-12, 3, 5] as [number, number, number],
            rotation: [0, 0.3, 0] as [number, number, number],
            color: "#e9bd20",
            icon: ImportIcon,
        },
        {
            position: [12, 3, 5] as [number, number, number],
            rotation: [0, -0.3, 0] as [number, number, number],
            color: "#19a399",
            icon: ExportIcon,
        },
        {
            position: [-12, -5, 8] as [number, number, number],
            rotation: [0, 0.2, 0] as [number, number, number],
            color: "#19a399",
            icon: DistributionIcon,
        },
        {
            position: [12, -5, 8] as [number, number, number],
            rotation: [0, -0.2, 0] as [number, number, number],
            color: "#e9bd20",
            icon: ConsultingIcon,
        },
    ];

    return (
        <group>
            {/* Central decorative element */}
            <CentralOrb />

            {/* Service cards */}
            {services.map((service, i) => (
                <ServiceCard key={i} {...service} />
            ))}

            {/* Scene lighting */}
            <pointLight
                position={[0, 0, 15]}
                intensity={2}
                color="#fef8f9"
                distance={40}
            />
            <pointLight
                position={[-15, 0, 10]}
                intensity={1.5}
                color="#e9bd20"
                distance={30}
            />
            <pointLight
                position={[15, 0, 10]}
                intensity={1.5}
                color="#19a399"
                distance={30}
            />
        </group>
    );
}
