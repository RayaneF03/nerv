import React from 'react';

const DOT = {
  NORMAL: 'bg-emerald-500',
  ATENCAO: 'bg-amber-500',
  ALERTA: 'bg-rose-500',
  OFFLINE: 'bg-muted-foreground',
  AGUARDANDO: 'bg-rose-500',
  EM_ATENDIMENTO: 'bg-amber-500',
  ATENDIDO: 'bg-emerald-500',
};

const FILL = {
  ALTA: 'bg-rose-600 text-white',
  MEDIA: 'bg-amber-600 text-white',
  BAIXA: 'bg-slate-600 text-white',
};

const LABEL = {
  ATENCAO: 'Atenção',
  EM_ATENDIMENTO: 'Em atendimento',
  AGUARDANDO: 'Aguardando',
  ATENDIDO: 'Atendido',
  MEDIA: 'Média',
};

export default function StatusBadge({ value }) {
  if (!value) return null;
  const label = LABEL[value] || value.replace(/_/g, ' ');

  if (FILL[value]) {
    return (
      <span className={`inline-flex items-center rounded-sm px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${FILL[value]}`}>
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-foreground">
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[value] || 'bg-muted-foreground'}`} />
      {label}
    </span>
  );
}