import React, { useState } from 'react';
import { Tv, Mail, Bell, Shield, Radio, CheckCircle2 } from 'lucide-react';

export default function PartidosEnVivo() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Tv className="section-title-icon" /> Partidos en Vivo (Streaming)
        </h2>
        <span className="badge-live athletic-skew" style={{ background: 'var(--color-accent)', color: '#050f21', border: 'none', padding: '4px 12px', borderRadius: '4px' }}>
          <span className="skew-inner" style={{ fontWeight: 800 }}>Próxima Temporada</span>
        </span>
      </div>

      <div className="card jersey-pinstripe" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--color-border)', borderTop: '4px solid var(--color-primary)', position: 'relative' }}>
        
        {/* Mock Video Player Screen */}
        <div
          style={{
            height: '320px',
            background: 'radial-gradient(circle, #071735 0%, #020712 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '24px',
            position: 'relative',
            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)'
          }}
        >
          {/* Neon Pulse Play Indicator */}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(255,211,0,0.1)',
              border: '2px solid var(--color-accent)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              marginBottom: '20px',
              boxShadow: '0 0 25px rgba(255, 211, 0, 0.4)',
              position: 'relative',
              animation: 'sonarPlay 2s infinite'
            }}
          >
            <Tv size={36} style={{ color: 'var(--color-accent)' }} />
          </div>

          <h3 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '8px', fontFamily: 'var(--font-condensed)', fontWeight: 800 }}>
            Señal de Video en Alta Definición (HD)
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', maxWidth: '400px', lineHeight: 1.5 }}>
            La retransmisión televisiva en vivo del equipo estará habilitada para la postemporada y la venidera campaña 2026-2027.
          </p>

          {/* Overlay Tag */}
          <span className="athletic-skew" style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(3,9,20,0.85)', border: '1px solid var(--color-accent)', padding: '4px 12px', borderRadius: '3px' }}>
            <span className="skew-inner" style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-accent)', letterSpacing: '1px' }}>SEÑAL PRIVADA</span>
          </span>
        </div>

        {/* Informative details & Subscription Form */}
        <div style={{ padding: '32px 24px' }}>
          <div className="grid-2" style={{ gap: '32px', alignItems: 'center' }}>
            
            {/* Context Info */}
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={16} style={{ color: 'var(--color-primary)' }} /> Alianzas de Transmisión
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '14px' }}>
                Estamos concretando acuerdos oficiales con los canales nacionales de la LVBP para integrar las retransmisiones directas de canales autorizados dentro del fan corner sin costes adicionales para los socios del club.
              </p>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                <span style={{ background: 'var(--color-bg)', padding: '4px 10px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>HD 1080p</span>
                <span style={{ background: 'var(--color-bg)', padding: '4px 10px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>Audio Alternativo FM</span>
                <span style={{ background: 'var(--color-bg)', padding: '4px 10px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>Stats Interactivos</span>
              </div>
            </div>

            {/* Newsletter form */}
            <div style={{ background: 'var(--color-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--color-border)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={16} className="logo-accent" /> Activar Alertas de Juego
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: 1.4 }}>
                Suscríbete para recibir notificaciones y correos instantáneos 15 minutos antes de la hora del partido cuando la señal de video esté de vuelta.
              </p>

              {subscribed ? (
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} /> ¡Te has suscrito con éxito a las alertas en vivo!
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="email"
                    className="input"
                    placeholder="Tu correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ flex: 1, fontSize: '0.85rem', padding: '10px 14px' }}
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0 16px', textTransform: 'none', fontSize: '0.8rem' }}>
                    Unirse
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Sonar animation inject */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sonarPlay {
          0% { box-shadow: 0 0 0 0 rgba(0, 112, 255, 0.4); }
          70% { box-shadow: 0 0 0 16px rgba(0, 112, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 112, 255, 0); }
        }
      `}} />
    </div>
  );
}
