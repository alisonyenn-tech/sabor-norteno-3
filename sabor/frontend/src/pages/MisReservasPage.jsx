import React, { useState } from 'react';
import ReservationList from '../components/ReservationList';
import './PageLayout.css';

export default function MisReservasPage() {
  const [refresh] = useState(0);
  return (
    <main className="pl-main sn-container anim-fade-up">
      <div className="pl-header">
        <div className="gold-line"/>
        <h1 className="section-heading">Mis Reservas</h1>
        <p className="section-sub">Gestiona todas tus reservas confirmadas desde aquí.</p>
      </div>
      <ReservationList refresh={refresh} />
    </main>
  );
}
