import React, { useState, useEffect, useRef } from 'react';

// 모든 CSS 스타일을 하나의 변수에 통합합니다.
const GlobalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

  /* CSS 변수를 사용하여 라이트/다크 모드 색상을 관리합니다. */
  :root {
    --background-color: #f0f2f5;
    --text-color: #1c1e21;
    --header-color: #6a1b9a;
    --subtext-color: #555;
    --toggle-button-bg: #e4e6eb;
    --toggle-button-icon: #1c1e21;
    --container-bg: #ffffff;
    --container-shadow: rgba(0, 0, 0, 0.1);
    --canvas-bg: #fdfdfd;
    --canvas-shadow: rgba(0,0,0,0.05);
    --button-bg: #8e24aa;
    --button-hover-bg: #7b1fa2;
    --button-shadow: rgba(142, 36, 170, 0.2);
    --button-hover-shadow: rgba(142, 36, 170, 0.4);
    --results-text-color: #333;
    --circle-stroke-color: #8e24aa;
  }

  body.dark {
    --background-color: #121212;
    --text-color: #e0e0e0;
    --header-color: #9c27b0;
    --subtext-color: #b0b0b0;
    --toggle-button-bg: #3a3b3c;
    --toggle-button-icon: #e0e0e0;
    --container-bg: #1e1e1e;
    --container-shadow: rgba(0, 0, 0, 0.5);
    --canvas-bg: #2a2a2a;
    --canvas-shadow: rgba(0,0,0,0.5);
    --button-bg: #9c27b0;
    --button-hover-bg: #7b1fa2;
    --button-shadow: rgba(156, 39, 176, 0.4);
    --button-hover-shadow: rgba(156, 39, 176, 0.6);
    --results-text-color: #e0e0e0;
    --circle-stroke-color: #9c27b0;
  }

  body {
    margin: 0;
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--background-color);
    color: var(--text-color);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    text-align: center;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .App {
      position: relative;
      width: 100%;
      padding: 20px;
      box-sizing: border-box;
  }

  .theme-toggle-button {
      position: absolute;
      top: 20px;
      right: 20px;
      background-color: var(--toggle-button-bg);
      color: var(--toggle-button-icon);
      border: none;
      border-radius: 50%;
      width: 44px;
      height: 44px;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 22px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.15);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .theme-toggle-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  }

  .App header {
    margin-bottom: 2rem;
  }

  .App h1 {
    font-size: 2.5rem;
    font-weight: 600;
    color: var(--header-color);
    margin-bottom: 0.5rem;
  }

  .App p {
    font-size: 1.1rem;
    color: var(--subtext-color);
  }

  .circle-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 500px;
      margin: 0 auto;
      padding: 2rem;
      background-color: var(--container-bg);
      border-radius: 15px;
      box-shadow: 0 10px 30px var(--container-shadow);
      transition: background-color 0.3s ease;
  }

  canvas {
      cursor: crosshair;
      background-color: var(--canvas-bg);
      border-radius: 50%;
      box-shadow: inset 0 0 20px var(--canvas-shadow);
      transition: background-color 0.3s ease;
      touch-action: none; /* Prevent default touch actions like scrolling */
  }

  .controls {
      margin-top: 1.5rem;
  }

  .controls button {
      background-color: var(--button-bg);
      color: white;
      border: none;
      padding: 12px 24px;
      font-size: 1rem;
      font-weight: bold;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.3s, box-shadow 0.3s, transform 0.2s;
      box-shadow: 0 4px 15px var(--button-shadow);
  }

  .controls button:hover {
      background-color: var(--button-hover-bg);
      box-shadow: 0 6px 20px var(--button-hover-shadow);
      transform: translateY(-2px);
  }

  .results {
      margin-top: 1.5rem;
      font-size: 1.2rem;
      color: var(--results-text-color);
      text-align: center;
  }

  .results p {
      margin: 0.5rem 0;
  }

  .results .close {
      color: #4caf50; /* Green for close */
      font-weight: bold;
  }

  .results .far {
      color: #f44336; /* Red for far */
      font-weight: bold;
  }
`;

// CircleCanvas 컴포넌트
const CircleCanvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null);
    const [endPoint, setEndPoint] = useState<{ x: number; y: number } | null>(null);
    const [drawnLength, setDrawnLength] = useState<number | null>(null);
  
    const REAL_DIAMETER_CM = 100;
  
    const getColor = (variableName: string) => {
      if (canvasRef.current) {
          return getComputedStyle(canvasRef.current).getPropertyValue(variableName).trim();
      }
      return '#000000';
    };
  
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
      const circleStrokeColor = getColor('--circle-stroke-color');
  
      context.clearRect(0, 0, canvas.width, canvas.height);
  
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      context.strokeStyle = circleStrokeColor;
      context.lineWidth = 4;
      context.stroke();
  
      if (showCenter) {
          context.beginPath();
          context.arc(centerX, centerY, 3, 0, 2 * Math.PI);
          context.fillStyle = circleStrokeColor;
          context.fill();
      }
    };

    const drawLine = (start: {x: number, y: number}, end: {x: number, y: number}) => {
        const context = getCanvasContext();
        if(!context) return;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.strokeStyle = getColor('--circle-stroke-color');
        context.lineWidth = 3;
        context.stroke();
    }
    
    const getMousePosition = (e: React.MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const getTouchPosition = (e: React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0] || e.changedTouches[0];
        return {
            x: touch.clientX - rect.left,
            y: touch.clientY - rect.top,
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
      drawCircle(); 
      context.beginPath();
      context.moveTo(startPoint.x, startPoint.y);
      context.lineTo(pos.x, pos.y);
      context.strokeStyle = '#f48fb1';
      context.lineWidth = 2;
      context.stroke();
    };
  
    const handleMouseUp = (e: React.MouseEvent) => {
      if (!isDrawing || !startPoint) return;
      const context = getCanvasContext();
      if (!context) return;
      const pos = getMousePosition(e);
      setEndPoint(pos);
      setIsDrawing(false);
      const lengthInPixels = Math.sqrt(
        Math.pow(pos.x - startPoint.x, 2) + Math.pow(pos.y - startPoint.y, 2)
      );
      setDrawnLength(lengthInPixels);
      drawCircle(true); 
      drawLine(startPoint, pos);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        e.preventDefault();
        if (isDrawing) return;
        resetDrawing();
        const pos = getTouchPosition(e);
        setStartPoint(pos);
        setIsDrawing(true);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        e.preventDefault();
        if (!isDrawing || !startPoint) return;
        const context = getCanvasContext();
        if (!context) return;
        const pos = getTouchPosition(e);
        drawCircle();
        context.beginPath();
        context.moveTo(startPoint.x, startPoint.y);
        context.lineTo(pos.x, pos.y);
        context.strokeStyle = '#f48fb1';
        context.lineWidth = 2;
        context.stroke();
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        e.preventDefault();
        if (!isDrawing || !startPoint) return;
        const context = getCanvasContext();
        if (!context) return;
        const pos = getTouchPosition(e);
        setEndPoint(pos);
        setIsDrawing(false);
        const lengthInPixels = Math.sqrt(
            Math.pow(pos.x - startPoint.x, 2) + Math.pow(pos.y - startPoint.y, 2)
        );
        setDrawnLength(lengthInPixels);
        drawCircle(true);
        drawLine(startPoint, pos);
    };
  
    const resetDrawing = () => {
      setStartPoint(null);
      setEndPoint(null);
      setDrawnLength(null);
      drawCircle();
    };
  
    const getPixelDiameter = () => {
      const canvas = canvasRef.current;
      if (!canvas) return 0;
      return (canvas.width / 2 - 20) * 2;
    };
  
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
  
      const resizeCanvas = () => {
          const container = canvas.parentElement;
          if (container) {
              const size = Math.min(container.clientWidth, 500) * 0.9;
              canvas.width = size;
              canvas.height = size;
              drawCircle(drawnLength !== null);
              if(startPoint && endPoint) {
                drawLine(startPoint, endPoint);
              }
          }
      };
      
      const observer = new MutationObserver((mutations) => {
          mutations.forEach(mutation => {
              if (mutation.attributeName === 'class') {
                  setTimeout(() => {
                      drawCircle(drawnLength !== null);
                      if (startPoint && endPoint) {
                          drawLine(startPoint, endPoint);
                      }
                  }, 50);
              }
          });
      });
  
      observer.observe(document.body, { attributes: true });
  
      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();
  
      return () => {
        window.removeEventListener('resize', resizeCanvas);
        observer.disconnect();
      };
    }, [drawnLength, startPoint, endPoint]);
  
  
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
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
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


// 메인 App 컴포넌트
function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <style>{GlobalStyles}</style>
      <div className="App">
        <button onClick={toggleTheme} className="theme-toggle-button" aria-label="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <header>
          <h1>원 지름 맞추기 챌린지</h1>
          <p>원의 중심을 통과하는 선을 그려 실제 지름에 얼마나 근접하는지 확인해보세요.</p>
        </header>
        <main>
          <CircleCanvas />
        </main>
      </div>
    </>
  );
}

export default App;
