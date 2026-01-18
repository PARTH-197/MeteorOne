"use client"
import { useEffect, useRef } from "react"

export function LiquidEffectAnimation({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        if (!canvasRef.current) return

        // Load the script dynamically
        const script = document.createElement("script")
        script.type = "module"
        script.textContent = `
      import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

      const canvas = document.getElementById('liquid-canvas-hero');
      if (canvas) {
        const app = LiquidBackground(canvas);
        app.loadImage('/meteor_liquid_pitch_black.png');
        app.liquidPlane.material.metalness = 0.9;
        app.liquidPlane.material.roughness = 0.1;
        app.liquidPlane.uniforms.displacementScale.value = 4;
        app.setRain(false);
        window.__liquidApp = app;
      }
    `

        document.body.appendChild(script)

        return () => {
            if (window.__liquidApp && window.__liquidApp.dispose) {
                window.__liquidApp.dispose()
            }
            if (document.body.contains(script)) {
                document.body.removeChild(script)
            }
        }
    }, [])

    return (
        <div
            className={`inset-0 m-0 w-full h-full touch-none overflow-hidden bg-black ${className || "fixed"}`}
            style={{ fontFamily: '"Montserrat", serif' }}
        >
            <canvas
                ref={canvasRef}
                id="liquid-canvas-hero"
                className="w-full h-full object-cover"
            />
        </div>
    )
}

declare global {
    interface Window {
        __liquidApp?: any
    }
}
