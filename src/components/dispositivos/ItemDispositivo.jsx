import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Uma linha do painel tático: sinal de conexão + nível de bateria do dispositivo.
export default function ItemDispositivo({ dispositivo, limiarCritico }) {
  const bateria = dispositivo.bateria ?? 0;
  const corBarra = bateria <= limiarCritico
    ? 'bg-rose-600'
    : bateria <= 40
      ? 'bg-amber-600'
      : 'bg-emerald-600';

  return (
    <div className="rounded border border-border/70 bg-background/40 px-3 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs font-medium text-foreground">{dispositivo.codigo}</p>
          <p className="truncate text-xs text-muted-foreground">
            {dispositivo.funcionario_nome || 'Sem vínculo'} · {dispositivo.modelo}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${dispositivo.conectado ? 'bg-emerald-500' : 'bg-rose-600'}`} />
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {dispositivo.conectado ? 'SINAL OK' : 'SEM SINAL'}
          </span>
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-2.5">
        <div className="h-1 flex-1 overflow-hidden bg-muted">
          <div className={`h-full ${corBarra}`} style={{ width: `${Math.min(100, Math.max(2, bateria))}%` }} />
        </div>
        <span className="font-mono text-xs tabular-nums text-foreground">{bateria}%</span>
      </div>
      {dispositivo.ultimo_sinal && (
        <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
          Último sinal {formatDistanceToNow(new Date(dispositivo.ultimo_sinal), { addSuffix: true, locale: ptBR })}
        </p>
      )}
    </div>
  );
}