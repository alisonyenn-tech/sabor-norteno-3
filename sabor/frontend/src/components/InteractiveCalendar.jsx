import React, { useState } from 'react';
import './InteractiveCalendar.css';

const DIAS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function InteractiveCalendar({ ocupados=[], selectedDate, onSelectDate }) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const ocupadosSet = new Set(
    (ocupados||[]).map(o => {
      const d = new Date(o.fecha+'T00:00:00');
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    })
  );

  function prevMonth() {
    if (viewMonth===0){ setViewYear(y=>y-1); setViewMonth(11); }
    else setViewMonth(m=>m-1);
  }
  function nextMonth() {
    if (viewMonth===11){ setViewYear(y=>y+1); setViewMonth(0); }
    else setViewMonth(m=>m+1);
  }

  const daysInMonth = new Date(viewYear, viewMonth+1, 0).getDate();
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();
  const toISO = (y,m,d) => `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;

  const cells = [];
  for(let i=0;i<firstDay;i++) cells.push(null);
  for(let d=1;d<=daysInMonth;d++) cells.push(d);

  return (
    <div className="ical">
      <div className="ical-header">
        <button className="ical-nav" onClick={prevMonth}>‹</button>
        <span className="ical-title">{MESES[viewMonth]} {viewYear}</span>
        <button className="ical-nav" onClick={nextMonth}>›</button>
      </div>

      <div className="ical-grid ical-day-names">
        {DIAS.map(d => <div key={d} className="ical-day-name">{d}</div>)}
      </div>

      <div className="ical-grid ical-days">
        {cells.map((day,idx) => {
          if(!day) return <div key={`e-${idx}`} className="ical-cell empty"/>;
          const iso  = toISO(viewYear,viewMonth,day);
          const date = new Date(viewYear,viewMonth,day);
          const isPast  = date < today;
          const isBusy  = ocupadosSet.has(iso);
          const isSel   = selectedDate === iso;
          const isToday = date.getTime() === today.getTime();
          let cls = 'ical-cell';
          if(isPast)    cls+=' past';
          else if(isBusy) cls+=' busy';
          else          cls+=' avail';
          if(isSel)     cls+=' selected';
          if(isToday)   cls+=' today';
          return (
            <button key={iso} className={cls}
              onClick={() => !isPast && !isBusy && onSelectDate && onSelectDate(iso)}
              disabled={isPast||isBusy}
              title={isBusy?'Ocupado':isPast?'Fecha pasada':'Seleccionar'}>
              {day}
              {isBusy && !isPast && <span className="ical-busy-dot"/>}
            </button>
          );
        })}
      </div>

      <div className="ical-legend">
        <span className="ical-leg"><span className="ical-dot avail"/>Disponible</span>
        <span className="ical-leg"><span className="ical-dot busy"/>Ocupado</span>
        <span className="ical-leg"><span className="ical-dot sel"/>Seleccionado</span>
      </div>
    </div>
  );
}
