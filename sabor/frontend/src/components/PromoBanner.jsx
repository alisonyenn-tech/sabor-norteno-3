import React, { useState } from 'react';
import './PromoBanner.css';

const COMBOS = [
  {
    id: 1,
    badge: '🔥 Más Vendido',
    nombre: 'Combo Norteño Clásico',
    items: ['Ceviche Norteño', 'Arroz con Pato', 'Chicha de Jora 1L'],
    precio_original: 'S/ 95',
    precio: 'S/ 72',
    ahorro: 'Ahorras S/ 23',
    color: '#E8902B',
    emoji: '🍽️',
  },
  {
    id: 2,
    badge: '👨‍👩‍👧‍👦 Familiar',
    nombre: 'Combo Familiar Norteño',
    items: ['Seco de Cabrito x2', 'Shambar Trujillano', 'Causa Norteña', 'Bebidas x4'],
    precio_original: 'S/ 185',
    precio: 'S/ 139',
    ahorro: 'Ahorras S/ 46',
    color: '#D4860E',
    emoji: '🥘',
  },
  {
    id: 3,
    badge: '💑 Romántico',
    nombre: 'Combo Pareja Gourmet',
    items: ['Causa Norteña', 'Arroz con Pato', 'Ceviche Premium', 'Vino de la casa'],
    precio_original: 'S/ 130',
    precio: 'S/ 98',
    ahorro: 'Ahorras S/ 32',
    color: '#C97A1A',
    emoji: '🥂',
  },
];

export default function PromoBanner({ onReservar }) {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="pb-section">
      <div className="sn-container">
        {/* Header */}
        <div className="pb-header">
          <div className="pb-tag-wrap">
            <span className="pb-tag">⚡ Ofertas Especiales</span>
          </div>
          <h2 className="section-heading">Combos & Promociones</h2>
          <p className="section-sub">Disfruta más por menos. Válido de lunes a domingo en reservas anticipadas.</p>
        </div>

        {/* Cards de combos */}
        <div className="pb-grid">
          {COMBOS.map((c, i) => (
            <div
              key={c.id}
              className={`pb-card anim-fade-up anim-d${i+1} ${hovered === c.id ? 'hovered' : ''}`}
              style={{ '--card-accent': c.color }}
              onMouseEnter={() => setHovered(c.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="pb-card-glow" />
              <div className="pb-card-top">
                <span className="pb-badge">{c.badge}</span>
                <span className="pb-emoji">{c.emoji}</span>
              </div>
              <h3 className="pb-nombre">{c.nombre}</h3>
              <ul className="pb-items">
                {c.items.map((item, j) => (
                  <li key={j} className="pb-item">
                    <span className="pb-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pb-pricing">
                <span className="pb-original">{c.precio_original}</span>
                <span className="pb-precio">{c.precio}</span>
              </div>
              <div className="pb-ahorro">{c.ahorro}</div>
              <button
                className="btn-sn btn-gold btn-full"
                onClick={onReservar}
                style={{ marginTop: 20 }}
              >
                Reservar este combo
              </button>
            </div>
          ))}
        </div>

        {/* Franja inferior */}
        <div className="pb-strip">
          <div className="pb-strip-content">
            <span className="pb-strip-icon">🎉</span>
            <div>
              <p className="pb-strip-title">¡Celebra con nosotros!</p>
              <p className="pb-strip-sub">Cumpleaños, aniversarios y eventos especiales con 10% de descuento adicional.</p>
            </div>
          </div>
          <button className="btn-sn btn-outline-gold" onClick={onReservar}>
            Consultar disponibilidad →
          </button>
        </div>
      </div>
    </section>
  );
}
