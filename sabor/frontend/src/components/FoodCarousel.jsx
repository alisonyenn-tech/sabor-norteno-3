import React, { useState, useEffect, useCallback } from 'react';
import './FoodCarousel.css';

const PLATOS = [
  {
    id: 1,
    nombre: 'Ceviche Norteño',
    descripcion: 'Pescado fresco marinado en limón, ají amarillo y culantro. El clásico del norte con su toque chiclayano inconfundible.',
    precio: 'S/ 38',
    emoji: '🐟',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBTpOOloNsdqHrUfj4J2KVs4eflUncMJBEYuRQJkdIJbgT_2e3QjtALwNU&s=10',
    tag: 'Estrella del Mar',
    color: '#E8902B',
    bg: 'linear-gradient(135deg, #1a0a00 0%, #2d1200 50%, #1a0600 100%)',
  },
  {
    id: 2,
    nombre: 'Seco de Cabrito',
    descripcion: 'Tierno cabrito cocido en chicha de jora, culantro y especias norteñas. Tradición trujillana en cada bocado.',
    precio: 'S/ 45',
    emoji: '🍖',
    imagen: 'https://api.reciperm.io/services/recipe/p/asset/legacy/10788.webp',
    tag: 'Tradición Norteña',
    color: '#D4860E',
    bg: 'linear-gradient(135deg, #150800 0%, #261000 50%, #150500 100%)',
  },
  {
    id: 3,
    nombre: 'Shambar Trujillano',
    descripcion: 'Guiso ancestral de trigo, jamón, menestras y hierbas aromáticas. El sabor más auténtico de Trujillo.',
    precio: 'S/ 32',
    emoji: '🥘',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRGmw8-mMiCdS4Nqo0vIQj228LZkohEobV8eQBGCjICc0DqYnYQFjK_53A&s=10',
    tag: 'Ancestral',
    color: '#C97A1A',
    bg: 'linear-gradient(135deg, #120700 0%, #221000 50%, #120400 100%)',
  },
  {
    id: 4,
    nombre: 'Arroz con Pato',
    descripcion: 'Pato criollo cocinado en cerveza negra y culantro sobre arroz verde perfumado. Joya gastronómica del norte.',
    precio: 'S/ 42',
    emoji: '🦆',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKtsCMkJuHC961GsrR7V0GmZ3udlRI0xEgdxewKF6dsNqw7Xb9enQY9TI&s=10',
    tag: 'Especial del Chef',
    color: '#E8902B',
    bg: 'linear-gradient(135deg, #180900 0%, #2a1300 50%, #180600 100%)',
  },
  {
    id: 5,
    nombre: 'Causa Norteña',
    descripcion: 'Papa amarilla sazonada con ají, rellena de mariscos frescos y palta. Entrada fría con presentación gourmet.',
    precio: 'S/ 28',
    emoji: '🥗',
    imagen: 'https://cdn0.recetasgratis.net/es/posts/0/0/7/causa_chiclayana_77700_1200.jpg',
    tag: 'Entrada Gourmet',
    color: '#D4860E',
    bg: 'linear-gradient(135deg, #100600 0%, #201100 50%, #100400 100%)',
  },
];

export default function FoodCarousel() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState('next');

  const goTo = useCallback((idx, direction='next') => {
    if (animating) return;
    setDir(direction);
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 380);
  }, [animating]);

  const next = useCallback(() => {
    goTo((active + 1) % PLATOS.length, 'next');
  }, [active, goTo]);

  const prev = useCallback(() => {
    goTo((active - 1 + PLATOS.length) % PLATOS.length, 'prev');
  }, [active, goTo]);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const plato = PLATOS[active];

  return (
    <section className="fc-section">
      <div className="sn-container">
        <div className="fc-header">
          <span className="eyebrow">Nuestra Cocina</span>
          <h2 className="section-heading" style={{ marginTop: 10 }}>Platos Estrella</h2>
          <p className="section-sub">Sabores del norte peruano cocinados con tradición y pasión.</p>
        </div>

        <div className="fc-wrapper">
          {/* Slide principal */}
          <div className="fc-slide" style={{ background: plato.bg }} key={plato.id}>
            <div className={`fc-content ${animating ? `exit-${dir}` : 'enter'}`}>
              <div className="fc-left">
                <span className="fc-tag" style={{ color: plato.color, borderColor: plato.color }}>
                  ✦ {plato.tag}
                </span>
                <h3 className="fc-nombre">{plato.nombre}</h3>
                <p className="fc-desc">{plato.descripcion}</p>
                <div className="fc-footer">
                  <span className="fc-precio" style={{ color: plato.color }}>{plato.precio}</span>
                </div>
              </div>
              <div className="fc-right">
                <div className="fc-emoji-wrap" style={{ borderColor: plato.color }}>
                  <div className="fc-emoji-bg" style={{ background: `radial-gradient(circle, ${plato.color}22 0%, transparent 70%)` }} />
                  <img src={plato.imagen} alt={plato.nombre} className="fc-img" />
                </div>
              </div>
            </div>
          </div>

          {/* Controles */}
          <button className="fc-btn fc-btn-prev" onClick={prev} aria-label="Anterior">‹</button>
          <button className="fc-btn fc-btn-next" onClick={next} aria-label="Siguiente">›</button>

          {/* Dots */}
          <div className="fc-dots">
            {PLATOS.map((p, i) => (
              <button
                key={p.id}
                className={`fc-dot ${i === active ? 'active' : ''}`}
                onClick={() => goTo(i, i > active ? 'next' : 'prev')}
                aria-label={`Ir a ${p.nombre}`}
              />
            ))}
          </div>
        </div>

        {/* Miniaturas (Regresaron los emojis aquí) */}
        <div className="fc-thumbs">
          {PLATOS.map((p, i) => (
            <button
              key={p.id}
              className={`fc-thumb ${i === active ? 'active' : ''}`}
              onClick={() => goTo(i, i > active ? 'next' : 'prev')}
              style={{ '--accent': p.color }}
            >
              <span className="fc-thumb-emoji">{p.emoji}</span>
              <span className="fc-thumb-name">{p.nombre}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}