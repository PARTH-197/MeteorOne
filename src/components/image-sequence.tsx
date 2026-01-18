"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform } from "framer-motion";

export function ImageSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress (0-1) to frame index (0-179)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 179]);

    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const preloadImages = async () => {
            const totalFrames = 180;
            const imgArray: HTMLImageElement[] = [];
            let loadedCount = 0;

            const loadImage = (index: number) => {
                return new Promise<HTMLImageElement>((resolve) => {
                    const img = new Image();
                    // Sequential loading for ezgif-frame-001.jpg to ezgif-frame-180.jpg
                    const frameNum = String(index + 1).padStart(3, '0');
                    img.src = `/assets/frames/ezgif-frame-${frameNum}.jpg`;
                    img.onload = () => {
                        loadedCount++;
                        if (loadedCount === totalFrames) {
                            setIsLoaded(true);
                        }
                        resolve(img);
                    };
                });
            };

            const promises = [];
            for (let i = 0; i < totalFrames; i++) {
                promises.push(loadImage(i));
            }

            const loadedImages = await Promise.all(promises);
            setImages(loadedImages);
        };

        preloadImages();
    }, []);

    useEffect(() => {
        const drawFrame = (index: number) => {
            const canvas = canvasRef.current;
            const context = canvas?.getContext("2d");
            if (!canvas || !context || images.length === 0) return;

            const img = images[Math.floor(index)];
            if (!img) return;

            // Clear canvas
            context.clearRect(0, 0, canvas.width, canvas.height);

            // Center and scale image (cover / contain behavior)
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        // Listen to frameIndex changes
        const unsubscribe = frameIndex.on("change", (latest) => {
            drawFrame(latest);
        });

        // Initial draw
        if (isLoaded) drawFrame(0);

        return () => unsubscribe();
    }, [images, isLoaded, frameIndex]);

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#050505]">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                />

                {/* Subtle radial gradient overlay for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#050505]/20 to-[#050505]" />
            </div>
        </div>
    );
}
