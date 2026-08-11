import React, { useState } from 'react';
import ReservationForm from '../components/ReservationForm';
import './PageLayout.css';

export default function ReservasPage() {
  const [refresh, setRefresh] = useState(0);
  return (
    <main className="pl-main sn-container anim-fade-up">
      <div className="pl-header">
        <div className="gold-line"/>
        <h1 className="section-heading">Nueva Reserva</h1>
        <p className="section-sub">Selecciona tu fecha y completa los datos para confirmar tu mesa.</p>
      </div>
      <ReservationForm onReservaCreada={() => setRefresh(r => r + 1)} />
    </main>
  );
}
