"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
    Float,
    RoundedBox,
    Sphere,
    Torus,
    Text,
    Cylinder,
} from "@react-three/drei";
import * as THREE from "three";

// Floating contact form representation
function ContactForm() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y =
                Math.sin(state.clock.getElapsedTime() * 0.3) * 0.05;
        }
    });

    return (
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
            <group ref={groupRef}>
                {/* Main form panel */}
                <RoundedBox args={[12, 14, 0.5]} radius={0.5}>
                    <meshStandardMaterial
                        color="#2a3032"
                        metalness={0.1}
                        roughness={0.9}
                        transparent
                        opacity={0.95}
                    />
                </RoundedBox>

                {/* Header accent */}
                <RoundedBox
                    args={[11, 0.2, 0.1]}
                    position={[0, 6, 0.3]}
                    radius={0.05}>
                    <meshStandardMaterial
                        color="#e9bd20"
                        emissive="#e9bd20"
                        emissiveIntensity={0.5}
                    />
                </RoundedBox>

                {/* Form field representations */}
                {[0, 1, 2].map((i) => (
                    <group key={i} position={[0, 3 - i * 2.5, 0.3]}>
                        {/* Field background */}
                        <RoundedBox args={[10, 1.5, 0.1]} radius={0.2}>
                            <meshStandardMaterial
                                color="#3a4042"
                                metalness={0.1}
                                roughness={0.9}
                            />
                        </RoundedBox>
                        {/* Field accent */}
                        <RoundedBox
                            args={[0.15, 1.2, 0.05]}
                            position={[-4.7, 0, 0.05]}
                            radius={0.02}>
                            <meshStandardMaterial color="#19a399" />
                        </RoundedBox>
                    </group>
                ))}

                {/* Message field (taller) */}
                <group position={[0, -3.5, 0.3]}>
                    <RoundedBox args={[10, 3, 0.1]} radius={0.2}>
                        <meshStandardMaterial
                            color="#3a4042"
                            metalness={0.1}
                            roughness={0.9}
                        />
                    </RoundedBox>
                    <RoundedBox
                        args={[0.15, 2.7, 0.05]}
                        position={[-4.7, 0, 0.05]}
                        radius={0.02}>
                        <meshStandardMaterial color="#19a399" />
                    </RoundedBox>
                </group>

                {/* Submit button */}
                <group position={[0, -6, 0.3]}>
                    <RoundedBox args={[6, 1.5, 0.2]} radius={0.3}>
                        <meshStandardMaterial
                            color="#e9bd20"
                            metalness={0.5}
                            roughness={0.5}
                        />
                    </RoundedBox>
                </group>

                {/* Glow effect */}
                <Sphere args={[10, 16, 16]} position={[0, 0, -3]}>
                    <meshBasicMaterial
                        color="#19a399"
                        transparent
                        opacity={0.03}
                    />
                </Sphere>
            </group>
        </Float>
    );
}

// Contact info cards floating around
function InfoCard({
    position,
    color,
}: {
    position: [number, number, number];
    color: string;
}) {
    return (
        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
            <group position={position}>
                <RoundedBox args={[4, 2, 0.2]} radius={0.2}>
                    <meshStandardMaterial
                        color="#2a3032"
                        metalness={0.2}
                        roughness={0.8}
                        transparent
                        opacity={0.9}
                    />
                </RoundedBox>
                {/* Icon placeholder */}
                <Sphere args={[0.4, 16, 16]} position={[-1.3, 0, 0.15]}>
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={0.3}
                    />
                </Sphere>
                {/* Text lines */}
                <RoundedBox
                    args={[1.8, 0.15, 0.05]}
                    position={[0.5, 0.2, 0.15]}
                    radius={0.02}>
                    <meshStandardMaterial
                        color="#fef8f9"
                        transparent
                        opacity={0.6}
                    />
                </RoundedBox>
                <RoundedBox
                    args={[1.4, 0.1, 0.05]}
                    position={[0.3, -0.2, 0.15]}
                    radius={0.02}>
                    <meshStandardMaterial
                        color="#fef8f9"
                        transparent
                        opacity={0.4}
                    />
                </RoundedBox>
            </group>
        </Float>
    );
}

// Decorative background elements
function BackgroundElements() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.z = state.clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <group ref={groupRef} position={[0, 0, -15]}>
            {/* Large decorative rings */}
            <Torus args={[20, 0.2, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial
                    color="#e9bd20"
                    transparent
                    opacity={0.2}
                />
            </Torus>
            <Torus args={[25, 0.15, 16, 64]} rotation={[Math.PI / 2.5, 0.3, 0]}>
                <meshStandardMaterial
                    color="#19a399"
                    transparent
                    opacity={0.15}
                />
            </Torus>
            <Torus args={[30, 0.1, 16, 64]} rotation={[Math.PI / 3, -0.2, 0.5]}>
                <meshStandardMaterial
                    color="#fef8f9"
                    transparent
                    opacity={0.1}
                />
            </Torus>

            {/* Corner spheres */}
            {[
                [-25, 15, 0],
                [25, 15, 0],
                [-25, -15, 0],
                [25, -15, 0],
            ].map((pos, i) => (
                <Float
                    key={i}
                    speed={1 + i * 0.2}
                    rotationIntensity={0.2}
                    floatIntensity={0.3}>
                    <Sphere
                        args={[2, 16, 16]}
                        position={pos as [number, number, number]}>
                        <meshStandardMaterial
                            color={i % 2 === 0 ? "#e9bd20" : "#19a399"}
                            transparent
                            opacity={0.3}
                            metalness={0.5}
                            roughness={0.5}
                        />
                    </Sphere>
                </Float>
            ))}
        </group>
    );
}

// Connection particles
function ConnectionParticles() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const count = 50;

    const particles = Array.from({ length: count }, () => ({
        position: [
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20,
        ],
        speed: Math.random() * 0.5 + 0.3,
    }));

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();

        particles.forEach((particle, i) => {
            const matrix = new THREE.Matrix4();
            const x =
                particle.position[0] + Math.sin(time * particle.speed + i) * 3;
            const y =
                particle.position[1] +
                Math.cos(time * particle.speed * 0.7 + i) * 2;
            const z = particle.position[2];
            matrix.setPosition(x, y, z);
            matrix.scale(new THREE.Vector3(0.15, 0.15, 0.15));
            meshRef.current!.setMatrixAt(i, matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#fef8f9" transparent opacity={0.4} />
        </instancedMesh>
    );
}

export default function ContactScene() {
    return (
        <group>
            {/* Background decorative elements */}
            <BackgroundElements />

            {/* Connection particles */}
            <ConnectionParticles />

            {/* Main contact form */}
            <ContactForm />

            {/* Contact info cards */}
            <InfoCard position={[-15, 5, 8]} color="#e9bd20" />
            <InfoCard position={[-15, 0, 10]} color="#19a399" />
            <InfoCard position={[-15, -5, 8]} color="#e9bd20" />

            {/* Scene lighting */}
            <pointLight
                position={[0, 0, 20]}
                intensity={2}
                color="#fef8f9"
                distance={50}
            />
            <pointLight
                position={[-20, 0, 10]}
                intensity={1}
                color="#e9bd20"
                distance={30}
            />
            <pointLight
                position={[20, 0, 10]}
                intensity={1}
                color="#19a399"
                distance={30}
            />
            <spotLight
                position={[0, 15, 15]}
                angle={0.5}
                penumbra={0.5}
                intensity={2}
                color="#fef8f9"
                castShadow={false}
            />
        </group>
    );
}
