import React from 'react';
import { AlertTriangle } from 'lucide-react';

const DOT = {
  NORMAL: 'bg-emerald-500',
  ATENCAO: 'bg-amber-500',
  ALERTA: 'bg-rose-500',
  OFFLINE: 'bg-slate-400',
};

export default function MapaPropriedade({ areas = [], funcionarios = [], alertas = [] }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-muted">
      <div
        className="absolute inset-0 opacity-60 dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(#c8d4c0 1px, transparent 1px), linear-gradient(90deg, #c8d4c0 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {areas.map((a) => (
        <div
          key={a.id}
          className="absolute rounded-xl border-2 border-emerald-600/30 bg-emerald-500/10 p-2 dark:border-emerald-400/30 dark:bg-emerald-500/10"
          style={{ left: `${a.pos_x}%`, top: `${a.pos_y}%`, width: `${a.largura}%`, height: `${a.altura}%` }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">{a.nome}</p>
          <p className="text-[10px] text-emerald-700/70 dark:text-emerald-400/70">{a.cultura}</p>
        </div>
      ))}
      {funcionarios.map((f) => (
        <div
          key={f.id}
          className="group absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${f.pos_x || 50}%`, top: `${f.pos_y || 50}%` }}
        >
          <span className={`block h-3 w-3 rounded-full ring-2 ring-white ${DOT[f.status] || DOT.OFFLINE}`} />
          <span className="pointer-events-none absolute left-4 top-0 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-white group-hover:block">
            {f.nome} · {f.status}
          </span>
        </div>
      ))}
      {alertas.map((al) => (
        <div
          key={al.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${al.pos_x || 50}%`, top: `${al.pos_y || 50}%` }}
        >
          <span className="absolute -inset-3 animate-ping rounded-full bg-rose-400/40" />
          <span className="relative grid h-6 w-6 place-items-center rounded-full bg-rose-600 text-white ring-2 ring-white">
            <AlertTriangle className="h-3.5 w-3.5" />
          </span>
        </div>
      ))}
    </div>
  );
}