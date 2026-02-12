import React, { useEffect, useRef } from 'react';

const SpeedGraph = ({ isConnected }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const animationRef = useRef(null);
    const offsetRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resizeCanvas = () => {
            if (containerRef.current && canvas) {
                canvas.width = containerRef.current.offsetWidth;
                canvas.height = containerRef.current.offsetHeight;
            }
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const drawGraph = () => {
            if (!canvas || !ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            if (!isConnected) {
                // Optional: Draw a flat line or nothing when disconnected
                return;
            }

            // Create gradient
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, 'rgba(0, 240, 255, 0.5)'); // Cyan top
            gradient.addColorStop(1, 'rgba(0, 240, 255, 0)');   // Transparent bottom

            ctx.beginPath();
            ctx.moveTo(0, canvas.height);

            // Draw sine wave
            for (let i = 0; i < canvas.width; i++) {
                // Combine two sine waves for a "techy" unstable look
                const y = (Math.sin((i + offsetRef.current) * 0.05) * 10) +
                    (Math.sin((i + offsetRef.current * 2) * 0.02) * 15) +
                    (canvas.height / 2);
                ctx.lineTo(i, y);
            }

            ctx.lineTo(canvas.width, canvas.height);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();

            // Draw Top Line
            ctx.beginPath();
            for (let i = 0; i < canvas.width; i++) {
                const y = (Math.sin((i + offsetRef.current) * 0.05) * 10) +
                    (Math.sin((i + offsetRef.current * 2) * 0.02) * 15) +
                    (canvas.height / 2);
                ctx.lineTo(i, y);
            }
            ctx.strokeStyle = '#00f0ff';
            ctx.lineWidth = 2;
            ctx.stroke();

            offsetRef.current += 2; // Speed of animation
            animationRef.current = requestAnimationFrame(drawGraph);
        };

        if (isConnected) {
            drawGraph();
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            cancelAnimationFrame(animationRef.current);
        }

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationRef.current);
        };
    }, [isConnected]);

    return (
        <div
            ref={containerRef}
            className="graph-container"
            style={{
                width: '100%',
                height: '80px',
                marginTop: 'auto',
                position: 'relative',
                opacity: isConnected ? 1 : 0.3,
                transition: 'opacity 0.5s'
            }}
        >
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
    );
};

export default SpeedGraph;
