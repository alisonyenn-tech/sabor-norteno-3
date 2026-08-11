import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import InteractiveCalendar from './InteractiveCalendar';
import './ReservationForm.css';

const HORARIOS = ['12:00','12:30','13:00','13:30','14:00','14:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'];

export default function ReservationForm({ onReservaCreada }) {
  const { api, usuario } = useAuth();
  const [form, setForm] = useState({
    fecha:'', hora:'', numero_personas:2,
    nombre_contacto: usuario?.nombre||'', telefono:'', notas:'',
  });
  const [ocupados, setOcupados] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');
  const [step, setStep]         = useState(1); // 1=fecha, 2=hora, 3=datos

  useEffect(() => {
    api().get('/reservas/disponibilidad')
      .then(r => setOcupados(r.data.ocupados||[]))
      .catch(console.error);
  }, []);

  const horasOcupadas = new Set(
    ocupados.filter(o => {
      const d = new Date(o.fecha+'T00:00:00');
      const iso = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      return iso === form.fecha;
    }).map(o => o.hora.slice(0,5))
  );

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p=>({...p,[name]:value}));
    setError('');
  }

  function handleDateSelect(iso) {
    setForm(p=>({...p, fecha:iso, hora:''}));
    setStep(2);
    setError('');
  }

  function handleHora(h) {
    setForm(p=>({...p, hora:h}));
    setStep(3);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if(!form.fecha)  { setError('Selecciona una fecha.'); return; }
    if(!form.hora)   { setError('Selecciona un horario.'); return; }
    if(!form.telefono.trim()) { setError('El teléfono es obligatorio.'); return; }
    setLoading(true); setError(''); setSuccess('');
    try {
      await api().post('/reservas', form);
      setSuccess('¡Reserva confirmada! Te esperamos en El Sabor NORTEÑO 🎉');
      setForm(p=>({...p, fecha:'', hora:'', notas:''}));
      setStep(1);
      onReservaCreada && onReservaCreada();
      const r = await api().get('/reservas/disponibilidad');
      setOcupados(r.data.ocupados||[]);
    } catch(err) {
      setError(err.response?.data?.mensaje||'Error al crear reserva.');
    } finally { setLoading(false); }
  }

  return (
    <div className="rf-layout anim-fade-up">
      {/* Pasos */}
      <div className="rf-steps">
        {[['1','Fecha',1],['2','Horario',2],['3','Datos',3]].map(([n,label,s])=>(
          <div key={n} className={`rf-step ${step>=s?'done':''} ${step===s?'active':''}`}>
            <div className="rf-step-num">{step>s?'✓':n}</div>
            <span className="rf-step-label">{label}</span>
          </div>
        ))}
        <div className="rf-step-line"/>
      </div>

      <div className="rf-body">
        {/* Columna calendario */}
        <div className="rf-col-cal">
          <p className="rf-col-title">Selecciona tu fecha</p>
          <InteractiveCalendar
            ocupados={ocupados}
            selectedDate={form.fecha}
            onSelectDate={handleDateSelect}
          />
        </div>

        {/* Columna formulario */}
        <div className="rf-col-form sn-card">
          {success && <div className="sn-alert sn-alert-success">{success}</div>}
          {error   && <div className="sn-alert sn-alert-error">{error}</div>}

          {/* Fecha seleccionada display */}
          <div className="sn-form-group">
            <label className="sn-label">Fecha seleccionada</label>
            <div className={`rf-fecha-box ${form.fecha?'filled':''}`}>
              {form.fecha
                ? new Date(form.fecha+'T00:00:00').toLocaleDateString('es-PE',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
                : <span className="rf-placeholder">← Elige una fecha en el calendario</span>}
            </div>
          </div>

          {/* Horarios */}
          {form.fecha && (
            <div className="sn-form-group">
              <label className="sn-label">Elige tu horario</label>
              <div className="rf-horarios">
                {HORARIOS.map(h=>{
                  const isBusy = horasOcupadas.has(h);
                  const isSel  = form.hora===h;
                  return (
                    <button key={h} type="button"
                      className={`rf-hora ${isSel?'sel':''} ${isBusy?'busy':''}`}
                      onClick={()=>!isBusy&&handleHora(h)}
                      disabled={isBusy} title={isBusy?'Ocupado':h}>
                      {h}
                      {isBusy && <span className="rf-hora-x">✕</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="sn-form-group">
              <label className="sn-label">Número de personas</label>
              <select name="numero_personas" className="sn-select" value={form.numero_personas} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8,9,10,12,15,20].map(n=>(
                  <option key={n} value={n}>{n} persona{n>1?'s':''}</option>
                ))}
              </select>
            </div>
            <div className="sn-grid-2">
              <div className="sn-form-group">
                <label className="sn-label">Nombre de contacto</label>
                <input name="nombre_contacto" type="text" className="sn-input"
                  placeholder="Tu nombre" value={form.nombre_contacto} onChange={handleChange}/>
              </div>
              <div className="sn-form-group">
                <label className="sn-label">Teléfono</label>
                <input name="telefono" type="tel" className="sn-input"
                  placeholder="+51 999 000 000" value={form.telefono} onChange={handleChange}/>
              </div>
            </div>
            <div className="sn-form-group">
              <label className="sn-label">Notas especiales <span style={{color:'var(--muted)',fontWeight:400,textTransform:'none',letterSpacing:0}}>(opcional)</span></label>
              <textarea name="notas" className="sn-textarea"
                placeholder="Alergias, celebraciones, peticiones especiales…"
                value={form.notas} onChange={handleChange}/>
            </div>
            <button type="submit" className="btn-sn btn-gold btn-full btn-lg" disabled={loading}>
              {loading ? <><span className="sn-spinner"/>Confirmando...</> : '🍽 Confirmar Reserva'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
