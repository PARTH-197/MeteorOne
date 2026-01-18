"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export function WaveAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // --- CONFIGURATION ---
        const params = {
            colorBg: "#050505", // Match site background
            colorLine: "#373f48",
            colorSignal: "#8fc9ff",
            colorSignal2: "#ff0055",
            colorSignal3: "#ffcc00",
            useColor2: false,
            useColor3: false,
            lineCount: 80,
            globalRotation: 0,
            positionX: 0,
            positionY: 0,
            spreadHeight: 30.33,
            spreadDepth: 0,
            curveLength: 50,
            straightLength: 100,
            curvePower: 0.8265,
            waveSpeed: 2.48,
            waveHeight: 0.145,
            lineOpacity: 0.557,
            signalCount: 94,
            speedGlobal: 0.345,
            trailLength: 3,
            bloomStrength: 3.0,
            bloomRadius: 0.5,
        };

        // Center calculation
        params.positionX = (params.curveLength - params.straightLength) / 2;

        const CONSTANTS = {
            segmentCount: 150,
        };

        // --- SCENE SETUP ---
        const scene = new THREE.Scene();
        // Transparent background to blend with site
        scene.background = null;
        // scene.fog = new THREE.FogExp2(params.colorBg, 0.002);

        const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 1, 1000);
        camera.position.set(0, 0, 90);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        containerRef.current.appendChild(renderer.domElement);

        const contentGroup = new THREE.Group();
        contentGroup.position.set(params.positionX, params.positionY, 0);
        scene.add(contentGroup);

        // --- POST-PROCESSING ---
        const renderScene = new RenderPass(scene, camera);
        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(containerRef.current.clientWidth, containerRef.current.clientHeight),
            1.5,
            0.4,
            0.85
        );
        bloomPass.threshold = 0;
        bloomPass.strength = params.bloomStrength;
        bloomPass.radius = params.bloomRadius;

        const composer = new EffectComposer(renderer);
        composer.addPass(renderScene);
        composer.addPass(bloomPass);

        // --- OBJECTS ---
        let backgroundLines: THREE.Line[] = [];
        let signals: any[] = [];

        const bgMaterial = new THREE.LineBasicMaterial({
            color: params.colorLine,
            transparent: true,
            opacity: params.lineOpacity,
            depthWrite: false,
        });

        const signalMaterial = new THREE.LineBasicMaterial({
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            depthTest: false,
            transparent: true,
        });

        const signalColorObj1 = new THREE.Color(params.colorSignal);

        // --- FUNCTIONS ---
        function getPathPoint(t: number, lineIndex: number, time: number) {
            const totalLen = params.curveLength + params.straightLength;
            const currentX = -params.curveLength + t * totalLen;

            let y = 0;
            let z = 0;
            const spreadFactor = (lineIndex / params.lineCount - 0.5) * 2;

            if (currentX < 0) {
                const ratio = (currentX + params.curveLength) / params.curveLength;
                let shapeFactor = (Math.cos(ratio * Math.PI) + 1) / 2;
                shapeFactor = Math.pow(shapeFactor, params.curvePower);

                y = spreadFactor * params.spreadHeight * shapeFactor;
                z = spreadFactor * params.spreadDepth * shapeFactor;

                const waveFactor = shapeFactor;
                const wave = Math.sin(time * params.waveSpeed + currentX * 0.1 + lineIndex) * params.waveHeight * waveFactor;
                y += wave;
            }

            return new THREE.Vector3(currentX, y, z);
        }

        function createSignal() {
            const maxTrail = 150;
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(maxTrail * 3);
            const colors = new Float32Array(maxTrail * 3);

            geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

            const mesh = new THREE.Line(geometry, signalMaterial);
            mesh.frustumCulled = false;
            mesh.renderOrder = 1;
            contentGroup.add(mesh);

            signals.push({
                mesh: mesh,
                laneIndex: Math.floor(Math.random() * params.lineCount),
                speed: 0.2 + Math.random() * 0.5,
                progress: Math.random(),
                history: [],
                assignedColor: signalColorObj1,
            });
        }

        // Initialize Lines
        for (let i = 0; i < params.lineCount; i++) {
            const geometry = new THREE.BufferGeometry();
            // Use a slightly larger buffer to be safe
            const positions = new Float32Array(CONSTANTS.segmentCount * 3);
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            const line = new THREE.Line(geometry, bgMaterial);
            line.userData = { id: i };
            line.renderOrder = 0;
            contentGroup.add(line);
            backgroundLines.push(line);
        }

        // Initialize Signals
        for (let i = 0; i < params.signalCount; i++) {
            createSignal();
        }

        // --- ANIMATION LOOP ---
        const clock = new THREE.Clock();
        let animationFrameId: number;

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const time = clock.getElapsedTime();

            // Update Lines
            backgroundLines.forEach((line) => {
                const positions = line.geometry.attributes.position.array;
                const lineId = line.userData.id;
                for (let j = 0; j < CONSTANTS.segmentCount; j++) {
                    const t = j / (CONSTANTS.segmentCount - 1);
                    const vec = getPathPoint(t, lineId, time);
                    // @ts-ignore
                    positions[j * 3] = vec.x;
                    // @ts-ignore
                    positions[j * 3 + 1] = vec.y;
                    // @ts-ignore
                    positions[j * 3 + 2] = vec.z;
                }
                line.geometry.attributes.position.needsUpdate = true;
            });

            // Update Signals
            signals.forEach((sig) => {
                sig.progress += sig.speed * 0.005 * params.speedGlobal;

                if (sig.progress > 1.0) {
                    sig.progress = 0;
                    sig.laneIndex = Math.floor(Math.random() * params.lineCount);
                    sig.history = [];
                }

                const pos = getPathPoint(sig.progress, sig.laneIndex, time);
                sig.history.push(pos);

                if (sig.history.length > params.trailLength + 1) {
                    sig.history.shift();
                }

                const positions = sig.mesh.geometry.attributes.position.array;
                const colors = sig.mesh.geometry.attributes.color.array;

                const drawCount = Math.max(1, params.trailLength);
                const currentLen = sig.history.length;

                for (let i = 0; i < drawCount; i++) {
                    let index = currentLen - 1 - i;
                    if (index < 0) index = 0;

                    const p = sig.history[index] || new THREE.Vector3();

                    // @ts-ignore
                    positions[i * 3] = p.x;
                    // @ts-ignore
                    positions[i * 3 + 1] = p.y;
                    // @ts-ignore
                    positions[i * 3 + 2] = p.z;

                    let alpha = 1;
                    if (params.trailLength > 0) {
                        alpha = Math.max(0, 1 - i / params.trailLength);
                    }

                    // @ts-ignore
                    colors[i * 3] = sig.assignedColor.r * alpha;
                    // @ts-ignore
                    colors[i * 3 + 1] = sig.assignedColor.g * alpha;
                    // @ts-ignore
                    colors[i * 3 + 2] = sig.assignedColor.b * alpha;
                }

                sig.mesh.geometry.setDrawRange(0, drawCount);
                sig.mesh.geometry.attributes.position.needsUpdate = true;
                sig.mesh.geometry.attributes.color.needsUpdate = true;
            });

            composer.render();
        };

        animate();

        // Handle Resize
        const handleResize = () => {
            if (!containerRef.current) return;
            const width = containerRef.current.clientWidth;
            const height = containerRef.current.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
            composer.setSize(width, height);
        };
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
            if (containerRef.current) {
                containerRef.current.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, []);

    return <div ref={containerRef} className="w-full h-full" />;
}
