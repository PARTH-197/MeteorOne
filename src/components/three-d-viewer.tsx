"use client";

import React, { useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, Stage, OrbitControls, Environment, Float } from "@react-three/drei";

function Model(props: any) {
    // Ensure the path matches the file in public/
    const { scene } = useGLTF("/headphones.glb");
    const ref = useRef<any>(null);

    return (
        <primitive
            object={scene}
            {...props}
            ref={ref}
        />
    );
}

export function ThreeDViewer() {
    return (
        <div className="w-full h-full relative min-h-[500px]">
            <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
                <Suspense fallback={null}>
                    <Stage environment="city" intensity={0.6}>
                        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
                            <Model />
                        </Float>
                    </Stage>
                </Suspense>
                <OrbitControls autoRotate enableZoom={false} />
                <Environment preset="city" />
            </Canvas>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 text-xs uppercase tracking-widest pointer-events-none">
                Drag to Rotate
            </div>
        </div>
    );
}
