import React, { useState, useEffect, useRef } from 'react';
import { Radio, Play, Pause, Volume2, VolumeX, ListMusic, Headset, Share2, Anchor, Mic } from 'lucide-react';

export default function EmisoraRadio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [streamTime, setStreamTime] = useState(0);
  const [currentShow, setCurrentShow] = useState('Antesala Turca: Análisis y Entrevistas pre-juego');
  const [locutores, setLocutores] = useState('Carlos Feo y Giner García');

  // Ref to track interval
  const timerRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStreamTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Format time (HH:MM:SS)
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [
      hrs > 0 ? String(hrs).padStart(2, '0') : null,
      String(mins).padStart(2, '0'),
      String(secs).padStart(2, '0')
    ].filter(Boolean).join(':');
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const shareStation = () => {
    alert('¡Enlace de transmisión copiado al portapapeles! Comparte la pasión naviera.');
  };

  const programacion = [
    { hora: '08:00 AM', titulo: 'Magallanes Informativo', host: 'Prensa Oficial' },
    { hora: '12:00 PM', titulo: 'La Voz del Fanático', host: 'Carlos Feo' },
    { hora: '04:00 PM', titulo: 'Recordando Leyendas', host: 'Eduardo Acosta' },
    { hora: '06:30 PM', titulo: 'Antesala Turca', host: 'Carlos Feo y Giner García' },
    { hora: '07:00 PM', titulo: 'Transmisión del Juego en Vivo', host: 'Cuerpo Técnico y Narradores' }
  ];

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Radio className="section-title-icon" /> Emisora Oficial de la Nave
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Magallanes Center Radio 102.1 FM</span>
      </div>

      <div className="grid-2">
        {/* Main Audio Player Controller */}
        <div className="card jersey-pinstripe" style={{ display: 'flex', flexDirection: 'column', justifyItems: 'center', alignItems: 'center', padding: '40px 24px', borderTop: '4px solid var(--color-primary)' }}>
          
          {/* ON AIR glowing sign */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: isPlaying ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${isPlaying ? '#EF4444' : 'var(--color-border)'}`,
              padding: '4px 12px',
              borderRadius: '4px',
              color: isPlaying ? '#EF4444' : 'var(--color-text-muted)',
              fontSize: '0.8rem',
              fontWeight: 800,
              fontFamily: 'var(--font-condensed)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
              boxShadow: isPlaying ? '0 0 10px rgba(239, 68, 68, 0.3)' : 'none',
              marginBottom: '20px'
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: isPlaying ? '#EF4444' : '#64748B',
                animation: isPlaying ? 'pulse-live 1.5s infinite' : 'none'
              }}
            />
            ON AIR
          </div>

          {/* Circular Vinyl / Album art element */}
          <div
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--color-primary) 0%, #030914 100%)',
              border: '6px solid var(--color-border)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              boxShadow: 'var(--shadow-xl), 0 0 20px rgba(0,75,187,0.2)',
              position: 'relative',
              marginBottom: '24px',
              animation: isPlaying ? 'rotateVinyl 10s linear infinite' : 'none'
            }}
          >
            {/* Center anchor logo */}
            <Anchor size={48} strokeWidth={1.5} style={{ color: 'var(--color-accent)', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
          </div>

          <div style={{ textAlign: 'center', marginBottom: '24px', width: '100%' }}>
            <h3 style={{ fontSize: '1.5rem', marginTop: '4px', marginBottom: '8px', fontFamily: 'var(--font-condensed)', fontWeight: 800 }}>
              {currentShow}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', fontWeight: 500 }}><Mic size={14} className="logo-accent" /> Con: {locutores}</span>
            </p>
          </div>

          {/* Time & Equalizer */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '24px', background: '#030914', padding: '12px 24px', borderRadius: '8px', border: '1px solid var(--color-border)', width: '100%', maxWidth: '240px' }}>
            <span className="scoreboard-ticker" style={{ fontSize: '1.15rem', color: isPlaying ? 'var(--color-accent)' : 'var(--color-text-muted)', letterSpacing: '1px' }}>
              {isPlaying ? formatTime(streamTime) : 'OFFLINE'}
            </span>
            
            {/* Equalizer animation */}
            <div className={`wave-container ${isPlaying ? 'playing' : ''}`} style={{ marginTop: '4px' }}>
              <div className="wave-bar" style={{ backgroundColor: 'var(--color-accent)', boxShadow: isPlaying ? '0 0 8px var(--color-accent)' : 'none' }} />
              <div className="wave-bar" style={{ backgroundColor: 'var(--color-primary)', boxShadow: isPlaying ? '0 0 8px var(--color-primary)' : 'none' }} />
              <div className="wave-bar" style={{ backgroundColor: '#EF4444', boxShadow: isPlaying ? '0 0 8px #EF4444' : 'none' }} />
              <div className="wave-bar" style={{ backgroundColor: 'var(--color-primary)', boxShadow: isPlaying ? '0 0 8px var(--color-primary)' : 'none' }} />
              <div className="wave-bar" style={{ backgroundColor: 'var(--color-accent)', boxShadow: isPlaying ? '0 0 8px var(--color-accent)' : 'none' }} />
            </div>
          </div>

          {/* Main buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '24px' }}>
            <button className="btn-secondary" style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={shareStation}>
              <Share2 size={16} />
            </button>

            <button
              className="btn btn-primary"
              onClick={handlePlayToggle}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxShadow: '0 8px 20px rgba(255, 204, 0, 0.4)'
              }}
            >
              {isPlaying ? <Pause size={28} /> : <Play size={28} style={{ marginLeft: '4px' }} />}
            </button>

            <button 
              className="btn-secondary" 
              style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', color: isMuted ? '#EF4444' : 'var(--color-text)' }}
              onClick={handleMuteToggle}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>

          {/* Volume Slider Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', maxWidth: '220px' }}>
            <Volume2 size={14} style={{ color: 'var(--color-text-muted)' }} />
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseInt(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              style={{
                flex: 1,
                height: '4px',
                background: 'var(--color-border)',
                borderRadius: '2px',
                cursor: 'pointer',
                accentColor: 'var(--color-primary)'
              }}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', width: '24px', textAlign: 'right' }}>
              {isMuted ? 0 : volume}%
            </span>
          </div>

        </div>

        {/* Schedule of Shows */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ListMusic size={18} className="logo-accent" /> Programación de Hoy
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {programacion.map((prog, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '12px 16px',
                  background: 'var(--color-bg)',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border)',
                  alignItems: 'center'
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--color-primary)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                  {prog.hora}
                </div>
                <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: '16px' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{prog.titulo}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                    Hosts: {prog.host}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', background: 'rgba(0,112,255,0.06)', borderRadius: '12px', border: '1px dashed var(--color-primary)' }}>
            <Headset size={28} style={{ color: 'var(--color-primary)' }} />
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
              ¿Problemas con la sintonía? Contáctanos a través de <b>soporte@magallanesbbc.com.ve</b> para reportar fallas del stream.
            </p>
          </div>
        </div>
      </div>

      {/* CSS Rotate animation injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes rotateVinyl {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
