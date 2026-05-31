import React, { useState } from 'react';
import { Image, Download, CheckCircle, Loader, Anchor } from 'lucide-react';

export default function Wallpapers() {
  const wallpapers = [
    {
      id: 1,
      title: 'La Nave Eléctrica',
      desc: 'El feudo de Valencia bajo las luces del clásico en alta resolución.',
      dimensions: '1920x1080 (PC)',
      gradient: 'linear-gradient(135deg, #002D62 0%, #0066FF 50%, #FFCC00 100%)',
      preview: '/wallpapers/pc_stadium.png' // we will place placeholder/generated image or style fallback
    },
    {
      id: 2,
      title: 'El Ancla de Oro',
      desc: 'Logotipo minimalista adaptado para pantallas móviles.',
      dimensions: '1080x1920 (Móvil)',
      gradient: 'linear-gradient(135deg, #070d19 0%, #002D62 60%, #FFB300 100%)',
      preview: '/wallpapers/mobile_anchor.png'
    },
    {
      id: 3,
      title: 'Magallanes para Todo el Mundo',
      desc: 'La grada valenciana celebrando un Grand Slam decisivo.',
      dimensions: '1920x1080 (PC)',
      gradient: 'linear-gradient(45deg, #0066FF 0%, #00A3FF 100%)',
      preview: '/wallpapers/pc_fans.png'
    },
    {
      id: 4,
      title: '14 Estrellas',
      desc: 'Las coronas de campeones de la LVBP.',
      dimensions: '1080x1920 (Móvil)',
      gradient: 'linear-gradient(225deg, #FFB300 0%, #FFD300 30%, #070d19 100%)',
      preview: '/wallpapers/mobile_stars.png'
    }
  ];

  // Tracking download states per item ID
  const [downloadStates, setDownloadStates] = useState({});

  const handleDownload = (id) => {
    // Set to loading
    setDownloadStates(prev => ({ ...prev, [id]: { status: 'loading', progress: 0 } }));

    // Simulate progress counting
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setDownloadStates(prev => ({
        ...prev,
        [id]: { status: 'loading', progress: currentProgress }
      }));

      if (currentProgress >= 100) {
        clearInterval(interval);
        setDownloadStates(prev => ({
          ...prev,
          [id]: { status: 'success', progress: 100 }
        }));

        // Reset to normal state after 3 seconds
        setTimeout(() => {
          setDownloadStates(prev => {
            const next = { ...prev };
            delete next[id];
            return next;
          });
        }, 3000);
      }
    }, 150);
  };

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Image className="section-title-icon" /> Wallpapers del Equipo
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Fondos de Pantalla Oficiales de Alta Resolución</span>
      </div>

      <div className="grid-2">
        {wallpapers.map((wp) => {
          const download = downloadStates[wp.id];
          return (
            <div key={wp.id} className="card jersey-pinstripe" style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '4px solid var(--color-primary)' }}>
              {/* Wallpaper Canvas Graphic (since we have dark/light gradients) */}
              <div
                style={{
                  height: '200px',
                  background: wp.gradient,
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#FFFFFF',
                  fontSize: '3rem',
                  textShadow: '0 4px 10px rgba(0,0,0,0.5)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid var(--color-border)'
                }}
              >
                <div className="jersey-pinstripe" style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none' }} />
                <Anchor size={48} strokeWidth={1.5} style={{ color: '#FFFFFF', opacity: 0.85, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }} />
                {/* Overlay indicating device aspect ratio */}
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '0.7rem', background: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {wp.dimensions}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '4px', fontFamily: 'var(--font-condensed)', fontWeight: 800 }}>
                  {wp.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '16px' }}>
                  {wp.desc}
                </p>

                {/* Download simulation action bar */}
                {download?.status === 'loading' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Loader size={12} className="logo-accent" style={{ animation: 'spin 1.5s linear infinite' }} />
                        Descargando archivo...
                      </span>
                      <span style={{ fontWeight: 800 }}>{download.progress}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div style={{ height: '6px', background: 'var(--color-bg)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${download.progress}%`,
                          background: 'var(--color-primary)',
                          transition: 'width 0.15s ease'
                        }}
                      />
                    </div>
                  </div>
                ) : download?.status === 'success' ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10B981', fontSize: '0.9rem', fontWeight: 700, background: 'rgba(16, 185, 129, 0.1)', padding: '10px 14px', borderRadius: '8px' }}>
                    <CheckCircle size={16} />
                    ¡Descargado con éxito!
                  </div>
                ) : (
                  <button
                    className="btn btn-electric"
                    onClick={() => handleDownload(wp.id)}
                    style={{ width: '100%' }}
                  >
                    <Download size={14} />
                    Descargar Wallpaper
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Spinner keyframe inject hack */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
