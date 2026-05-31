import React from 'react';
import { Trophy, ArrowUp, ArrowDown } from 'lucide-react';
import { TeamBadge, TeamIcon } from './TeamLogos';

export default function TablaPosiciones() {
  const standings = [
    { pos: 1, team: 'Navegantes del Magallanes', jj: 32, jg: 21, jp: 11, avg: '.656', jv: '-', racha: '3G', rachaTipo: 'win' },
    { pos: 2, team: 'Cardenales de Lara', jj: 32, jg: 19, jp: 13, avg: '.594', jv: '2.0', racha: '1G', rachaTipo: 'win' },
    { pos: 3, team: 'Tiburones de La Guaira', jj: 32, jg: 18, jp: 14, avg: '.563', jv: '3.0', racha: '2P', rachaTipo: 'lose' },
    { pos: 4, team: 'Leones del Caracas', jj: 31, jg: 17, jp: 14, avg: '.548', jv: '3.5', racha: '1P', rachaTipo: 'lose' },
    { pos: 5, team: 'Tigres de Aragua', jj: 32, jg: 15, jp: 17, avg: '.469', jv: '6.0', racha: '2G', rachaTipo: 'win' },
    { pos: 6, team: 'Bravos de Margarita', jj: 31, jg: 14, jp: 17, avg: '.452', jv: '6.5', racha: '1G', rachaTipo: 'win' },
    { pos: 7, team: 'Águilas del Zulia', jj: 32, jg: 13, jp: 19, avg: '.406', jv: '8.0', racha: '4P', rachaTipo: 'lose' },
    { pos: 8, team: 'Caribes de Anzoátegui', jj: 32, jg: 10, jp: 22, avg: '.313', jv: '11.0', racha: '2P', rachaTipo: 'lose' },
  ];

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Trophy className="section-title-icon" /> Tabla de Posiciones LVBP
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Actualizado hace instantes</span>
      </div>

      <div className="card" style={{ padding: '0', border: '1px solid var(--color-border)' }}>
        <table className="standings-table">
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)', background: 'var(--color-surface-hover)' }}>
              <th className="col-pos">Pos</th>
              <th className="col-team">Equipo</th>
              <th className="col-jj">JJ</th>
              <th className="col-jg">JG</th>
              <th className="col-jp">JP</th>
              <th className="col-avg">AVG</th>
              <th className="col-jv">JV</th>
              <th className="col-racha">Racha</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((team) => {
              const isMagallanes = team.team === 'Navegantes del Magallanes';
              return (
                <tr
                  key={team.pos}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                    background: isMagallanes ? 'rgba(0, 112, 255, 0.08)' : 'transparent',
                    fontWeight: isMagallanes ? 700 : 400,
                  }}
                >
                  <td className="col-pos" style={{ color: isMagallanes ? 'var(--color-primary)' : 'var(--color-text-muted)', fontSize: '1rem', fontWeight: 800 }}>
                    {team.pos}
                  </td>
                  <td className="col-team">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <TeamBadge team={team.team} size={28} />
                      <span style={{ color: isMagallanes ? 'var(--color-primary)' : 'var(--color-text)' }}>
                        {team.team}
                      </span>
                      {isMagallanes && (
                        <span style={{ fontSize: '0.65rem', background: 'var(--color-accent)', color: '#070d19', padding: '1px 6px', borderRadius: '4px', fontWeight: 800, marginLeft: '6px', textTransform: 'uppercase' }}>
                          Líder
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="col-jj" style={{ textAlign: 'center' }}>{team.jj}</td>
                  <td className="col-jg" style={{ textAlign: 'center', color: '#10B981', fontWeight: 600 }}>{team.jg}</td>
                  <td className="col-jp" style={{ textAlign: 'center', color: '#EF4444', fontWeight: 600 }}>{team.jp}</td>
                  <td className="col-avg" style={{ textAlign: 'center', fontFamily: 'monospace' }}>{team.avg}</td>
                  <td className="col-jv" style={{ textAlign: 'center', fontWeight: 600 }}>{team.jv}</td>
                  <td className="col-racha" style={{ textAlign: 'center' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '2px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: team.rachaTipo === 'win' ? '#10B981' : '#EF4444',
                        background: team.rachaTipo === 'win' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                      }}
                    >
                      {team.rachaTipo === 'win' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                      {team.racha}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: 1, minWidth: '250px', padding: '16px' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Récord de Local</h4>
          <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>12 - 4</p>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Dominando en el José Bernardo Pérez</span>
        </div>
        <div className="card" style={{ flex: 1, minWidth: '250px', padding: '16px' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Récord de Visitante</h4>
          <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-accent)' }}>9 - 7</p>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Batallando en la carretera</span>
        </div>
        <div className="card" style={{ flex: 1, minWidth: '250px', padding: '16px' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Últimos 10 Juegos</h4>
          <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10B981' }}>7 - 3</p>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>El mejor momento de la temporada</span>
        </div>
      </div>
    </div>
  );
}
