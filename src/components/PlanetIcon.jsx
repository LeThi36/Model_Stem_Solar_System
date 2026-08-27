import React from 'react';

export default function PlanetIcon({ planet, size = 36 }) {
  const { id, color, emissive } = planet;

  const style = {
    width: size,
    height: size,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  // Render SVG or stylized HTML based on planet ID
  const renderContent = () => {
    switch (id) {
      case 'mercury':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #d0c8bc, #60584c)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.6), 0 0 6px rgba(208,200,188,0.2)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Craters */}
            <div style={{ position: 'absolute', top: '25%', left: '30%', width: size * 0.2, height: size * 0.2, borderRadius: '50%', background: 'rgba(0,0,0,0.2)' }} />
            <div style={{ position: 'absolute', top: '55%', left: '50%', width: size * 0.25, height: size * 0.25, borderRadius: '50%', background: 'rgba(0,0,0,0.25)' }} />
          </div>
        );

      case 'venus':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #fceabb, #c8963e)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.5), 0 0 8px rgba(240,208,128,0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Swirls */}
            <div style={{ position: 'absolute', top: '30%', left: '-10%', width: '120%', height: '20%', background: 'rgba(255,255,255,0.25)', transform: 'rotate(-10deg)' }} />
            <div style={{ position: 'absolute', top: '60%', left: '-10%', width: '120%', height: '15%', background: 'rgba(180,120,40,0.2)', transform: 'rotate(-10deg)' }} />
          </div>
        );

      case 'earth':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #4fa3f7, #0d3880)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.6), 0 0 10px rgba(79,163,247,0.4)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Green landmasses */}
            <div style={{ position: 'absolute', top: '20%', left: '15%', width: size * 0.45, height: size * 0.35, borderRadius: '40%', background: '#48a050' }} />
            <div style={{ position: 'absolute', top: '50%', left: '45%', width: size * 0.4, height: size * 0.4, borderRadius: '50%', background: '#388840' }} />
            <div style={{ position: 'absolute', top: '15%', left: '60%', width: size * 0.3, height: size * 0.25, borderRadius: '40%', background: '#48a050' }} />
            {/* White clouds */}
            <div style={{ position: 'absolute', top: '35%', left: '5%', width: '90%', height: '12%', background: 'rgba(255,255,255,0.4)', borderRadius: '10px' }} />
          </div>
        );

      case 'mars':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #f87153, #7a1c08)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.6), 0 0 8px rgba(248,113,83,0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Dark terrain spots */}
            <div style={{ position: 'absolute', top: '40%', left: '20%', width: size * 0.5, height: size * 0.3, borderRadius: '40%', background: 'rgba(80,10,0,0.35)' }} />
          </div>
        );

      case 'jupiter':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `linear-gradient(180deg, #d8b084 0%, #a86c3e 20%, #e4c49c 35%, #9e5a2b 55%, #be8854 80%, #864820 100%)`,
              boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.6), 0 0 10px rgba(228,196,156,0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Great Red Spot */}
            <div style={{ position: 'absolute', top: '55%', left: '60%', width: size * 0.28, height: size * 0.2, borderRadius: '50%', background: '#c04828', boxShadow: '0 0 3px #801800' }} />
          </div>
        );

      case 'saturn':
        return (
          <div style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Saturn Ring (Tilted Oval) */}
            <div
              style={{
                position: 'absolute',
                width: size * 1.55,
                height: size * 0.5,
                borderRadius: '50%',
                border: `${Math.max(2, size * 0.08)}px solid #e0c888`,
                boxShadow: '0 0 6px rgba(224,200,136,0.5)',
                transform: 'rotate(-22deg)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />
            {/* Saturn Sphere */}
            <div
              className="planet-preview-sphere"
              style={{
                width: size * 0.82,
                height: size * 0.82,
                borderRadius: '50%',
                background: `linear-gradient(180deg, #f0d888 0%, #c8a25c 50%, #edd298 100%)`,
                boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.5)',
                position: 'relative',
                zIndex: 2,
              }}
            />
          </div>
        );

      case 'uranus':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #a5f3fc, #086878)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.5), 0 0 10px rgba(165,243,252,0.4)',
              position: 'relative',
            }}
          >
            {/* Faint Ring */}
            <div
              style={{
                position: 'absolute',
                inset: -2,
                borderRadius: '50%',
                border: '1px solid rgba(165,243,252,0.3)',
              }}
            />
          </div>
        );

      case 'neptune':
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, #60a5fa, #1e3a8a)`,
              boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.6), 0 0 12px rgba(96,165,250,0.45)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Storm streak */}
            <div style={{ position: 'absolute', top: '45%', left: '20%', width: '60%', height: '15%', background: 'rgba(255,255,255,0.4)', borderRadius: '50%', transform: 'rotate(-15deg)' }} />
          </div>
        );

      default:
        return (
          <div
            className="planet-preview-sphere"
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, ${color}, ${emissive || '#111'})`,
            }}
          />
        );
    }
  };

  return <div style={style}>{renderContent()}</div>;
}
