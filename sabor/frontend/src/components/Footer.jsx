import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="sn-footer">
      <div className="sn-footer-top">
        <div className="sn-container sn-footer-grid">
          {/* Marca */}
          <div className="sn-footer-brand">
            <div className="sn-footer-logo">
              <span>🍽</span>
              <span>El Sabor <strong>NORTEÑO</strong></span>
            </div>
            <p>Auténtica cocina del norte peruano. Tradición, sabor y calidez desde 2005 en el corazón de Trujillo.</p>
            <div className="sn-footer-socials">
              <a href="#" className="sn-social" aria-label="Facebook">📘</a>
              <a href="#" className="sn-social" aria-label="Instagram">📸</a>
              <a href="#" className="sn-social" aria-label="TikTok">🎵</a>
              <a href="#" className="sn-social" aria-label="WhatsApp">💬</a>
            </div>
          </div>

          {/* Links */}
          <div className="sn-footer-col">
            <h4 className="sn-footer-title">Explorar</h4>
            <ul className="sn-footer-links">
              <li><a href="#">Nuestro Menú</a></li>
              <li><a href="#">Hacer una Reserva</a></li>
              <li><a href="#">Combos y Promociones</a></li>
              <li><a href="#">Eventos Especiales</a></li>
              <li><a href="#">Sobre Nosotros</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="sn-footer-col">
            <h4 className="sn-footer-title">Contáctanos</h4>
            <ul className="sn-footer-info">
              <li><span>📍</span><span>Av. Larco 1234, Trujillo, Perú</span></li>
              <li><span>📞</span><span>+51 044 000 000</span></li>
              <li><span>✉️</span><span>reservas@sabornorteno.pe</span></li>
              <li><span>🕐</span><span>Lun–Dom: 12:00 – 22:30</span></li>
            </ul>
          </div>

          {/* Horarios */}
          <div className="sn-footer-col">
            <h4 className="sn-footer-title">Horarios</h4>
            <ul className="sn-footer-schedule">
              <li><span>Almuerzo</span><span>12:00 – 15:00</span></li>
              <li><span>Cena</span><span>19:00 – 22:30</span></li>
              <li className="sn-footer-highlight">
                <span>🎉 Fines de semana</span><span>Reserva anticipada</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="sn-footer-bottom">
        <div className="sn-container sn-footer-bottom-inner">
          <p>© {new Date().getFullYear()} El Sabor NORTEÑO. Todos los derechos reservados.</p>
          <p className="sn-footer-made">Hecho con ❤️ en Trujillo, Perú</p>
        </div>
      </div>
    </footer>
  );
}
