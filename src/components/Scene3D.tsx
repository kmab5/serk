"use client";

import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import { useScroll } from "@/hooks/useScroll";
import SceneContent from "./scenes/SceneContent";
import Effects from "./scenes/Effects";

export default function Scene3D() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize smooth scroll
    useScroll();

    return (
        <div ref={containerRef} className="w-full h-full">
            <Canvas
                camera={{
                    position: [0, 0, 50],
                    fov: 75,
                    near: 0.1,
                    far: 1000,
                }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                }}
                dpr={[1, 2]}>
                <color attach="background" args={["#2a3032"]} />

                <Suspense fallback={null}>
                    <SceneContent />
                    <Effects />
                </Suspense>

                <Preload all />
            </Canvas>
        </div>
    );
}
