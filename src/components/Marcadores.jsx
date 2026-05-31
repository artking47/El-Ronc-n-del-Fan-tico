import React, { useState } from 'react';
import { Award, Play, RotateCcw, AlertCircle, MapPin } from 'lucide-react';
import { TeamBadge, TeamLogo, getTeamColor, getTeamInitials } from './TeamLogos';

export default function Marcadores() {
  // Recent matches data
  const partidosRecientes = [
    { id: 1, local: 'Leones del Caracas', visitante: 'Navegantes del Magallanes', scoreLocal: 4, scoreVisitante: 6, fecha: 'Ayer', estadio: 'Estadio Monumental Simón Bolívar', finalizado: true },
    { id: 2, local: 'Navegantes del Magallanes', visitante: 'Cardenales de Lara', scoreLocal: 5, scoreVisitante: 2, fecha: 'Hace 3 días', estadio: 'José Bernardo Pérez (Valencia)', finalizado: true },
    { id: 3, local: 'Tiburones de La Guaira', visitante: 'Navegantes del Magallanes', scoreLocal: 7, scoreVisitante: 3, fecha: 'Hace 5 días', estadio: 'Jorge Luis García Carneiro (Macuto)', finalizado: true },
    { id: 4, local: 'Navegantes del Magallanes', visitante: 'Águilas del Zulia', scoreLocal: 8, scoreVisitante: 4, fecha: 'Hace 1 semana', estadio: 'José Bernardo Pérez (Valencia)', finalizado: true },
  ];

  // Live simulator state
  const [inning, setInning] = useState(9);
  const [isTop, setIsTop] = useState(false);
  const [outs, setOuts] = useState(2);
  const [strikes, setStrikes] = useState(2);
  const [balls, setBalls] = useState(3);
  const [scoreMag, setScoreMag] = useState(5);
  const [scoreCar, setScoreCar] = useState(4);
  const [bases, setBases] = useState([true, true, false]);
  const [log, setLog] = useState([
    '¡Entrando al noveno inning en Valencia! Tensión máxima.',
    'Bases llenas con 2 outs.',
    'Al bate: Luis Torrens. Lanzador: Anthony Vizcaya (CCS).',
    'Cuenta completa: 3 bolas, 2 strikes, 2 outs.'
  ]);
  const [gameOver, setGameOver] = useState(false);

  const simulatePlay = () => {
    if (gameOver) return;

    const outcomes = [
      { name: 'Strikeout', msg: '¡Ponchado! Vizcaya saca el strike de oro.', runs: 0, outsInc: 1, resetCount: true },
      { name: 'Ball', msg: '¡Bola! Cuenta se mantiene.', runs: 0, ballInc: 1 },
      { name: 'Foul', msg: 'Foul ball hacia las gradas del jardín izquierdo.', runs: 0, strikeInc: 1 },
      { name: 'Hit', msg: '¡Sencillo impulsor por el jardín central de Luis Torrens!', runs: 1, resetCount: true, baseMove: 'single' },
      { name: 'Home Run', msg: '¡¡¡JONRÓN!!! ¡La mandó a volar por todo el jardín izquierdo! ¡Grand Slam de Luis Torrens!', runs: 4, resetCount: true, baseMove: 'hr' },
      { name: 'Flyout', msg: 'Elevado al jardín derecho... capturado para el tercer out.', runs: 0, outsInc: 1, resetCount: true }
    ];

    const random = Math.floor(Math.random() * outcomes.length);
    const play = outcomes[random];
    let newLog = [play.msg, ...log];

    let newOuts = outs;
    let newStrikes = strikes;
    let newBalls = balls;
    let newScoreMag = scoreMag;
    let newBases = [...bases];

    if (play.outsInc) {
      newOuts += play.outsInc;
      if (newOuts >= 3) {
        newLog = ['¡Termina el partido! Navegantes del Magallanes se lleva la victoria.', ...newLog];
        setGameOver(true);
        newOuts = 3;
      }
    }

    if (play.strikeInc) {
      if (newStrikes < 2) {
        newStrikes += play.strikeInc;
      } else {
        newLog = ['¡Ponchado con foul tip retenido! Tercer out.', ...newLog];
        newOuts += 1;
        newStrikes = 0;
        newBalls = 0;
        if (newOuts >= 3) {
          newLog = ['¡Termina el juego! ¡Victoria Naviera!', ...newLog];
          setGameOver(true);
          newOuts = 3;
        }
      }
    }

    if (play.ballInc) {
      if (newBalls < 3) {
        newBalls += play.ballInc;
      } else {
        newLog = ['¡Base por bolas! Entra carrera de caballito para Magallanes.', ...newLog];
        newScoreMag += 1;
        newBalls = 0;
        newStrikes = 0;
        newBases = [true, true, true];
      }
    }

    if (play.runs > 0) {
      newScoreMag += play.runs;
      if (play.baseMove === 'single') {
        newBases = [true, true, false];
      } else if (play.baseMove === 'hr') {
        newBases = [false, false, false];
      }
    }

    if (play.resetCount) {
      newStrikes = 0;
      newBalls = 0;
    }

    setOuts(newOuts);
    setStrikes(newStrikes);
    setBalls(newBalls);
    setScoreMag(newScoreMag);
    setBases(newBases);
    setLog(newLog.slice(0, 8));
  };

  const resetSimulator = () => {
    setInning(9);
    setOuts(2);
    setStrikes(2);
    setBalls(3);
    setScoreMag(5);
    setScoreCar(4);
    setBases([true, true, false]);
    setGameOver(false);
    setLog([
      'Reiniciando simulación del noveno inning...',
      'Bases llenas con 2 outs.',
      'Al bate: Luis Torrens. Lanzador: Anthony Vizcaya (CCS).',
      'Cuenta completa: 3 bolas, 2 strikes, 2 outs.'
    ]);
  };

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Award className="section-title-icon" /> Marcadores y Resultados
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>LVBP Temporada Regular</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Match Simulator Component */}
        <div className="card jersey-pinstripe" style={{ border: '2px solid var(--color-primary)', borderTop: '4px solid var(--color-accent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <span className="badge-live athletic-skew" style={{ border: 'none', padding: '4px 12px', borderRadius: '4px' }}>
                <span className="skew-inner">En Vivo / Simulador</span>
              </span>
              <span style={{ marginLeft: '12px', fontSize: '0.85rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-condensed)', fontWeight: 600 }}>Estadio José Bernardo Pérez (Valencia)</span>
            </div>
            <div className="scoreboard-ticker" style={{ color: 'var(--color-accent)', fontSize: '1rem', textTransform: 'uppercase' }}>
              Clásico de los Eternos Rivales
            </div>
          </div>

          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            {/* Score Display & Controls */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                
                {/* Caracas (Visitor) Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '12px 18px', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <TeamBadge team="Leones del Caracas" size={38} />
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-condensed)', fontWeight: 700 }}>Leones del Caracas</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Visitante</p>
                    </div>
                  </div>
                  <span style={{ fontSize: '2.8rem', fontFamily: 'var(--font-display)', color: 'var(--color-text-muted)', lineHeight: 1 }}>{scoreCar}</span>
                </div>

                {/* Magallanes (Home) Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,75,187,0.12)', padding: '12px 18px', borderRadius: '8px', border: '1px solid var(--color-primary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <TeamBadge team="Navegantes del Magallanes" size={38} />
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-condensed)', fontWeight: 700, color: 'var(--color-accent)' }}>Navegantes del Magallanes</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-primary)', textTransform: 'uppercase', fontWeight: 600 }}>Home Club</p>
                    </div>
                  </div>
                  <span style={{ fontSize: '2.8rem', fontFamily: 'var(--font-display)', color: 'var(--color-accent)', textShadow: '0 0 12px rgba(255,211,0,0.3)', lineHeight: 1 }}>{scoreMag}</span>
                </div>
              </div>

              {/* Count / Inning status grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', textAlign: 'center', marginBottom: '24px', background: '#030914', padding: '14px 10px', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>Inning</span>
                  <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#FFFFFF', fontFamily: 'var(--font-condensed)' }}>{inning}ª {isTop ? '▼' : '▲'}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>Bolas</span>
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px' }}>
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: balls > i ? '#00FF66' : '#1e2d4a',
                          boxShadow: balls > i ? '0 0 10px #00FF66, 0 0 4px #00FF66' : 'none',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>Strikes</span>
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px' }}>
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: strikes > i ? '#FFCC00' : '#1e2d4a',
                          boxShadow: strikes > i ? '0 0 10px #FFCC00, 0 0 4px #FFCC00' : 'none',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>Outs</span>
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px' }}>
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: outs > i ? '#FF3366' : '#1e2d4a',
                          boxShadow: outs > i ? '0 0 10px #FF3366, 0 0 4px #FF3366' : 'none',
                          border: '1px solid rgba(255,255,255,0.05)'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-electric" 
                  onClick={simulatePlay} 
                  disabled={gameOver}
                  style={{ flex: 1, opacity: gameOver ? 0.5 : 1, cursor: gameOver ? 'not-allowed' : 'pointer' }}
                >
                  <Play size={16} />
                  Siguiente Lanzamiento
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={resetSimulator} 
                  title="Reiniciar Juego"
                >
                  <RotateCcw size={16} />
                  Reiniciar
                </button>
              </div>
            </div>

            {/* Diamond Visual & Logs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', width: '100%' }}>
              {/* Baseball Diamond SVG */}
              <div style={{ position: 'relative', width: '200px', height: '200px', background: 'radial-gradient(circle, #0e3016 0%, #051409 100%)', borderRadius: '16px', border: '2px solid var(--color-border)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8)' }}>
                <svg width="140" height="140" viewBox="0 0 100 100" style={{ transform: 'rotate(45deg)' }}>
                  {/* Field border line */}
                  <rect x="10" y="10" width="80" height="80" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3,3" />
                  
                  {/* Bases lines */}
                  <line x1="50" y1="90" x2="90" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                  <line x1="90" y1="50" x2="50" y2="10" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                  <line x1="50" y1="10" x2="10" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                  <line x1="10" y1="50" x2="50" y2="90" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

                  {/* Pitchers Mound */}
                  <circle cx="50" cy="50" r="5" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <circle cx="50" cy="50" r="1.5" fill="rgba(255,255,255,0.4)" />

                  {/* Home plate */}
                  <polygon points="50,91 54,87 54,84 46,84 46,87" fill="#FFFFFF" style={{ filter: 'drop-shadow(0 0 2px rgba(255,255,255,0.8))' }} />
                  
                  {/* 1st Base */}
                  <rect x="85" y="45" width="10" height="10" transform="rotate(-45 90 50)" fill={bases[0] ? 'var(--color-accent)' : '#1e2d4a'} stroke={bases[0] ? '#FFFFFF' : 'rgba(255,255,255,0.2)'} strokeWidth="1" style={{ filter: bases[0] ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none', transition: 'all 0.3s ease' }} />
                  
                  {/* 2nd Base */}
                  <rect x="45" y="5" width="10" height="10" transform="rotate(-45 50 10)" fill={bases[1] ? 'var(--color-accent)' : '#1e2d4a'} stroke={bases[1] ? '#FFFFFF' : 'rgba(255,255,255,0.2)'} strokeWidth="1" style={{ filter: bases[1] ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none', transition: 'all 0.3s ease' }} />
                  
                  {/* 3rd Base */}
                  <rect x="5" y="45" width="10" height="10" transform="rotate(-45 10 50)" fill={bases[2] ? 'var(--color-accent)' : '#1e2d4a'} stroke={bases[2] ? '#FFFFFF' : 'rgba(255,255,255,0.2)'} strokeWidth="1" style={{ filter: bases[2] ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none', transition: 'all 0.3s ease' }} />
                </svg>
                
                {/* Labels relative to rotation */}
                <span style={{ position: 'absolute', right: '14px', top: '90px', fontSize: '0.75rem', fontFamily: 'var(--font-condensed)', fontWeight: 800, color: bases[0] ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>1B</span>
                <span style={{ position: 'absolute', left: '92px', top: '15px', fontSize: '0.75rem', fontFamily: 'var(--font-condensed)', fontWeight: 800, color: bases[1] ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>2B</span>
                <span style={{ position: 'absolute', left: '14px', top: '90px', fontSize: '0.75rem', fontFamily: 'var(--font-condensed)', fontWeight: 800, color: bases[2] ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>3B</span>
                <span style={{ position: 'absolute', left: '87px', bottom: '12px', fontSize: '0.75rem', fontFamily: 'var(--font-condensed)', fontWeight: 800, color: '#FFFFFF' }}>HP</span>
              </div>

              {/* Feed logs */}
              <div style={{ width: '100%', background: '#030914', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-border)', height: '140px', overflowY: 'auto' }}>
                <h4 style={{ fontSize: '0.8rem', color: 'var(--color-accent)', marginBottom: '8px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-condensed)', fontWeight: 800 }}>
                  <AlertCircle size={12} /> Narración del Partido
                </h4>
                {log.map((item, idx) => (
                  <p key={idx} style={{ fontSize: '0.85rem', color: idx === 0 ? 'var(--color-text)' : 'var(--color-text-muted)', marginBottom: '4px', borderLeft: idx === 0 ? '2px solid var(--color-accent)' : 'none', paddingLeft: idx === 0 ? '8px' : '0', fontWeight: idx === 0 ? 600 : 400 }}>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Match list */}
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', textTransform: 'uppercase' }}>Resultados Recientes</h3>
          <div className="grid-dynamic">
            {partidosRecientes.map((partido) => (
              <div key={partido.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '10px' }}>
                  <span>{partido.fecha}</span>
                  <span>Finalizado</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: partido.scoreLocal > partido.scoreVisitante ? 700 : 400, color: partido.scoreLocal > partido.scoreVisitante ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                      <TeamBadge team={partido.local} size={32} />
                      <span>{partido.local}</span>
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '1.25rem' }}>{partido.scoreLocal}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: partido.scoreVisitante > partido.scoreLocal ? 700 : 400, color: partido.scoreVisitante > partido.scoreLocal ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                      <TeamBadge team={partido.visitante} size={32} />
                      <span>{partido.visitante}</span>
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '1.25rem' }}>{partido.scoreVisitante}</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={12} style={{ color: 'var(--color-primary)' }} />
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{partido.estadio}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
