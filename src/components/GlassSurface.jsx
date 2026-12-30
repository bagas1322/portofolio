import React, { useCallback, useId, useMemo, useRef, useState } from 'react';
import './GlassSurface.css';

export default function GlassSurface({
  children,
  className = '',
  style,
  borderRadius = 32,
  frost = 10,
  refraction = 1,
  tint = 'auto',
  tintOpacity = 0.62,
  adaptive = true,
  interactive = false,
  followPointer = true,
  as: Component = 'div',
  ...rest
}) {
  const uid = useId().replace(/:/g, '');
  const filterId = `glass-refract-${uid}`;
  const surfaceRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = useCallback(
    (e) => {
      if (!followPointer || !surfaceRef.current) return;
      const rect = surfaceRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPointer({ x, y, active: true });
    },
    [followPointer]
  );

  const handlePointerLeave = useCallback(() => {
    setPointer((prev) => ({ ...prev, active: false }));
  }, []);

  const displacementScale = useMemo(() => {
    const clamped = Math.max(0, Math.min(2.5, Number(refraction) || 0));
    return clamped * 10;
  }, [refraction]);

  const resolvedVars = {
    '--gs-radius': typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
    '--gs-frost': `${frost}px`,
    '--gs-tint': tint === 'auto' ? 'var(--glass-bg)' : tint,
    '--gs-opacity': String(tintOpacity),
    '--gs-pointer-x': `${pointer.x}%`,
    '--gs-pointer-y': `${pointer.y}%`,
    ...style,
  };

  return (
    <Component
      ref={surfaceRef}
      className={[
        'glass-surface',
        adaptive ? 'glass-surface--adaptive' : '',
        interactive ? 'glass-surface--interactive' : '',
        pointer.active ? 'glass-surface--lit' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={resolvedVars}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {displacementScale > 0 && (
        <svg className="glass-surface__defs" aria-hidden="true" focusable="false">
          <defs>
            <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.03"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={displacementScale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}
      <span className="glass-surface__rim" aria-hidden="true" />
      <div className="glass-surface__content">{children}</div>
    </Component>
  );
}
