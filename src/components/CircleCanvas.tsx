import React, { useRef, useEffect, useState } from 'react';
import './CircleCanvas.css';

const CircleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
  const [drawnLength, setDrawnLength] = useState<number | null>(null);

  const REAL_DIAMETER_CM = 100;

  const getCanvasContext = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  };

  const drawCircle = (showCenter = false) => {
    const context = getCanvasContext();
    if (!context || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    context.clearRect(0, 0, canvas.width, canvas.height);

    context.beginPath();
    context.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    context.strokeStyle = '#9c27b0'; // Deep purple
    context.lineWidth = 4;
    context.stroke();

    if (showCenter) {
        context.beginPath();
        context.arc(centerX, centerY, 3, 0, 2 * Math.PI);
        context.fillStyle = '#9c27b0';
        context.fill();
    }
  };

  const getMousePosition = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isDrawing) return;
    resetDrawing();
    const pos = getMousePosition(e);
    setStartPoint(pos);
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !startPoint) return;

    const context = getCanvasContext();
    if (!context) return;

    const pos = getMousePosition(e);

    drawCircle(); // Redraw circle to clear previous line

    context.beginPath();
    context.moveTo(startPoint.x, startPoint.y);
    context.lineTo(pos.x, pos.y);
    context.strokeStyle = '#f48fb1'; // Pinkish accent
    context.lineWidth = 2;
    context.stroke();
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing || !startPoint) return;

    const context = getCanvasContext();
    if (!context || !startPoint) return;

    const pos = getMousePosition(e);
    setIsDrawing(false);

    const lengthInPixels = Math.sqrt(
      Math.pow(pos.x - startPoint.x, 2) + Math.pow(pos.y - startPoint.y, 2)
    );
    setDrawnLength(lengthInPixels);

    drawCircle(true); // Redraw circle with center

    context.beginPath();
    context.moveTo(startPoint.x, startPoint.y);
    context.lineTo(pos.x, pos.y);
    context.strokeStyle = '#9c27b0'; // Final line color
    context.lineWidth = 3;
    context.stroke();
  };

  const resetDrawing = () => {
    setStartPoint(null);
    setDrawnLength(null);
    drawCircle();
  };

  const getPixelDiameter = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const centerX = canvas.width / 2;
    const radius = centerX - 20;
    return radius * 2;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
        const container = canvas.parentElement;
        if (container) {
            const size = Math.min(container.clientWidth, container.clientHeight) * 0.8;
            canvas.width = size;
            canvas.height = size;
            drawCircle();
        }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const renderResults = () => {
    if (drawnLength === null) return null;

    const pixelDiameter = getPixelDiameter();
    if (pixelDiameter === 0) return null;

    const pixelToCmScale = REAL_DIAMETER_CM / pixelDiameter;
    const drawnLengthCm = drawnLength * pixelToCmScale;
    const differenceCm = Math.abs(REAL_DIAMETER_CM - drawnLengthCm);

    return (
        <>
            <p>그린 선 길이: {drawnLengthCm.toFixed(1)}cm</p>
            <p>실제 지름: {REAL_DIAMETER_CM.toFixed(1)}cm</p>
            <p>차이: <span className={differenceCm < 2 ? 'close' : 'far'}>{differenceCm.toFixed(1)}cm</span></p>
        </>
    );
  };

  return (
    <div className="circle-container">
        <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        />
        <div className="controls">
            <button onClick={resetDrawing}>다시하기</button>
        </div>
        <div className="results">
            {renderResults()}
        </div>
    </div>
  );
};

export default CircleCanvas;
