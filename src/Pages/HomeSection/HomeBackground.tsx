import { useEffect, useRef, useMemo } from "react";

interface BlobConfig {
    count: number;
    minRadius: number;
    maxRadius: number;
    blurAmount: number;
    speed: number;
    travelDistance: number;
    morphSpeed: number;
    opacity: number;
    opacityVariation: boolean;
    opacitySpeed: number;
    colors: string[];
    seed?: number;
    // Cursor blob settings
    cursorBlob: {
        enabled: boolean;
        radius: number;
        opacity: number;
        color: string;
        lag: number; // 0-1, higher = more lag
        blurAmount: number;
    };
}

const defaultConfig: BlobConfig = {
    count: 4,
    minRadius: 300,
    maxRadius: 500,
    blurAmount: 120,
    speed: 1,
    travelDistance: 150,
    morphSpeed: 1,
    opacity: 0.6,
    opacityVariation: true,
    opacitySpeed: 0.5,
    colors: ["#8094F3", "#655FD6"],
    seed: 12345,
    cursorBlob: {
        enabled: true,
        radius: 150,
        opacity: 0.3,
        color: "#8094F3",
        lag: 0.15, // Higher = more lag (0-1)
        blurAmount: 80,
    },
};

export function HomeBackground() {
    // Customize your blob configuration here
    const config: BlobConfig = {
        count: 8, // Number of blobs (1-10 recommended)
        minRadius: 200, // Minimum blob size in pixels
        maxRadius: 700, // Maximum blob size in pixels
        blurAmount: 120, // Blur amount in pixels (0-200)
        speed: 15, // Overall animation speed multiplier (0.1-5)
        travelDistance: 400, // How far blobs can travel from center (0-500)
        morphSpeed: 3, // Speed of size morphing (0.1-3)
        opacity: 0.5, // Base opacity (0-1)
        opacityVariation: true, // Enable fade in/out effect
        opacitySpeed: 6, // Speed of opacity changes (0.1-2)
        colors: ["#8094F3", "#655FD6"], // Array of colors to use
        seed: 12345, // Seed for consistent randomness (change this number for different patterns)
        cursorBlob: {
            enabled: true, // Enable/disable cursor interaction
            radius: 600, // Size of cursor blob in pixels
            opacity: 0.15, // Opacity of cursor blob (0-1)
            color: "#8094F3", // Color of cursor blob
            lag: 0.9, // Smoothness of follow (0-1, higher = more lag/smoother)
            blurAmount: 10, // Blur amount for cursor blob
        },
    };

    return (
        <div
            id="Background"
            className="pointer-events-none absolute bottom-0 left-0 right-0 top-0 z-0 flex h-full select-none overflow-hidden"
        >
            <div className="opacity-25">
                <BlobAnimation config={config} />
            </div>
        </div>
    );
}

// Seeded random number generator
class SeededRandom {
    private seed: number;

    constructor(seed: number) {
        this.seed = seed;
    }

    next(): number {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }
}

interface BlobAnimationProps {
    config?: Partial<BlobConfig>;
}

function BlobAnimation({ config: userConfig }: BlobAnimationProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    // Merge user config with defaults
    const config = useMemo(
        () => ({ ...defaultConfig, ...userConfig }),
        [userConfig],
    );

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Detect Firefox
        const isFirefox =
            navigator.userAgent.toLowerCase().indexOf("firefox") > -1;

        // Optimize canvas context
        const ctx = canvas.getContext("2d", {
            alpha: true,
            desynchronized: true,
            willReadFrequently: false,
        });
        if (!ctx) return;

        let animationFrameId: number;
        let lastTime = 0;
        // Firefox needs significantly lower FPS
        const targetFPS = isFirefox ? 20 : 30;
        const frameInterval = 1000 / targetFPS;

        // Drastically reduce blur on Firefox
        const effectiveBlurAmount = isFirefox
            ? Math.min(config.blurAmount * 0.5, 60)
            : config.blurAmount;

        // Cursor blob blur (also reduced on Firefox)
        const effectiveCursorBlur = isFirefox
            ? 0
            : config.cursorBlob.blurAmount;

        // Reduce blob count on Firefox if needed
        const effectiveBlobCount =
            isFirefox && config.count > 6
                ? Math.ceil(config.count * 0.75)
                : config.count;

        // Cursor tracking
        let mouseX = -1000;
        let mouseY = -1000;
        let cursorX = -1000;
        let cursorY = -1000;
        let isMouseInside = false;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMouseInside = true;
        };

        const handleMouseLeave = () => {
            isMouseInside = false;
        };

        if (config.cursorBlob.enabled) {
            window.addEventListener("mousemove", handleMouseMove);
            canvas.addEventListener("mouseleave", handleMouseLeave);
        }

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = 1920;
            canvas.height = 1080;
        };
        resizeCanvas();
        // window.addEventListener("resize", resizeCanvas);
        // canvas.width = 1920;
        // canvas.height = 1080;

        // Generate blobs with better distribution
        const generateBlobs = () => {
            const blobs = [];
            const { minRadius, maxRadius, colors, seed } = config;

            // Use seeded random if seed is provided
            const rng = seed !== undefined ? new SeededRandom(seed) : null;
            const random = () => (rng ? rng.next() : Math.random());

            // Calculate grid dimensions
            const cols = Math.ceil(Math.sqrt(effectiveBlobCount));
            const rows = Math.ceil(effectiveBlobCount / cols);

            for (let i = 0; i < effectiveBlobCount; i++) {
                const col = i % cols;
                const row = Math.floor(i / cols);

                const cellWidth = 1 / cols;
                const cellHeight = 1 / rows;

                const cellPadding = 0.15;
                const randomX = cellPadding + random() * (1 - cellPadding * 2);
                const randomY = cellPadding + random() * (1 - cellPadding * 2);

                const x = (col + randomX) * cellWidth;
                const y = (row + randomY) * cellHeight;

                blobs.push({
                    x: x,
                    y: y,
                    baseRadius: minRadius + random() * (maxRadius - minRadius),
                    color: colors[i % colors.length],
                    speedX: (0.00008 + random() * 0.00012) * config.speed,
                    speedY: (0.00008 + random() * 0.00012) * config.speed,
                    phaseX: random() * Math.PI * 2,
                    phaseY: random() * Math.PI * 2,
                    opacityPhase: random() * Math.PI * 2,
                });
            }
            return blobs;
        };

        const blobs = generateBlobs();
        let time = 0;

        const animate = (currentTime: number) => {
            const elapsed = currentTime - lastTime;

            if (elapsed < frameInterval) {
                animationFrameId = requestAnimationFrame(animate);
                return;
            }

            lastTime = currentTime - (elapsed % frameInterval);

            // Smooth cursor following with lag
            if (config.cursorBlob.enabled && isMouseInside) {
                const lagFactor = 1 - config.cursorBlob.lag;
                cursorX += (mouseX - cursorX) * lagFactor;
                cursorY += (mouseY - cursorY) * lagFactor;
            }

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw background blobs
            ctx.filter = isFirefox ? "" : `blur(${effectiveBlurAmount}px)`;

            blobs.forEach((blob) => {
                const offsetX =
                    Math.sin(time * blob.speedX + blob.phaseX) *
                    config.travelDistance;
                const offsetY =
                    Math.cos(time * blob.speedY + blob.phaseY) *
                    config.travelDistance;

                const radiusVariation =
                    Math.sin(time * 0.0002 * config.morphSpeed + blob.phaseX) *
                    (blob.baseRadius * 0.15);
                const currentRadius = blob.baseRadius + radiusVariation;

                let currentOpacity = config.opacity;
                if (config.opacityVariation) {
                    const opacityOffset =
                        Math.sin(
                            time * 0.0003 * config.opacitySpeed +
                                blob.opacityPhase,
                        ) * 0.3;
                    currentOpacity = Math.max(
                        0.2,
                        Math.min(1, config.opacity + opacityOffset),
                    );
                }

                const x = canvas.width * blob.x + offsetX;
                const y = canvas.height * blob.y + offsetY;

                const gradient = ctx.createRadialGradient(
                    x,
                    y,
                    0,
                    x,
                    y,
                    currentRadius,
                );

                const opacity1 = Math.round(currentOpacity * 221)
                    .toString(16)
                    .padStart(2, "0");
                const opacity2 = Math.round(currentOpacity * 170)
                    .toString(16)
                    .padStart(2, "0");

                gradient.addColorStop(0, blob.color + opacity1);
                gradient.addColorStop(0.5, blob.color + opacity2);
                gradient.addColorStop(1, blob.color + "00");

                ctx.beginPath();
                ctx.arc(x, y, currentRadius, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            // Draw cursor blob
            if (config.cursorBlob.enabled && isMouseInside && cursorX > -500) {
                ctx.filter = isFirefox ? "" : `blur(${effectiveCursorBlur}px)`;

                const cursorGradient = ctx.createRadialGradient(
                    cursorX,
                    cursorY,
                    0,
                    cursorX,
                    cursorY,
                    config.cursorBlob.radius,
                );

                const cursorOpacity1 = Math.round(
                    config.cursorBlob.opacity * 221,
                )
                    .toString(16)
                    .padStart(2, "0");
                const cursorOpacity2 = Math.round(
                    config.cursorBlob.opacity * 170,
                )
                    .toString(16)
                    .padStart(2, "0");

                cursorGradient.addColorStop(
                    0,
                    config.cursorBlob.color + cursorOpacity1,
                );
                cursorGradient.addColorStop(
                    0.5,
                    config.cursorBlob.color + cursorOpacity2,
                );
                cursorGradient.addColorStop(1, config.cursorBlob.color + "00");

                ctx.beginPath();
                ctx.arc(
                    cursorX,
                    cursorY,
                    config.cursorBlob.radius,
                    0,
                    Math.PI * 2,
                );
                ctx.fillStyle = cursorGradient;
                ctx.fill();
            }

            time += 1;
            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            // window.removeEventListener("resize", resizeCanvas);
            if (config.cursorBlob.enabled) {
                window.removeEventListener("mousemove", handleMouseMove);
                canvas.removeEventListener("mouseleave", handleMouseLeave);
            }
            cancelAnimationFrame(animationFrameId);
        };
    }, [config]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{
                willChange: "transform",
                transform: "translateZ(0)", // Force GPU acceleration
            }}
        />
    );
}
