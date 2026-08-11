import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import './ReservationList.css';

export default function ReservationList({ refresh }) {
  const { api } = useAuth();
  const [reservas,  setReservas]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');
  const [canceling, setCanceling] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const { data } = await api().get('/reservas');
      setReservas(data.reservas||[]);
    } catch { setError('No se pudieron cargar las reservas.'); }
    finally { setLoading(false); }
  }, [api]);

  useEffect(() => { cargar(); }, [cargar, refresh]);

  async function cancelar(id) {
    if(!window.confirm('¿Cancelar esta reserva?')) return;
    setCanceling(id);
    try {
      await api().delete(`/reservas/${id}`);
      setReservas(p=>p.map(r=>r.id===id?{...r,estado:'cancelada'}:r));
    } catch(err) { alert(err.response?.data?.mensaje||'Error.'); }
    finally { setCanceling(null); }
  }

  const fmt = (fecha) => new Date(fecha+'T00:00:00').toLocaleDateString('es-PE',{weekday:'long',year:'numeric',month:'long',day:'numeric'});

  if(loading) return (
    <div className="rl-loading">
      <div className="rl-spinner-big"/>
      <p>Cargando reservas…</p>
    </div>
  );
  if(error) return <div className="sn-alert sn-alert-error">{error}</div>;
  if(!reservas.length) return (
    <div className="rl-empty anim-fade-up">
      <div className="rl-empty-icon">📅</div>
      <h3>Sin reservas todavía</h3>
      <p>Cuando hagas tu primera reserva aparecerá aquí.</p>
    </div>
  );

  return (
    <div className="rl-list">
      {reservas.map((r,i) => (
        <div key={r.id} className={`rl-card anim-fade-up anim-d${Math.min(i+1,5)} ${r.estado}`}>
          <div className="rl-card-accent"/>
          <div className="rl-card-top">
            <div>
              <p className="rl-fecha">{fmt(r.fecha)}</p>
              <p className="rl-hora">🕐 {r.hora.slice(0,5)} &nbsp;·&nbsp; 👥 {r.numero_personas} persona{r.numero_personas>1?'s':''}</p>
            </div>
            <span className={`sn-badge sn-badge-${r.estado}`}>{r.estado}</span>
          </div>
          <div className="rl-card-body">
            <span>📞 {r.telefono}</span>
            {r.notas && <span>📝 {r.notas}</span>}
          </div>
          {r.estado!=='cancelada' && (
            <div className="rl-card-footer">
              <button className="btn-sn btn-danger-sn btn-sm" onClick={()=>cancelar(r.id)} disabled={canceling===r.id}>
                {canceling===r.id ? <><span className="sn-spinner"/>Cancelando...</> : 'Cancelar reserva'}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
