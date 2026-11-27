import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, User } from 'lucide-react';
import { format } from 'date-fns';
import StatusBadge from '@/components/StatusBadge';

export default function AlertaCard({ alerta }) {
  const alta = alerta.prioridade === 'ALTA' && alerta.status !== 'ATENDIDO';
  return (
    <Link
      to={`/ocorrencia?id=${alerta.id}`}
      className={`block rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md ${
        alta ? 'border-rose-300 ring-1 ring-rose-200 dark:border-rose-500/40 dark:ring-rose-500/20' : 'border-border'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{alerta.descricao || alerta.tipo}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" />{alerta.funcionario_nome}</span>
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{alerta.area_nome || '—'}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {alerta.data_hora ? format(new Date(alerta.data_hora), 'dd/MM HH:mm') : '—'}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <StatusBadge value={alerta.prioridade} />
          <StatusBadge value={alerta.status} />
        </div>
      </div>
    </Link>
  );
}