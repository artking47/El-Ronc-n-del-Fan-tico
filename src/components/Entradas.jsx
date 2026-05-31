import React, { useState } from 'react';
import { Ticket, CreditCard, ChevronRight, CheckCircle2, User, Printer, Download, MapPin, Anchor, X } from 'lucide-react';

export default function Entradas() {
  const zonasEstadio = [
    { id: 'vip', name: 'VIP Box', priceUsd: 20.0, priceBs: 800, class: 'zone-vip', color: '#FFCC00', gate: 'Puerta A (Central)', desc: 'Asientos acolchados detrás del plato con servicio de comida.' },
    { id: 'central', name: 'Tribuna Central', priceUsd: 10.0, priceBs: 400, class: 'zone-central', color: '#0066FF', gate: 'Puerta B (Palcos)', desc: 'Palcos techados con excelente vista de todo el campo.' },
    { id: 'lateral', name: 'Preferencial Lateral', priceUsd: 5.0, priceBs: 200, class: 'zone-lateral', color: '#00A3FF', gate: 'Puerta C (Laterales)', desc: 'Laterales cómodos cerca del dugout de primera y tercera base.' },
    { id: 'gradas', name: 'Gradas Generales', priceUsd: 2.0, priceBs: 80, class: 'zone-gradas', color: '#EF4444', gate: 'Puerta D (Jardines)', desc: 'Gradas populares al aire libre tras el outfield. El alma de la barra.' },
  ];

  const [selectedZone, setSelectedZone] = useState(zonasEstadio[1]); // Default to Central
  const [ticketCount, setTicketCount] = useState(2);
  const [buyerName, setBuyerName] = useState('Fanático Naviero');
  const [paymentMethod, setPaymentMethod] = useState('pago-movil');
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [downloading, setDownloading] = useState(false);

  const handlePurchase = (e) => {
    e.preventDefault();
    if (!buyerName.trim()) return;

    // Generate random seat numbers
    const seats = [];
    for (let i = 0; i < ticketCount; i++) {
      const row = String.fromCharCode(65 + Math.floor(Math.random() * 15)); // Row A-O
      const number = Math.floor(Math.random() * 20) + 1; // Seat 1-20
      seats.push(`${row}-${number}`);
    }

    const newTicket = {
      id: `MAG-${Math.floor(100000 + Math.random() * 900000)}`,
      buyer: buyerName,
      zone: selectedZone.name,
      gate: selectedZone.gate,
      color: selectedZone.color,
      quantity: ticketCount,
      seats: seats.join(', '),
      totalUsd: selectedZone.priceUsd * ticketCount,
      totalBs: selectedZone.priceBs * ticketCount,
      fechaCompra: new Date().toLocaleDateString(),
      partido: 'Navegantes del Magallanes vs Leones del Caracas'
    };

    setPurchaseHistory([newTicket, ...purchaseHistory]);
    setShowTicketModal(true);
  };

  const simulateDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('¡Boleto descargado exitosamente en tu dispositivo! Muestra el código de barras en el estadio.');
    }, 1500);
  };

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Ticket className="section-title-icon" /> Compra de Entradas Digitales
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Estadio José Bernardo Pérez (Valencia)</span>
      </div>

      <div className="grid-2">
        {/* Stadium Interactive Map & Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', textTransform: 'uppercase', color: 'var(--color-text)' }}>
              1. Selecciona tu Sector en el Estadio
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Haz clic directamente en el mapa del estadio para elegir la zona que deseas comprar.
            </p>

            {/* Stadium Map */}
            <div className="stadium-map" style={{ marginBottom: '24px' }}>
              {zonasEstadio.map((zone) => (
                <button
                  key={zone.id}
                  className={`stadium-zone-btn ${zone.class} ${selectedZone.id === zone.id ? 'selected' : ''}`}
                  onClick={() => setSelectedZone(zone)}
                  type="button"
                >
                  <span>{zone.name}</span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.9 }}>${zone.priceUsd.toFixed(2)}</span>
                </button>
              ))}
              <div style={{ position: 'absolute', bottom: '0', width: '22%', height: '5%', background: '#FFF', borderRadius: '4px 4px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000', fontSize: '0.55rem', fontWeight: 800 }}>
                HOME PLATE
              </div>
            </div>

            {/* Selected Zone Description */}
            <div style={{ padding: '16px', background: 'var(--color-bg)', borderRadius: '12px', borderLeft: `4px solid ${selectedZone.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <h4 style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--color-text)' }}>{selectedZone.name}</h4>
                <div style={{ fontWeight: 800, color: 'var(--color-primary)' }}>
                  ${selectedZone.priceUsd.toFixed(2)} / {selectedZone.priceBs} Bs.
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>{selectedZone.desc}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text)' }}>
                <MapPin size={12} className="logo-accent" />
                <span>Acceso: {selectedZone.gate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', textTransform: 'uppercase' }}>
              2. Detalles del Comprador y Pago
            </h3>

            <form onSubmit={handlePurchase} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                  Nombre Completo
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="input"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    required
                    placeholder="Ej. Juan Pérez"
                    style={{ width: '100%', paddingLeft: '40px' }}
                  />
                  <User size={16} style={{ position: 'absolute', left: '14px', top: '15px', color: 'var(--color-text-muted)' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                    Cantidad de Boletos
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    className="input"
                    value={ticketCount}
                    onChange={(e) => setTicketCount(parseInt(e.target.value) || 1)}
                    style={{ width: '100%' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                    Método de Pago
                  </label>
                  <select
                    className="input"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ width: '100%', background: 'var(--color-surface)', color: 'var(--color-text)' }}
                  >
                    <option value="pago-movil">Pago Móvil (Bs)</option>
                    <option value="zelle">Zelle (USD)</option>
                    <option value="tarjeta">Tarjeta de Crédito</option>
                  </select>
                </div>
              </div>

              {/* Total Calculation */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg)', padding: '16px', borderRadius: '12px', marginTop: '10px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>TOTAL A PAGAR</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-primary)' }}>
                    ${(selectedZone.priceUsd * ticketCount).toFixed(2)}
                  </span>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                  ≈ {selectedZone.priceBs * ticketCount} Bs.
                </span>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', marginTop: '10px' }}>
                <CreditCard size={16} /> Procesar Compra Mock
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Ticket Modal */}
      {showTicketModal && purchaseHistory.length > 0 && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '440px', padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', textTransform: 'uppercase', textAlign: 'center', marginBottom: '20px', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Ticket size={18} /> ¡Boleto Emitido Exitosamente!
            </h3>

            {/* Premium Digital Ticket Design */}
            <div className="jersey-pinstripe" style={{ background: '#050f21', color: '#FFFFFF', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', border: `2px solid ${purchaseHistory[0].color}`, position: 'relative' }}>
              
              {/* Header */}
              <div style={{ background: 'linear-gradient(135deg, #001A3D, #004BBB)', padding: '16px', textAlign: 'center', position: 'relative', borderBottom: `2px solid ${purchaseHistory[0].color}` }}>
                <Anchor size={26} style={{ color: 'var(--color-accent)', margin: '0 auto 6px auto', display: 'block', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <span style={{ fontSize: '0.9rem', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-accent)', fontFamily: 'var(--font-condensed)' }}>
                  NAVEGANTES DEL MAGALLANES
                </span>
                <div style={{ fontSize: '0.65rem', color: '#FFFFFF', opacity: 0.8, letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600, marginTop: '2px' }}>BOLETO OFICIAL DE ACCESO</div>
              </div>

              {/* Match Details */}
              <div style={{ padding: '16px 20px', textAlign: 'center' }}>
                <span className="athletic-skew" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', padding: '2px 10px', borderRadius: '3px', marginBottom: '8px' }}>
                  <span className="skew-inner" style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--color-accent)' }}>LVBP SERIE REGULAR</span>
                </span>
                <h4 style={{ fontSize: '1.8rem', fontWeight: 400, color: '#FFFFFF', margin: '4px 0', fontFamily: 'var(--font-display)', letterSpacing: '0.5px' }}>
                  MAGALLANES <span style={{ color: 'var(--color-accent)' }}>VS</span> LEONES
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <MapPin size={12} className="logo-accent" />
                  <span>JOSÉ BERNARDO PÉREZ (VALENCIA)</span>
                </p>
              </div>

              {/* Ticket Bite Punch Line */}
              <div style={{ position: 'relative', height: '20px', display: 'flex', alignItems: 'center', zIndex: 10 }}>
                {/* Left Punch */}
                <div style={{ position: 'absolute', left: '-10px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', borderRight: `1px solid ${purchaseHistory[0].color}` }} />
                {/* Dashed Line */}
                <div style={{ width: '100%', borderTop: '2px dashed rgba(255,255,255,0.2)', height: '1px' }} />
                {/* Right Punch */}
                <div style={{ position: 'absolute', right: '-10px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', borderLeft: `1px solid ${purchaseHistory[0].color}` }} />
              </div>

              {/* Seating Details */}
              <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px 20px' }}>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-condensed)', fontWeight: 700 }}>Comprador</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>{purchaseHistory[0].buyer}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-condensed)', fontWeight: 700 }}>Sector</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: purchaseHistory[0].color, fontFamily: 'var(--font-condensed)' }}>{purchaseHistory[0].zone}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-condensed)', fontWeight: 700 }}>Asientos</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'var(--font-condensed)' }}>{purchaseHistory[0].seats}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', display: 'block', textTransform: 'uppercase', fontFamily: 'var(--font-condensed)', fontWeight: 700 }}>Acceso</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-condensed)' }}>{purchaseHistory[0].gate}</span>
                </div>
              </div>

              {/* Ticket Bite Punch Line 2 */}
              <div style={{ position: 'relative', height: '20px', display: 'flex', alignItems: 'center', zIndex: 10 }}>
                {/* Left Punch */}
                <div style={{ position: 'absolute', left: '-10px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', borderRight: `1px solid ${purchaseHistory[0].color}` }} />
                {/* Dashed Line */}
                <div style={{ width: '100%', borderTop: '2px dashed rgba(255,255,255,0.2)', height: '1px' }} />
                {/* Right Punch */}
                <div style={{ position: 'absolute', right: '-10px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', borderLeft: `1px solid ${purchaseHistory[0].color}` }} />
              </div>

              {/* Barcode & Price Footer */}
              <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.02)' }}>
                {/* Barcode representation */}
                <div style={{ width: '100%', height: '40px', background: '#FFF', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 12px', overflow: 'hidden' }}>
                  {/* CSS-based Barcode lines */}
                  {Array.from({ length: 50 }).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: i % 5 === 0 ? '4px' : i % 3 === 0 ? '2px' : '1px',
                        height: '28px',
                        backgroundColor: '#000',
                        opacity: i % 7 === 0 ? 0.3 : 1
                      }}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', letterSpacing: '4px', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                  {purchaseHistory[0].id}
                </span>

                <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px', marginTop: '4px', fontFamily: 'var(--font-condensed)' }}>
                  <span>Total: ${purchaseHistory[0].totalUsd.toFixed(2)}</span>
                  <span>{purchaseHistory[0].fechaCompra}</span>
                </div>
              </div>
            </div>

            {/* Modal actions */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button className="btn btn-electric" onClick={simulateDownload} style={{ flex: 1 }} disabled={downloading}>
                {downloading ? 'Descargando...' : <><Download size={14} /> Guardar PDF</>}
              </button>
              <button className="btn btn-secondary" onClick={() => setShowTicketModal(false)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
