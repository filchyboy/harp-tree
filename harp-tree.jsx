import { useState, useEffect, useRef } from 'react';

export default function ThreeTorusGimbalWind() {
  const [angles, setAngles] = useState({
    outer: 0,
    middle: 0,
    inner: 0
  });
  
  const velocities = useRef({
    outer: 0.5,
    middle: 0.8,
    inner: 1.2
  });
  
  const windGusts = useRef({
    outer: 0,
    middle: 0,
    inner: 0
  });
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.05) {
        windGusts.current.outer = (Math.random() - 0.5) * 8;
      }
      if (Math.random() < 0.07) {
        windGusts.current.middle = (Math.random() - 0.5) * 10;
      }
      if (Math.random() < 0.1) {
        windGusts.current.inner = (Math.random() - 0.5) * 12;
      }
      
      windGusts.current.outer *= 0.95;
      windGusts.current.middle *= 0.94;
      windGusts.current.inner *= 0.93;
      
      const time = Date.now() / 1000;
      
      setAngles(prev => ({
        outer: prev.outer + velocities.current.outer + windGusts.current.outer + Math.sin(time * 0.3) * 0.5,
        middle: prev.middle + velocities.current.middle + windGusts.current.middle + Math.sin(time * 0.5 + 1) * 0.7,
        inner: prev.inner + velocities.current.inner + windGusts.current.inner + Math.sin(time * 0.7 + 2) * 0.9
      }));
      
      if (Math.random() < 0.01) {
        velocities.current.outer = -velocities.current.outer * 0.8;
      }
      if (Math.random() < 0.015) {
        velocities.current.middle = -velocities.current.middle * 0.8;
      }
      if (Math.random() < 0.02) {
        velocities.current.inner = -velocities.current.inner * 0.8;
      }
      
      velocities.current.outer += (0.5 - velocities.current.outer) * 0.01;
      velocities.current.middle += (0.8 - velocities.current.middle) * 0.01;
      velocities.current.inner += (1.2 - velocities.current.inner) * 0.01;
      
    }, 30);
    return () => clearInterval(interval);
  }, []);
  
  const rad1 = (angles.outer * Math.PI) / 180;
  const scaleX1 = Math.abs(Math.cos(rad1));
  const showFront1 = Math.cos(rad1) >= 0;
  
  const rad2 = (angles.middle * Math.PI) / 180;
  const scaleY2 = Math.abs(Math.cos(rad2));
  const showFront2 = Math.cos(rad2) >= 0;
  
  const rad3 = (angles.inner * Math.PI) / 180;
  const scaleX3 = Math.abs(Math.cos(rad3));
  const showFront3 = Math.cos(rad3) >= 0;
  
  const outer = { r: 140, blade: 30 };
  const middle = { r: 90, blade: 20 };
  const inner = { r: 45, blade: 12 };
  
  const renderRing = (r, blade, scaleVal, axis, showFront, color) => {
    const innerR = r - blade;
    const outerR = r + blade;
    const curveDepth = blade * 0.7;
    
    const transform = axis === 'vertical' 
      ? `scale(${scaleVal}, 1)`
      : `scale(1, ${scaleVal})`;
    
    if (axis === 'vertical') {
      return (
        <g transform={transform}>
          <path 
            d={`M0,${-innerR} A ${innerR} ${innerR} 0 0 ${showFront ? 1 : 0} 0,${innerR} 
                Q ${showFront ? -curveDepth : curveDepth},${r} 0,${r} 
                A ${r} ${r} 0 0 ${showFront ? 0 : 1} 0,${-r}
                Q ${showFront ? -curveDepth : curveDepth},${-r} 0,${-innerR} Z`}
            fill={color}
            fillOpacity="0.4"
            stroke="none"
          />
          <path 
            d={`M0,${-r} Q ${showFront ? curveDepth : -curveDepth},${-r} 0,${-outerR}
                A ${outerR} ${outerR} 0 0 ${showFront ? 1 : 0} 0,${outerR}
                Q ${showFront ? curveDepth : -curveDepth},${r} 0,${r}
                A ${r} ${r} 0 0 ${showFront ? 0 : 1} 0,${-r} Z`}
            fill={color}
            fillOpacity="0.3"
            stroke="none"
          />
          <path 
            d={`M0,${-r} A ${r} ${r} 0 0 ${showFront ? 1 : 0} 0,${r}`}
            fill="none" stroke="#333" strokeWidth="2"
          />
          <path 
            d={`M0,${-innerR} A ${innerR} ${innerR} 0 0 ${showFront ? 1 : 0} 0,${innerR}`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M0,${-outerR} A ${outerR} ${outerR} 0 0 ${showFront ? 1 : 0} 0,${outerR}`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M0,${-innerR} Q ${showFront ? -curveDepth : curveDepth},${-r} 0,${-r} Q ${showFront ? curveDepth : -curveDepth},${-r} 0,${-outerR}`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M0,${innerR} Q ${showFront ? -curveDepth : curveDepth},${r} 0,${r} Q ${showFront ? curveDepth : -curveDepth},${r} 0,${outerR}`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
        </g>
      );
    } else {
      return (
        <g transform={transform}>
          <path 
            d={`M${-innerR},0 A ${innerR} ${innerR} 0 0 ${showFront ? 1 : 0} ${innerR},0 
                Q ${r},${showFront ? -curveDepth : curveDepth} ${r},0 
                A ${r} ${r} 0 0 ${showFront ? 0 : 1} ${-r},0
                Q ${-r},${showFront ? -curveDepth : curveDepth} ${-innerR},0 Z`}
            fill={color}
            fillOpacity="0.4"
            stroke="none"
          />
          <path 
            d={`M${-r},0 Q ${-r},${showFront ? curveDepth : -curveDepth} ${-outerR},0
                A ${outerR} ${outerR} 0 0 ${showFront ? 1 : 0} ${outerR},0
                Q ${r},${showFront ? curveDepth : -curveDepth} ${r},0
                A ${r} ${r} 0 0 ${showFront ? 0 : 1} ${-r},0 Z`}
            fill={color}
            fillOpacity="0.3"
            stroke="none"
          />
          <path 
            d={`M${-r},0 A ${r} ${r} 0 0 ${showFront ? 1 : 0} ${r},0`}
            fill="none" stroke="#333" strokeWidth="2"
          />
          <path 
            d={`M${-innerR},0 A ${innerR} ${innerR} 0 0 ${showFront ? 1 : 0} ${innerR},0`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M${-outerR},0 A ${outerR} ${outerR} 0 0 ${showFront ? 1 : 0} ${outerR},0`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M${-innerR},0 Q ${-r},${showFront ? -curveDepth : curveDepth} ${-r},0 Q ${-r},${showFront ? curveDepth : -curveDepth} ${-outerR},0`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
          <path 
            d={`M${innerR},0 Q ${r},${showFront ? -curveDepth : curveDepth} ${r},0 Q ${r},${showFront ? curveDepth : -curveDepth} ${outerR},0`}
            fill="none" stroke="#333" strokeWidth="1.5"
          />
        </g>
      );
    }
  };
  
  const outerOuterR = outer.r + outer.blade;
  const middleOuterR = middle.r + middle.blade;
  const innerOuterR = inner.r + inner.blade;
  const innerInnerR = inner.r - inner.blade;
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-200 to-blue-100 p-4">
      <h1 className="text-xl font-bold mb-2 text-gray-800">Three-Ring Torus Gimbal</h1>
      <p className="text-sm text-gray-600 mb-4">With harp string frame</p>
      
      <svg viewBox="0 0 500 500" className="w-full max-w-lg bg-white bg-opacity-80 rounded shadow-lg">
        
        <g transform="translate(250, 250)">
          
          <circle cx="0" cy="0" r="3" fill="#666"/>
          
          {/* Outer ring */}
          {renderRing(outer.r, outer.blade, scaleX1, 'vertical', showFront1, '#8899bb')}
          
          <g transform={`scale(${scaleX1}, 1)`}>
            <circle cx="0" cy={-outerOuterR} r="6" fill="#0066cc"/>
            <circle cx="0" cy={outerOuterR} r="6" fill="#0066cc"/>
          </g>
          
          <g transform={`scale(${scaleX1}, 1)`}>
            <circle cx={-outer.r} cy="0" r="5" fill="#00aa44"/>
            <circle cx={outer.r} cy="0" r="5" fill="#00aa44"/>
          </g>
          
          {/* Middle ring */}
          {renderRing(middle.r, middle.blade, scaleY2, 'horizontal', showFront2, '#88bb99')}
          
          <g transform={`scale(1, ${scaleY2})`}>
            <circle cx={-middleOuterR} cy="0" r="5" fill="#00aa44"/>
            <circle cx={middleOuterR} cy="0" r="5" fill="#00aa44"/>
          </g>
          
          <g transform={`scale(1, ${scaleY2})`}>
            <circle cx="0" cy={-middle.r} r="4" fill="#cc0000"/>
            <circle cx="0" cy={middle.r} r="4" fill="#cc0000"/>
          </g>
          
          {/* Inner ring */}
          {renderRing(inner.r, inner.blade, scaleX3, 'vertical', showFront3, '#bb9988')}
          
          {/* Inner ring A pivot points (top and bottom) */}
          <g transform={`scale(${scaleX3}, 1)`}>
            <circle cx="0" cy={-innerOuterR} r="4" fill="#cc0000"/>
            <circle cx="0" cy={innerOuterR} r="4" fill="#cc0000"/>
          </g>
          
          {/* String frame and wires - frame is horizontal, 90° to inner ring's vertical axis */}
          <g>
            {(() => {
              // Frame is wider than tall (horizontal orientation, 90° to inner ring axis)
              // Long dimension is horizontal (left-right), strings run through this
              // Short dimension is vertical
              const fW = 18;  // half-width of frame (long dimension - strings run this way)
              const fH = 6;   // half-height of frame (short dimension)
              
              // Pivot points A (top) and B (bottom) positions
              const pivotA_y = -innerOuterR * scaleX3;
              const pivotB_y = innerOuterR * scaleX3;
              
              // Frame width scales based on inner ring rotation (perpendicular)
              const frameScale = Math.sqrt(1 - scaleX3 * scaleX3) * 0.8 + 0.2;
              
              const c1 = { x: -fW * frameScale, y: -fH }; // top-left
              const c2 = { x: fW * frameScale, y: -fH };  // top-right
              const c3 = { x: fW * frameScale, y: fH };   // bottom-right
              const c4 = { x: -fW * frameScale, y: fH };  // bottom-left
              
              return (
                <g>
                  {/* Wires from corners to pivot points */}
                  {/* Corners 1 and 4 (left side) go to pivot A (top) */}
                  {/* Corners 2 and 3 (right side) go to pivot B (bottom) */}
                  
                  <line x1={c1.x} y1={c1.y} x2={0} y2={pivotA_y} stroke="#555" strokeWidth="1"/>
                  <line x1={c4.x} y1={c4.y} x2={0} y2={pivotA_y} stroke="#555" strokeWidth="1"/>
                  <line x1={c2.x} y1={c2.y} x2={0} y2={pivotB_y} stroke="#555" strokeWidth="1"/>
                  <line x1={c3.x} y1={c3.y} x2={0} y2={pivotB_y} stroke="#555" strokeWidth="1"/>
                  
                  {/* Frame rectangle - horizontal orientation */}
                  <rect 
                    x={c1.x} 
                    y={c1.y} 
                    width={fW * 2 * frameScale} 
                    height={fH * 2} 
                    fill="none" 
                    stroke="#8B4513" 
                    strokeWidth="2"
                  />
                  
                  {/* Strings running through the LONG dimension (horizontally) */}
                  {/* Spaced across the short dimension (vertically) */}
                  {[-0.6, -0.3, 0, 0.3, 0.6].map((offset, i) => (
                    <line 
                      key={i}
                      x1={-fW * frameScale + 2} 
                      y1={offset * fH} 
                      x2={fW * frameScale - 2} 
                      y2={offset * fH} 
                      stroke="#DAA520" 
                      strokeWidth="1"
                    />
                  ))}
                </g>
              );
            })()}
          </g>
          
        </g>
        
        {/* Wind indicator */}
        <g transform="translate(50, 50)">
          <text fontSize="12" fill="#666">Wind</text>
          <path d="M0,15 Q20,15 35,15" fill="none" stroke="#69a" strokeWidth="2"/>
          <path d="M10,20 Q25,22 40,18" fill="none" stroke="#69a" strokeWidth="1.5" opacity="0.7"/>
          <path d="M5,25 Q22,28 38,24" fill="none" stroke="#69a" strokeWidth="1" opacity="0.5"/>
          <polygon points="35,15 28,11 28,19" fill="#69a"/>
        </g>
        
      </svg>
      
      <div className="mt-4 text-sm text-gray-600 space-y-1">
        <p><span className="inline-block w-3 h-3 bg-blue-600 rounded-full mr-2"></span>Outer ring: attached to frame</p>
        <p><span className="inline-block w-3 h-3 bg-green-600 rounded-full mr-2"></span>Middle ring: attached to outer</p>
        <p><span className="inline-block w-3 h-3 bg-red-600 rounded-full mr-2"></span>Inner ring: with string frame (wires to A/B pivots)</p>
      </div>
    </div>
  );
}
