import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import torrensImg from './assets/torrens.jpg';
import Marcadores from './components/Marcadores';
import Calendario from './components/Calendario';
import Entradas from './components/Entradas';
import TablaPosiciones from './components/TablaPosiciones';
import Noticias from './components/Noticias';
import Wallpapers from './components/Wallpapers';
import EmisoraRadio from './components/EmisoraRadio';
import PartidosEnVivo from './components/PartidosEnVivo';
import Pronto from './components/Pronto';
import { TeamLogo, TeamBadge, TeamIcon, getTeamColor } from './components/TeamLogos';
import { Shield, Radio, Award, Trophy, ArrowRight, Star, Calendar, Ticket, FileText, ChevronRight, MapPin, Anchor, Crown, Image, Tv, Lock } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [activeTab, setActiveTab] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Slide rotation effect
  useEffect(() => {
    if (activeTab !== 'home') return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeTab]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'marcadores':
        return <Pronto sectionName="Marcadores y Centro de Partidos" icon={Award} setActiveTab={setActiveTab} />;
      case 'calendario':
        return <Calendario setActiveTab={setActiveTab} />;
      case 'entradas':
        return <Pronto sectionName="Venta de Entradas" icon={Ticket} setActiveTab={setActiveTab} />;
      case 'posiciones':
        return <TablaPosiciones />;
      case 'noticias':
        return <Noticias />;
      case 'wallpapers':
        return <Pronto sectionName="Wallpapers Oficiales" icon={Image} setActiveTab={setActiveTab} />;
      case 'radio':
        return <Pronto sectionName="Emisora Radial Magallanes" icon={Radio} setActiveTab={setActiveTab} />;
      case 'vivo':
        return <Pronto sectionName="Transmisiones En Vivo" icon={Tv} setActiveTab={setActiveTab} />;
      case 'home':
      default:
        return renderHome();
    }
  };

  const renderHome = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* Big News Slider */}
        <div className="news-slider">
          
          {/* Slide 1 */}
          <div className={`news-slide ${currentSlide === 0 ? 'active' : ''}`} style={{ 
            backgroundImage: `linear-gradient(to right, rgba(0, 26, 61, 0.95) 0%, rgba(0, 75, 187, 0.7) 60%, rgba(0, 26, 61, 0.3) 100%), url(${torrensImg})`, 
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
            position: 'relative' 
          }}>
            <div className="jersey-pinstripe" style={{ position: 'absolute', inset: 0, opacity: 0.12, pointerEvents: 'none' }} />
            <div className="news-slide-overlay" style={{ position: 'relative', zIndex: 2 }}>
              <span className="news-slide-tag">Roster Destacado</span>
              <h2 className="news-slide-title">Luis Torrens lidera la Nave</h2>
              <p className="news-slide-desc">El receptor grandeliga brilla tanto a la ofensiva como dirigiendo a los lanzadores para asegurar victorias clave de Magallanes.</p>
              <div className="slide-btn-group">
                <button className="btn btn-primary" onClick={() => setActiveTab('noticias')}>Leer Reportaje</button>
                <button className="btn btn-secondary" style={{ color: '#FFFFFF', borderColor: '#FFFFFF' }} onClick={() => setActiveTab('radio')}>Sintonizar Análisis</button>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className={`news-slide ${currentSlide === 1 ? 'active' : ''}`} style={{ background: 'linear-gradient(135deg, #004BBB 0%, #0088FF 100%)', position: 'relative' }}>
            <div className="jersey-pinstripe" style={{ position: 'absolute', inset: 0, opacity: 0.12, pointerEvents: 'none' }} />
            <div className="news-slide-overlay" style={{ position: 'relative', zIndex: 2 }}>
              <span className="news-slide-tag">Eternos Rivales</span>
              <h2 className="news-slide-title">¡Llenazo y Victoria en Valencia!</h2>
              <p className="news-slide-desc">Magallanes dominó a Leones del Caracas 6 carreras por 4 ante un José Bernardo Pérez repleto y vibrante.</p>
              <div className="slide-btn-group">
                <button className="btn btn-primary" onClick={() => setActiveTab('marcadores')}>Centro de Partidos</button>
                <button className="btn btn-secondary" style={{ color: '#FFFFFF', borderColor: '#FFFFFF' }} onClick={() => setActiveTab('noticias')}>Ver Galería</button>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className={`news-slide ${currentSlide === 2 ? 'active' : ''}`} style={{ background: 'linear-gradient(135deg, #030914 0%, #0B1629 100%)', position: 'relative' }}>
            <div className="jersey-pinstripe" style={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none' }} />
            <div className="news-slide-overlay" style={{ position: 'relative', zIndex: 2 }}>
              <span className="news-slide-tag">Pitcheo de la Nave</span>
              <h2 className="news-slide-title">Yohander calienta el brazo</h2>
              <p className="news-slide-desc">El zurdo estelar Yohander Méndez prepara su brazo para la apertura crucial de este sábado frente a Cardenales de Lara.</p>
              <div className="slide-btn-group">
                <button className="btn btn-primary" onClick={() => setActiveTab('calendario')}>Calendario de Aperturas</button>
                <button className="btn btn-secondary" style={{ color: '#FFFFFF', borderColor: '#FFFFFF' }} onClick={() => setActiveTab('entradas')}>Adquirir Boleto</button>
              </div>
            </div>
          </div>

          {/* Slide Dot Indicators */}
          <div className="slider-controls">
            <button className={`slider-dot ${currentSlide === 0 ? 'active' : ''}`} onClick={() => setCurrentSlide(0)} aria-label="Slide 1" />
            <button className={`slider-dot ${currentSlide === 1 ? 'active' : ''}`} onClick={() => setCurrentSlide(1)} aria-label="Slide 2" />
            <button className={`slider-dot ${currentSlide === 2 ? 'active' : ''}`} onClick={() => setCurrentSlide(2)} aria-label="Slide 3" />
          </div>

        </div>

        {/* Section 1: Juegos (Último y Próximo) */}
        <div>
          <h2 style={{ fontSize: '1.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, marginBottom: '20px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award className="logo-accent" /> Partidos Clave
          </h2>
          <div className="grid-2">
            
            {/* Último Resultado */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                  <span>Último Resultado (Ayer)</span>
                  <span style={{ fontWeight: 800, color: 'var(--color-accent)' }}>FINALIZADO</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', margin: '20px 0' }}>
                  <div style={{ textAlign: 'center' }}>
                    <TeamLogo team="Navegantes del Magallanes" size={52} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginTop: '8px' }}>Magallanes</span>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--color-primary)' }}>6</span>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>-</span>
                    <span style={{ fontSize: '2.2rem', fontWeight: 900 }}>4</span>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <TeamLogo team="Leones del Caracas" size={52} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-muted)', display: 'block', marginTop: '8px' }}>Caracas</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'center', marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <MapPin size={12} className="logo-accent" /> Monumental Simón Bolívar | P: Yohander Méndez (W)
                </p>
              </div>
              <button className="btn btn-secondary" onClick={() => setActiveTab('marcadores')} style={{ width: '100%' }}>
                Ver Detalles y Estadísticas
              </button>
            </div>

            {/* Próximo Encuentro */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '4px solid var(--color-primary)' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                  <span>Próximo Partido</span>
                  <span style={{ fontWeight: 800, color: 'var(--color-primary)' }}>HOME CLUB</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', margin: '20px 0' }}>
                  <div style={{ textAlign: 'center' }}>
                    <TeamLogo team="Navegantes del Magallanes" size={52} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginTop: '8px' }}>Magallanes</span>
                  </div>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-muted)' }}>VS</span>
                  <div style={{ textAlign: 'center' }}>
                    <TeamLogo team="Cardenales de Lara" size={52} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginTop: '8px' }}>Lara</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem', color: 'var(--color-text-muted)', alignItems: 'center', marginBottom: '14px' }}>
                  <span style={{ fontWeight: 700, color: 'var(--color-text)' }}>Sábado, 03 de Octubre - 7:00 PM</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} className="logo-accent" /> José Bernardo Pérez (Valencia)</span>
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => setActiveTab('entradas')} style={{ width: '100%' }}>
                <Ticket size={14} /> Adquirir Entradas
              </button>
            </div>

          </div>
        </div>

        {/* Section 2: Noticias Destacadas y Tabla Resumida */}
        <div className="grid-2" style={{ gap: '24px' }}>
          
          {/* Noticias Destacadas */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileText className="logo-accent" /> Noticias Destacadas
              </h2>
              <button className="nav-item active" onClick={() => setActiveTab('noticias')} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                Ver Más <ChevronRight size={14} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="card" onClick={() => setActiveTab('noticias')} style={{ display: 'flex', gap: '16px', padding: '16px', cursor: 'pointer' }}>
                <div style={{ minWidth: '80px', height: '80px', borderRadius: '12px', background: 'linear-gradient(135deg, #002D62, #0066FF)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#FFF' }}>
                  <Anchor size={28} strokeWidth={2} />
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-primary)', fontWeight: 800, textTransform: 'uppercase' }}>ROSTER</span>
                  <h4 style={{ fontSize: '0.95rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, margin: '2px 0 6px 0', lineHeight: 1.3 }}>
                    Luis Torrens brilla en la receptoría del Magallanes
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.4 }}>
                    El grandeliga venezolano ha sido clave tanto a la ofensiva como manejando el cuerpo de lanzadores...
                  </p>
                </div>
              </div>

              <div className="card" onClick={() => setActiveTab('noticias')} style={{ display: 'flex', gap: '16px', padding: '16px', cursor: 'pointer' }}>
                <div style={{ minWidth: '80px', height: '80px', borderRadius: '12px', background: 'linear-gradient(135deg, #0066FF, #00A3FF)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#FFF' }}>
                  <Crown size={28} strokeWidth={2} />
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-primary)', fontWeight: 800, textTransform: 'uppercase' }}>LVBP</span>
                  <h4 style={{ fontSize: '0.95rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, margin: '2px 0 6px 0', lineHeight: 1.3 }}>
                    Clásico de Eternos Rivales se queda en Valencia
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.4 }}>
                    Ante más de 15,000 almas en el José Bernardo Pérez, la nave dominó a los melenudos 6-4...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabla de Posiciones Resumida */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Trophy className="logo-accent" /> Posiciones (Top 4)
              </h2>
              <button className="nav-item active" onClick={() => setActiveTab('posiciones')} style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                Ver Completa <ChevronRight size={14} />
              </button>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
              <div className="home-table-row header">
                <span className="col-pos">Pos</span>
                <span className="col-team">Equipo</span>
                <span className="col-jg">JG</span>
                <span className="col-jp">JP</span>
                <span className="col-jv">JV</span>
              </div>

              {[
                { pos: 1, team: 'Magallanes', fullName: 'Navegantes del Magallanes', jg: 21, jp: 11, jv: '-', isMag: true },
                { pos: 2, team: 'Cardenales', fullName: 'Cardenales de Lara', jg: 19, jp: 13, jv: '2.0' },
                { pos: 3, team: 'Tiburones', fullName: 'Tiburones de La Guaira', jg: 18, jp: 14, jv: '3.0' },
                { pos: 4, team: 'Leones', fullName: 'Leones del Caracas', jg: 17, jp: 14, jv: '3.5' }
              ].map((item) => (
                <div
                  key={item.pos}
                  className="home-table-row"
                  style={{
                    fontWeight: item.isMag ? 700 : 400,
                    background: item.isMag ? 'rgba(0,112,255,0.08)' : 'transparent'
                  }}
                >
                  <span className="col-pos" style={{ fontWeight: 800, color: item.isMag ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{item.pos}</span>
                  <span className="col-team">
                    <TeamIcon team={item.fullName || item.team} size={16} />
                    <span style={{ color: item.isMag ? 'var(--color-primary)' : 'var(--color-text)' }}>{item.team}</span>
                  </span>
                  <span className="col-jg" style={{ color: '#10B981', fontWeight: 600 }}>{item.jg}</span>
                  <span className="col-jp" style={{ color: '#EF4444', fontWeight: 600 }}>{item.jp}</span>
                  <span className="col-jv" style={{ fontWeight: 600 }}>{item.jv}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* History / Stars Section */}
        <div className="grid-2" style={{ alignItems: 'center', gap: '40px', marginTop: '20px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Shield size={24} style={{ color: 'var(--color-primary)' }} /> Orgullo e Historia Turca
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '16px' }}>
              Fundado en 1917, los Navegantes del Magallanes es el club deportivo más antiguo de Venezuela con una trayectoria repleta de gloria, leyendas inmortales y títulos memorables. Su último campeonato fue obtenido en la temporada 2025-2026.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '20px' }}>
              Nuestra fanaticada representa el corazón y el alma de Carabobo y de toda Venezuela, acompañando al equipo en las buenas y en las malas al grito de <b>¡Magallanes para todo el mundo!</b>
            </p>
            <hr className="stitch-separator" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', maxWidth: '100%' }}>
                {Array.from({ length: 14 }).map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-accent)" stroke="var(--color-accent)" title={`Campeonato ${i + 1}`} />
                ))}
              </div>
              <span className="scoreboard-ticker" style={{ fontSize: '0.9rem', color: 'var(--color-accent)', marginLeft: '8px', textTransform: 'uppercase' }}>
                14 Campeonatos Nacionales
              </span>
            </div>
          </div>

          <div
            className="card jersey-pinstripe"
            style={{
              textAlign: 'center',
              padding: '32px',
              borderTop: '4px solid var(--color-accent)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '18px', background: 'linear-gradient(145deg, rgba(255,211,0,0.15), rgba(255,211,0,0.05))', border: '2px solid rgba(255,211,0,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-accent)' }}>
                <Trophy size={36} strokeWidth={1.5} />
              </div>
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>
              La Corona número 15 está cerca
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '24px' }}>
              Acompaña a la nave en cada paso del Round Robin y la Serie Final apoyando con tu pasión desde el estadio o escuchando la señal oficial de la emisora.
            </p>
            <button className="btn btn-electric" onClick={() => setActiveTab('calendario')}>
              Calendario de Juegos
            </button>
          </div>
        </div>

      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="app-container" style={{ flex: 1 }}>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--color-border)',
          padding: '24px',
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'var(--color-text-muted)',
          marginTop: '60px',
          background: 'var(--color-surface)',
          marginBottom: '50px' /* space for bottom nav on mobile */
        }}
      >
        <p style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '6px', lineHeight: '1.6' }}>
          <Anchor size={14} className="logo-accent" />
          <span>Navegantes del Magallanes BBC</span>
          <span>•</span>
          <span>El Rincón del Fanático © {new Date().getFullYear()}</span>
        </p>
        <p style={{ marginTop: '4px', fontSize: '0.75rem', opacity: 0.8 }}>
          Diseñado para la fanaticada turca más apasionada del béisbol venezolano.
        </p>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <div className="mobile-bottom-nav">
        <button className={`mobile-nav-btn ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Shield size={20} />
          <span>Inicio</span>
        </button>
        <button className={`mobile-nav-btn ${activeTab === 'marcadores' ? 'active' : ''}`} onClick={() => setActiveTab('marcadores')} style={{ opacity: 0.8, position: 'relative' }}>
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <Award size={20} />
            <Lock size={9} style={{ position: 'absolute', top: '-4px', right: '-6px', color: 'var(--color-accent)' }} />
          </div>
          <span>Partidos</span>
        </button>
        <button className={`mobile-nav-btn ${activeTab === 'entradas' ? 'active' : ''}`} onClick={() => setActiveTab('entradas')} style={{ opacity: 0.8, position: 'relative' }}>
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <Ticket size={20} />
            <Lock size={9} style={{ position: 'absolute', top: '-4px', right: '-6px', color: 'var(--color-accent)' }} />
          </div>
          <span>Entradas</span>
        </button>
        <button className={`mobile-nav-btn ${activeTab === 'posiciones' ? 'active' : ''}`} onClick={() => setActiveTab('posiciones')}>
          <Trophy size={20} />
          <span>Posiciones</span>
        </button>
        <button className={`mobile-nav-btn ${activeTab === 'radio' ? 'active' : ''}`} onClick={() => setActiveTab('radio')} style={{ opacity: 0.8, position: 'relative' }}>
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <Radio size={20} />
            <Lock size={9} style={{ position: 'absolute', top: '-4px', right: '-6px', color: 'var(--color-accent)' }} />
          </div>
          <span>Radio</span>
        </button>
      </div>

    </div>
  );
}
