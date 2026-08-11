import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import FoodCarousel from '../components/FoodCarousel';
import PromoBanner  from '../components/PromoBanner';
import './HomePage.css';

/* ── Contador animado ── */
function Counter({ target, suffix='' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const steps    = 60;
        const inc      = target / steps;
        let current    = 0;
        const timer = setInterval(() => {
          current += inc;
          if (current >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const FEATURES = [
  { icon:'🍽️', title:'Cocina Auténtica',     desc:'Recetas heredadas de generaciones en Trujillo y Chiclayo. Ingredientes frescos del norte peruano cada día.' },
  { icon:'📅', title:'Reserva Online 24/7',  desc:'Elige tu fecha y horario en tiempo real. Sin llamadas, sin esperas. Confirmación inmediata en segundos.' },
  { icon:'👨‍🍳', title:'Chef Norteño',         desc:'Más de 20 años perfeccionando cada plato. Técnicas ancestrales fusionadas con presentación gourmet.' },
  { icon:'🎉', title:'Eventos Especiales',    desc:'Cumpleaños, aniversarios y reuniones corporativas con menú personalizado y atención exclusiva.' },
];

const TESTIMONIOS = [
  { nombre:'María Rodríguez', ciudad:'Lima', texto:'El mejor seco de cabrito que he probado en mi vida. La atención fue impecable y el ambiente precioso. ¡Volveré pronto!', estrellas:5 },
  { nombre:'Carlos Mendoza',  ciudad:'Trujillo', texto:'Reservé online en 2 minutos y mi mesa estuvo lista perfecta. El ceviche norteño es una experiencia que no olvidarás.', estrellas:5 },
  { nombre:'Ana Torres',      ciudad:'Chiclayo', texto:'Celebramos el aniversario de bodas aquí. El equipo nos preparó una sorpresa especial. Atención de primer nivel.', estrellas:5 },
];

export default function HomePage({ setPage }) {
  const { usuario } = useAuth();

  function goReservar() { setPage(usuario ? 'reservar' : 'register'); }

  return (
    <div className="hp-wrap">

      {/* ── HERO ── */}
      <section className="hp-hero">
        <div className="hp-hero-bg">
          <div className="hp-hero-orb hp-orb-1"/>
          <div className="hp-hero-orb hp-orb-2"/>
          <div className="hp-hero-grain"/>
        </div>
        <div className="sn-container hp-hero-inner">
          <div className="hp-hero-text">
            <span className="eyebrow anim-fade-up">Restaurante Norperuano · Trujillo, Perú</span>
            <h1 className="display-title hp-title anim-fade-up anim-d1">
              El Sabor<br/>
              <span className="hp-title-accent">NORTEÑO</span>
            </h1>
            <p className="hp-hero-desc anim-fade-up anim-d2">
              Auténtica cocina del norte del Perú. Ceviche, seco de cabrito, shambar
              y mucho más, servidos con el calor y la tradición de nuestra tierra.
            </p>
            <div className="hp-hero-cta anim-fade-up anim-d3">
              <button className="btn-sn btn-gold btn-lg" onClick={goReservar}>
                🍽 Reservar mi Mesa
              </button>
              <button className="btn-sn btn-outline-gold btn-lg" onClick={() => setPage(usuario?'mis-reservas':'login')}>
                {usuario ? 'Ver mis Reservas' : 'Ver el Menú'}
              </button>
            </div>
            <div className="hp-hero-badges anim-fade-up anim-d4">
              <span className="hp-badge">⭐ 4.9 / 5</span>
              <span className="hp-badge">✅ +2000 reservas</span>
              <span className="hp-badge">🏆 Mejor Sabor 2024</span>
            </div>
          </div>
          <div className="hp-hero-visual anim-fade-in anim-d2">
            <div className="hp-hero-card">
              <div className="hp-hero-card-glow"/>
              <div className="hp-hero-plate">🍛</div>
              <p className="hp-hero-card-label">Plato del Día</p>
              <p className="hp-hero-card-dish">Arroz con Pato Norteño</p>
              <div className="hp-hero-card-stars">★★★★★</div>
              <div className="hp-hero-card-tag">🔥 Más pedido hoy</div>
            </div>
            <div className="hp-hero-float hp-float-1">
              <span>🕐</span> Mesa lista en 2 min
            </div>
            <div className="hp-hero-float hp-float-2">
              <span>✅</span> Confirmación inmediata
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="hp-scroll-hint">
          <div className="hp-scroll-dot"/>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="hp-stats">
        <div className="sn-container hp-stats-grid">
          {[
            { n:2000, s:'+', label:'Reservas completadas' },
            { n:18,   s:'+', label:'Años de tradición' },
            { n:50,   s:'+', label:'Platos en el menú' },
            { n:99,   s:'%', label:'Clientes satisfechos' },
          ].map((s,i) => (
            <div key={i} className={`hp-stat anim-fade-up anim-d${i+1}`}>
              <div className="hp-stat-number">
                <Counter target={s.n} suffix={s.s}/>
              </div>
              <p className="hp-stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CARRUSEL DE PLATOS ── */}
      <FoodCarousel />

      {/* ── FEATURES ── */}
      <section className="hp-features">
        <div className="sn-container">
          <div className="hp-section-head">
            <div className="gold-line"/>
            <h2 className="section-heading">¿Por qué elegirnos?</h2>
            <p className="section-sub">Más que un restaurante, una experiencia que recordarás.</p>
          </div>
          <div className="hp-feat-grid">
            {FEATURES.map((f,i) => (
              <div key={f.title} className={`hp-feat-card anim-fade-up anim-d${i+1}`}>
                <div className="hp-feat-icon">{f.icon}</div>
                <h3 className="hp-feat-title">{f.title}</h3>
                <p className="hp-feat-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER PROMOCIONES ── */}
      <PromoBanner onReservar={goReservar} />

      {/* ── TESTIMONIOS ── */}
      <section className="hp-testimonios">
        <div className="sn-container">
          <div className="hp-section-head">
            <div className="gold-line"/>
            <h2 className="section-heading">Lo que dicen nuestros clientes</h2>
            <p className="section-sub">Más de 2,000 familias han vivido la experiencia norteña.</p>
          </div>
          <div className="hp-test-grid">
            {TESTIMONIOS.map((t,i) => (
              <div key={i} className={`hp-test-card anim-fade-up anim-d${i+1}`}>
                <div className="hp-test-stars">{'★'.repeat(t.estrellas)}</div>
                <p className="hp-test-texto">"{t.texto}"</p>
                <div className="hp-test-autor">
                  <div className="hp-test-avatar">{t.nombre.charAt(0)}</div>
                  <div>
                    <p className="hp-test-nombre">{t.nombre}</p>
                    <p className="hp-test-ciudad">📍 {t.ciudad}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="hp-cta-final">
        <div className="sn-container">
          <div className="hp-cta-box">
            <div className="hp-cta-glow"/>
            <span className="eyebrow">Reserva ahora</span>
            <h2 className="hp-cta-title">¿Listo para una experiencia única?</h2>
            <p className="hp-cta-sub">
              Reserva tu mesa en minutos. Cupos limitados por servicio.<br/>
              Disponible todos los días de 12:00 a 22:30.
            </p>
            <div className="hp-cta-btns">
              <button className="btn-sn btn-gold btn-lg" onClick={goReservar}>
                🍽 Reservar ahora
              </button>
              <a href="tel:+51044000000" className="btn-sn btn-ghost btn-lg">
                📞 Llamar al restaurante
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
