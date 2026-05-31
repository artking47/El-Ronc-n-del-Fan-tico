import React, { useState, useEffect } from 'react';
import { Anchor, Clock, Mail, Send, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function Pronto({ sectionName, icon: Icon, setActiveTab }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  // LVBP Opening Season Date: October 12, 2026 at 7:00 PM (VET)
  const targetDate = new Date('2026-10-12T19:00:00-04:00');
  
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div 
      className="pronto-container"
      style={{
        position: 'relative',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at top, rgba(0, 112, 255, 0.12) 0%, rgba(3, 9, 20, 0.98) 85%)',
        borderRadius: '16px',
        border: '1px solid var(--color-border)',
        padding: '40px 24px',
        overflow: 'hidden',
        textAlign: 'center',
        boxShadow: 'var(--scoreboard-glow)'
      }}
    >
      {/* Jersey Pinstripes in Background */}
      <div 
        className="jersey-pinstripe" 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          opacity: 0.05, 
          pointerEvents: 'none' 
        }} 
      />

      {/* Pulsing Stadium Floodlights Glowing Orbs */}
      <div 
        style={{
          position: 'absolute',
          top: '-50px',
          width: '300px',
          height: '150px',
          background: 'rgba(255, 211, 0, 0.08)',
          filter: 'blur(80px)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}
      />

      {/* Floating Animated Anchor Header */}
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '30px',
          zIndex: 2
        }}
      >
        <div 
          className="stadium-logo-wrapper"
          style={{
            position: 'relative',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-hover) 100%)',
            border: '3px solid var(--color-accent)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 0 20px rgba(255, 211, 0, 0.25)',
            animation: 'pulse 3s infinite ease-in-out'
          }}
        >
          {Icon ? (
            <Icon size={44} style={{ color: 'var(--color-primary)' }} />
          ) : (
            <Anchor size={44} style={{ color: 'var(--color-primary)' }} />
          )}
          
          <div 
            style={{
              position: 'absolute',
              bottom: '-5px',
              right: '-5px',
              background: 'var(--color-accent)',
              color: '#050f21',
              borderRadius: '50%',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--color-surface)'
            }}
          >
            <Clock size={14} strokeWidth={3} />
          </div>
        </div>

        <span 
          className="athletic-skew" 
          style={{ 
            fontSize: '1rem', 
            fontWeight: 900, 
            color: '#050f21', 
            background: 'var(--color-accent)', 
            padding: '4px 16px', 
            borderRadius: '4px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            boxShadow: '0 4px 10px rgba(255, 211, 0, 0.3)'
          }}
        >
          <span className="skew-inner">PRÓXIMAMENTE</span>
        </span>

        <h1 
          style={{ 
            fontSize: '3rem', 
            fontFamily: 'var(--font-display)', 
            letterSpacing: '2px', 
            margin: '10px 0 0 0',
            textTransform: 'uppercase',
            color: 'var(--color-text)',
            textShadow: '0 2px 10px rgba(0, 112, 255, 0.3)'
          }}
        >
          {sectionName}
        </h1>
        <p 
          style={{ 
            maxWidth: '500px', 
            fontSize: '0.95rem', 
            color: 'var(--color-text-muted)', 
            lineHeight: '1.6',
            margin: '0 auto' 
          }}
        >
          Estamos preparando los motores de la Nave. Esta sección está en fase de entrenamiento de pretemporada para brindarte la mejor experiencia con calidad MLB.
        </p>
      </div>

      {/* Stadium Scoreboard Panel */}
      <div 
        className="scoreboard-panel"
        style={{
          width: '100%',
          maxWidth: '550px',
          background: '#040b17',
          border: '2px solid var(--color-border)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '35px',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.5)',
          zIndex: 2
        }}
      >
        {/* Scoreboard Matrix Rows */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px dashed rgba(255,255,255,0.1)',
            paddingBottom: '12px',
            marginBottom: '12px'
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', display: 'block' }}>MÓDULO</span>
            <span style={{ fontFamily: 'var(--font-condensed)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase' }}>
              {sectionName}
            </span>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', display: 'block' }}>ESTADO</span>
            <span style={{ fontFamily: 'var(--font-condensed)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-accent)', textTransform: 'uppercase' }}>
              PREPARANDO NAVE
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', display: 'block' }}>COMPLETO</span>
            <span className="scoreboard-ticker" style={{ fontSize: '1.2rem', color: '#10B981', fontWeight: 700 }}>
              85%
            </span>
          </div>
        </div>

        {/* Real Countdown to Opening Day */}
        <span 
          style={{ 
            fontSize: '0.65rem', 
            color: 'var(--color-text-muted)', 
            textTransform: 'uppercase', 
            display: 'block', 
            letterSpacing: '1px',
            marginBottom: '8px'
          }}
        >
          TIEMPO RESTANTE PARA EL PLAY BALL (LVBP 2026-27)
        </span>
        
        <div className="countdown-box-group">
          {[
            { value: timeLeft.days, label: 'DÍAS' },
            { value: timeLeft.hours, label: 'HORAS' },
            { value: timeLeft.minutes, label: 'MINUTOS' },
            { value: timeLeft.seconds, label: 'SEGUNDOS' }
          ].map((unit, index) => (
            <div 
              key={index}
              className="countdown-box"
            >
              <span 
                className="scoreboard-ticker" 
                style={{ 
                  fontSize: '1.8rem', 
                  color: 'var(--color-accent)', 
                  fontWeight: 900,
                  lineHeight: '1',
                  marginBottom: '2px'
                }}
              >
                {String(unit.value).padStart(2, '0')}
              </span>
              <span 
                style={{ 
                  fontSize: '0.6rem', 
                  color: 'var(--color-text-muted)', 
                  fontWeight: 700 
                }}
              >
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Form */}
      <div 
        style={{
          width: '100%',
          maxWidth: '450px',
          background: 'var(--color-surface)',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid var(--color-border)',
          zIndex: 2,
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        }}
      >
        {submitted ? (
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px',
              color: '#10B981',
              padding: '8px 0'
            }}
          >
            <CheckCircle2 size={36} />
            <h4 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 700, color: 'var(--color-text)' }}>¡Suscripción Exitosa!</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', margin: 0 }}>
              Te enviaremos una notificación cuando este módulo esté completamente operativo.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 4px 0', textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Mail size={16} className="logo-accent" /> ¿Quieres enterarte primero?
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0 0 8px 0' }}>
              Ingresa tu correo electrónico y te notificaremos cuando la Nave lance esta funcionalidad.
            </p>
            <div className="pronto-form-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@ejemplo.com"
                style={{
                  flex: 1,
                  background: 'var(--color-surface-hover)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  color: 'var(--color-text)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
              />
              <button 
                type="submit" 
                className="btn btn-primary athletic-skew"
                style={{
                  padding: '10px 18px',
                  fontSize: '0.85rem'
                }}
              >
                <span className="skew-inner" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800 }}>
                  <span>REGISTRAR</span>
                  <Send size={12} />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Back Button */}
      <button
        onClick={() => setActiveTab('home')}
        style={{
          marginTop: '30px',
          background: 'transparent',
          border: 'none',
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          fontWeight: 600,
          zIndex: 2,
          transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.color = 'var(--color-accent)'}
        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
      >
        <ArrowLeft size={16} /> Volver al Inicio
      </button>

      {/* Keyframes style tag for pulse & shake animations if needed */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(255, 211, 0, 0.25);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 30px rgba(255, 211, 0, 0.45);
          }
        }
      `}} />
    </div>
  );
}
