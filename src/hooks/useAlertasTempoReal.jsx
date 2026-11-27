import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Bell } from 'lucide-react';
import { base44 } from '@/api/base44Client';

// Notificações em tempo real: novo alerta cai na hora (inscrição via SDK).
// Centralizado aqui para ambos os layouts (admin e funcionário).
export default function useAlertasTempoReal() {
  const navigate = useNavigate();
  const vistos = useRef(new Set());

  useEffect(() => {
    base44.entities.Alerta.list('-data_hora', 50).then((existentes) => {
      existentes.forEach((a) => vistos.current.add(a.id));
    });

    const unsubscribe = base44.entities.Alerta.subscribe((event) => {
      if (event.type !== 'create') return;
      const a = event.data;
      if (!a || vistos.current.has(a.id)) return;
      vistos.current.add(a.id);
      const alta = a.prioridade === 'ALTA';
      toast.custom(
        (t) => (
          <div className="flex w-full max-w-sm items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-lg">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
              <Bell className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">
                {alta ? '⚠️ Alerta de segurança' : 'Novo alerta'} · {a.prioridade}
              </p>
              <p className="mt-0.5 truncate text-sm text-foreground">{a.descricao || a.tipo}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{a.funcionario_nome} · {a.area_nome || '—'}</p>
              <div className="mt-2.5 flex gap-2">
                <button
                  onClick={() => { toast.dismiss(t); navigate(`/ocorrencia?id=${a.id}`); }}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
                >
                  Abrir ocorrência
                </button>
                <button
                  onClick={() => toast.dismiss(t)}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
                >
                  Dispensar
                </button>
              </div>
            </div>
          </div>
        ),
        { duration: 12000 }
      );
    });
    return unsubscribe;
  }, [navigate]);
}