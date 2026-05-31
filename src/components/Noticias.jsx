import React, { useState } from 'react';
import { FileText, Calendar, User, ArrowRight, X } from 'lucide-react';
import { Anchor } from 'lucide-react';

export default function Noticias() {
  const articulos = [
    {
      id: 1,
      tag: 'Roster',
      title: 'Luis Torrens brilla en la receptoría y se consolida como líder del Magallanes',
      summary: 'El grandeliga venezolano ha sido clave tanto a la ofensiva como manejando el cuerpo de lanzadores del equipo durante la reciente racha de victorias.',
      content: 'Luis Torrens ha demostrado por qué es uno de los peloteros más importantes de la nave turca. En los últimos cinco compromisos, el receptor ostenta un promedio de bateo de .385 con dos cuadrangulares y siete carreras impulsadas. Su liderazgo detrás del plato ha permitido que el bullpen consolide una efectividad acumulada de 2.10 en esta semana. "El objetivo es la corona número 15 y trabajamos todos los días en armonía para darle esa alegría a los fanáticos", declaró Torrens.',
      date: '30 de Mayo, 2026',
      author: 'Eduardo Acosta',
      gradient: 'linear-gradient(135deg, #002D62, #0066FF)',
    },
    {
      id: 2,
      tag: 'LVBP',
      title: 'Clásico de los Eternos Rivales se queda en Valencia con llenazo espectacular',
      summary: 'Ante más de 15,000 almas en el José Bernardo Pérez, la nave dominó a los melenudos 6 carreras por 4 en un juego de antología.',
      content: 'Un ambiente electrizante se vivió en el feudo naviero. Los bates del Magallanes respondieron temprano en la tercera entrada con un rally de cuatro carreras que definió el destino del juego. El abridor zurdo dominó por espacio de 5 entradas completas permitiendo solo dos imparables. El cerrador estelar retiró el noveno por la vía rápida para desatar la fiesta en las tribunas de Valencia.',
      date: '29 de Mayo, 2026',
      author: 'Carlos Feo',
      gradient: 'linear-gradient(135deg, #0066FF, #00A3FF)',
    },
    {
      id: 3,
      tag: 'Lanzadores',
      title: 'Yohander Méndez calienta el brazo para su próxima apertura del sábado',
      summary: 'El serpentinero zurdo busca su cuarta victoria de la zafra frente a Cardenales de Lara en Barquisimeto.',
      content: 'Méndez ha pulido sus envíos quebrados en las sesiones de bullpen dirigidas por el coach de pitcheo. El zurdo carabobeño viene de una excelsa salida donde ponchó a ocho bateadores en seis entradas. Se espera que para el juego del sábado esté limitado a 85 lanzamientos o cinco entradas reglamentarias. "Me siento fuerte y la localización de mi recta está donde quiero", apuntó Yohander.',
      date: '28 de Mayo, 2026',
      author: 'Giner García',
      gradient: 'linear-gradient(135deg, #1E2D4A, #111D33)',
    },
    {
      id: 4,
      tag: 'Academia',
      title: 'Magallanes firma a tres nuevos prospectos de la firma de Julio 2',
      summary: 'El área de scouting de la nave asegura talento joven para el futuro con firmas de alto calibre en el campocorto y pitcheo.',
      content: 'La gerencia deportiva anunció oficialmente la contratación de tres jóvenes promesas del estado Carabobo. Se trata de dos campocortos con gran alcance defensivo y un lanzador derecho cuya recta ya roza las 93 millas por hora a sus 16 años. Los tres prospectos iniciarán su desarrollo en la academia oficial de la nave antes de viajar a los complejos de MLB en República Dominicana.',
      date: '25 de Mayo, 2026',
      author: 'Prensa Magallanes',
      gradient: 'linear-gradient(135deg, #FFB300, #FFCC00)',
    },
  ];

  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <FileText className="section-title-icon" /> Rincón de Noticias
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Mantente al día con la Nave Turca</span>
      </div>

      <div className="grid-2">
        {articulos.map((art) => (
          <div key={art.id} className="card jersey-pinstripe" style={{ display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden', borderTop: '4px solid var(--color-primary)' }}>
            
            {/* Visual Header of Card */}
            <div style={{ height: '140px', background: art.gradient, padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#FFFFFF', position: 'relative' }}>
              <span className="athletic-skew" style={{ background: 'var(--color-accent)', color: '#050f21', padding: '2px 10px', borderRadius: '3px', width: 'fit-content' }}>
                <span className="skew-inner" style={{ fontSize: '0.75rem', fontWeight: 800 }}>{art.tag}</span>
              </span>
              <Anchor size={32} strokeWidth={1.5} style={{ alignSelf: 'flex-end', opacity: 0.2 }} />
            </div>

            {/* Card Content */}
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '10px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                    <Calendar size={12} className="logo-accent" /> {art.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                    <User size={12} className="logo-accent" /> {art.author}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '1.4rem', lineHeight: 1.15, marginBottom: '12px', fontFamily: 'var(--font-condensed)', fontWeight: 800 }}>
                  {art.title}
                </h3>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '20px', lineHeight: 1.6 }}>
                  {art.summary}
                </p>
              </div>

              <button
                className="btn btn-secondary"
                onClick={() => setSelectedArticle(art)}
                style={{ width: 'fit-content', padding: '8px 18px', fontSize: '0.85rem' }}
              >
                Leer Más <ArrowRight size={14} />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
          <div className="modal" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedArticle(null)}>
              <X size={20} />
            </button>
            
            <span style={{ background: 'rgba(0,112,255,0.1)', color: 'var(--color-primary)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', display: 'inline-block', marginBottom: '12px' }}>
              {selectedArticle.tag}
            </span>

            <h3 style={{ fontSize: '1.35rem', lineHeight: 1.3, marginBottom: '12px', fontFamily: 'Montserrat, sans-serif', color: 'var(--color-text)' }}>
              {selectedArticle.title}
            </h3>

            <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '20px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={12} /> {selectedArticle.date}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <User size={12} /> Redactado por {selectedArticle.author}
              </span>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--color-text)', lineHeight: 1.7, marginBottom: '24px', whiteSpace: 'pre-wrap' }}>
              {selectedArticle.content}
            </p>

            <button className="btn btn-electric" onClick={() => setSelectedArticle(null)}>
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
