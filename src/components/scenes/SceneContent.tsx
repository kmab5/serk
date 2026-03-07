"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import HeroScene from "./HeroScene";
import AboutScene from "./AboutScene";
import ServicesScene from "./ServicesScene";
import ContactScene from "./ContactScene";

// Define camera keyframes for dynamic movement
interface CameraKeyframe {
    progress: number; // 0-1
    position: THREE.Vector3;
    rotation: THREE.Euler;
    lookAt?: THREE.Vector3;
}

export default function SceneContent() {
    const { camera } = useThree();
    const groupRef = useRef<THREE.Group>(null);
    const currentRotation = useRef(new THREE.Euler(0, 0, 0));
    const currentPosition = useRef(new THREE.Vector3(0, 0, 50));
    // Smooth mouse tracking
    const smoothMouse = useRef(new THREE.Vector2(0, 0));
    const targetMouse = useRef(new THREE.Vector2(0, 0));

    // Scene positions - now with varied X, Y positions for dynamic paths
    const SCENE_POSITIONS = useMemo(
        () => ({
            hero: new THREE.Vector3(0, 0, 0),
            about: new THREE.Vector3(25, -10, -100), // Shifted right and down
            services: new THREE.Vector3(-30, 15, -200), // Shifted left and up
            contact: new THREE.Vector3(0, 0, -300), // Center for final
        }),
        [],
    );

    // Camera keyframes for the journey
    const cameraKeyframes: CameraKeyframe[] = useMemo(
        () => [
            // Start - Hero
            {
                progress: 0,
                position: new THREE.Vector3(0, 0, 50),
                rotation: new THREE.Euler(0, 0, 0),
            },
            // Transition to About - swing right and tilt
            {
                progress: 0.15,
                position: new THREE.Vector3(10, -5, 0),
                rotation: new THREE.Euler(0.05, -0.1, 0.02),
            },
            // About section
            {
                progress: 0.25,
                position: new THREE.Vector3(25, -10, -50),
                rotation: new THREE.Euler(0.05, -0.15, 0.05),
            },
            // Transition - dramatic swing left
            {
                progress: 0.4,
                position: new THREE.Vector3(-5, 5, -120),
                rotation: new THREE.Euler(-0.05, 0.2, -0.08),
            },
            // Services section
            {
                progress: 0.5,
                position: new THREE.Vector3(-30, 15, -150),
                rotation: new THREE.Euler(-0.08, 0.25, -0.05),
            },
            // Transition - spiral down
            {
                progress: 0.65,
                position: new THREE.Vector3(-10, 0, -220),
                rotation: new THREE.Euler(0.1, 0.15, 0.1),
            },
            // Approach contact - center
            {
                progress: 0.75,
                position: new THREE.Vector3(5, -5, -260),
                rotation: new THREE.Euler(0, -0.05, -0.02),
            },
            // Contact section - final position
            {
                progress: 0.85,
                position: new THREE.Vector3(0, 0, -250),
                rotation: new THREE.Euler(0, 0, 0),
            },
            // Hold at end
            {
                progress: 1,
                position: new THREE.Vector3(0, 0, -250),
                rotation: new THREE.Euler(0, 0, 0),
            },
        ],
        [],
    );

    // Interpolate between keyframes
    const interpolateKeyframes = (progress: number) => {
        // Find the two keyframes we're between
        let startFrame = cameraKeyframes[0];
        let endFrame = cameraKeyframes[1];

        for (let i = 0; i < cameraKeyframes.length - 1; i++) {
            if (
                progress >= cameraKeyframes[i].progress &&
                progress <= cameraKeyframes[i + 1].progress
            ) {
                startFrame = cameraKeyframes[i];
                endFrame = cameraKeyframes[i + 1];
                break;
            }
        }

        // Calculate local progress between these two keyframes
        const range = endFrame.progress - startFrame.progress;
        const localProgress =
            range > 0 ? (progress - startFrame.progress) / range : 0;

        // Use smooth easing
        const eased = easeInOutCubic(localProgress);

        // Interpolate position
        const position = new THREE.Vector3().lerpVectors(
            startFrame.position,
            endFrame.position,
            eased,
        );

        // Interpolate rotation (using quaternions for smooth rotation)
        const startQuat = new THREE.Quaternion().setFromEuler(
            startFrame.rotation,
        );
        const endQuat = new THREE.Quaternion().setFromEuler(endFrame.rotation);
        const rotation = new THREE.Quaternion().slerpQuaternions(
            startQuat,
            endQuat,
            eased,
        );

        return { position, rotation };
    };

    // Easing function
    const easeInOutCubic = (t: number): number => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    useFrame((state) => {
        // Get scroll progress (clamped to 0.85 to leave room for footer)
        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;
        const rawProgress =
            scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
        const scrollProgress = Math.min(rawProgress * 1.18, 1); // Scale to reach final position earlier

        // Get interpolated camera state
        const { position, rotation } = interpolateKeyframes(scrollProgress);

        // Smooth camera movement with lerp
        currentPosition.current.lerp(position, 0.08);
        camera.position.copy(currentPosition.current);

        // Smooth rotation
        const currentQuat = new THREE.Quaternion().setFromEuler(
            currentRotation.current,
        );
        currentQuat.slerp(rotation, 0.06);
        camera.quaternion.copy(currentQuat);
        currentRotation.current.setFromQuaternion(currentQuat);

        // Smooth mouse tracking for parallax
        targetMouse.current.set(state.pointer.x, state.pointer.y);
        smoothMouse.current.lerp(targetMouse.current, 0.03); // Very smooth interpolation

        // Apply smoothed mouse parallax effect
        const mouseX = smoothMouse.current.x * 0.5;
        const mouseY = smoothMouse.current.y * 0.3;
        camera.position.x += mouseX * 2;
        camera.position.y += mouseY * 1.5;
    });

    return (
        <group ref={groupRef}>
            {/* Ambient lighting */}
            <ambientLight intensity={0.3} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                color="#fef8f9"
            />
            <pointLight
                position={[-10, -10, -10]}
                intensity={0.5}
                color="#e9bd20"
            />
            <pointLight
                position={[10, -10, -20]}
                intensity={0.5}
                color="#19a399"
            />

            {/* Background stars - more spread out */}
            <Stars
                radius={500}
                depth={200}
                count={8000}
                factor={6}
                saturation={0}
                fade
                speed={0.3}
            />

            {/* Hero Section - Center */}
            <group position={SCENE_POSITIONS.hero}>
                <HeroScene />
            </group>

            {/* About Section - Right and Down */}
            <group position={SCENE_POSITIONS.about}>
                <AboutScene />
            </group>

            {/* Services Section - Left and Up */}
            <group position={SCENE_POSITIONS.services}>
                <ServicesScene />
            </group>

            {/* Contact Section - Center */}
            <group position={SCENE_POSITIONS.contact}>
                <ContactScene />
            </group>

            {/* Path visualization particles (connecting the sections) */}
            <PathParticles />
        </group>
    );
}

// Particles along the camera path for visual continuity
function PathParticles() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const count = 200;

    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, i) => {
            const t = i / count;
            // Create a spiral path through the scenes
            const z = -t * 350;
            const angle = t * Math.PI * 4;
            const radius = 20 + Math.sin(t * Math.PI * 2) * 15;
            return {
                position: [
                    Math.cos(angle) * radius + (Math.random() - 0.5) * 10,
                    Math.sin(angle) * radius * 0.5 + (Math.random() - 0.5) * 10,
                    z + (Math.random() - 0.5) * 20,
                ] as [number, number, number],
                scale: Math.random() * 0.3 + 0.1,
            };
        });
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();

        particles.forEach((particle, i) => {
            const matrix = new THREE.Matrix4();
            const pos = new THREE.Vector3(
                particle.position[0] + Math.sin(time * 0.5 + i * 0.1) * 0.5,
                particle.position[1] + Math.cos(time * 0.3 + i * 0.1) * 0.5,
                particle.position[2],
            );
            matrix.setPosition(pos);
            matrix.scale(
                new THREE.Vector3(
                    particle.scale,
                    particle.scale,
                    particle.scale,
                ),
            );
            meshRef.current!.setMatrixAt(i, matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial
                color="#e9bd20"
                emissive="#e9bd20"
                emissiveIntensity={0.3}
                transparent
                opacity={0.4}
            />
        </instancedMesh>
    );
}
