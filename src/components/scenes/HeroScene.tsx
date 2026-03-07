"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import {
    Float,
    Text3D,
    Center,
    Sphere,
    Box,
    Torus,
    MeshDistortMaterial,
    GradientTexture,
} from "@react-three/drei";
import * as THREE from "three";

// Floating particles around the logo
function Particles({ count = 100 }) {
    const mesh = useRef<THREE.InstancedMesh>(null);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const position = [
                (Math.random() - 0.5) * 60,
                (Math.random() - 0.5) * 40,
                (Math.random() - 0.5) * 30,
            ];
            const scale = Math.random() * 0.5 + 0.1;
            const speed = Math.random() * 0.5 + 0.2;
            temp.push({ position, scale, speed });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;
        const time = state.clock.getElapsedTime();

        particles.forEach((particle, i) => {
            const matrix = new THREE.Matrix4();
            const position = new THREE.Vector3(
                particle.position[0] + Math.sin(time * particle.speed + i) * 2,
                particle.position[1] + Math.cos(time * particle.speed + i) * 2,
                particle.position[2],
            );
            matrix.setPosition(position);
            matrix.scale(
                new THREE.Vector3(
                    particle.scale,
                    particle.scale,
                    particle.scale,
                ),
            );
            mesh.current!.setMatrixAt(i, matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial
                color="#e9bd20"
                emissive="#e9bd20"
                emissiveIntensity={0.5}
                transparent
                opacity={0.6}
            />
        </instancedMesh>
    );
}

// Animated geometric shapes orbiting
function OrbitingShapes() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
            groupRef.current.rotation.x =
                Math.sin(state.clock.getElapsedTime() * 0.05) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Primary color shapes */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <Box position={[15, 5, 0]} args={[2, 2, 2]}>
                    <MeshDistortMaterial
                        color="#e9bd20"
                        distort={0.3}
                        speed={2}
                    />
                </Box>
            </Float>

            <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.5}>
                <Sphere position={[-18, -3, 5]} args={[1.5, 32, 32]}>
                    <meshStandardMaterial
                        color="#19a399"
                        metalness={0.8}
                        roughness={0.2}
                    />
                </Sphere>
            </Float>

            <Float speed={2.5} rotationIntensity={1} floatIntensity={0.8}>
                <Torus position={[12, -8, -5]} args={[2, 0.5, 16, 32]}>
                    <meshStandardMaterial
                        color="#e9bd20"
                        metalness={0.6}
                        roughness={0.3}
                    />
                </Torus>
            </Float>

            <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
                <Box
                    position={[-15, 8, -3]}
                    args={[3, 0.5, 3]}
                    rotation={[0.5, 0.5, 0]}>
                    <meshStandardMaterial
                        color="#19a399"
                        metalness={0.7}
                        roughness={0.3}
                    />
                </Box>
            </Float>

            {/* Additional decorative elements */}
            <Float speed={3} rotationIntensity={1.2} floatIntensity={0.5}>
                <Sphere position={[20, -5, 8]} args={[0.8, 16, 16]}>
                    <meshStandardMaterial
                        color="#fef8f9"
                        emissive="#fef8f9"
                        emissiveIntensity={0.3}
                    />
                </Sphere>
            </Float>

            <Float speed={2.2} rotationIntensity={0.4} floatIntensity={1}>
                <Torus
                    position={[-20, 3, -8]}
                    args={[1.2, 0.3, 16, 32]}
                    rotation={[Math.PI / 2, 0, 0]}>
                    <meshStandardMaterial
                        color="#e9bd20"
                        metalness={0.5}
                        roughness={0.4}
                    />
                </Torus>
            </Float>
        </group>
    );
}

// Main Hero logo/text
function HeroLogo() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y =
                Math.sin(state.clock.getElapsedTime() * 0.2) * 0.05;
        }
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
            <group ref={groupRef}>
                {/* Central glowing sphere */}
                <Sphere args={[3, 64, 64]} position={[0, 0, -5]}>
                    <MeshDistortMaterial
                        color="#e9bd20"
                        distort={0.4}
                        speed={2}
                        metalness={0.8}
                        roughness={0.2}
                    />
                </Sphere>

                {/* Secondary ring */}
                <Torus
                    args={[6, 0.15, 16, 64]}
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, 0, -5]}>
                    <meshStandardMaterial
                        color="#19a399"
                        metalness={0.9}
                        roughness={0.1}
                    />
                </Torus>

                {/* Outer ring */}
                <Torus
                    args={[8, 0.1, 16, 64]}
                    rotation={[Math.PI / 3, 0.2, 0]}
                    position={[0, 0, -5]}>
                    <meshStandardMaterial
                        color="#fef8f9"
                        transparent
                        opacity={0.5}
                    />
                </Torus>
            </group>
        </Float>
    );
}

export default function HeroScene() {
    return (
        <group>
            {/* Main hero elements */}
            <HeroLogo />

            {/* Orbiting decorative shapes */}
            <OrbitingShapes />

            {/* Floating particles */}
            <Particles count={80} />

            {/* Extra ambient lighting for hero */}
            <pointLight
                position={[0, 0, 10]}
                intensity={2}
                color="#e9bd20"
                distance={50}
            />
            <pointLight
                position={[0, 0, -10]}
                intensity={1}
                color="#19a399"
                distance={40}
            />
        </group>
    );
}
