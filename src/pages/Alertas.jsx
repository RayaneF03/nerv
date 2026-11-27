import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import PageHeader from '@/components/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import KanbanOcorrencias from '@/components/KanbanOcorrencias';
import { LayoutGrid, Table as TableIcon } from 'lucide-react';
import useAtualizacaoTempoReal from '@/hooks/useAtualizacaoTempoReal';

const FILTROS = [
  { key: 'ATIVOS', label: 'Ativos' },
  { key: 'AGUARDANDO', label: 'Aguardando' },
  { key: 'EM_ATENDIMENTO', label: 'Em atendimento' },
  { key: 'ATENDIDO', label: 'Atendidos' },
  { key: 'TODOS', label: 'Todos' },
];

export default function Alertas() {
  const [alertas, setAlertas] = useState([]);
  const [filtro, setFiltro] = useState('ATIVOS');
  const [visao, setVisao] = useState('tabela');

  const carregar = async () => setAlertas(await base44.entities.Alerta.list('-data_hora', 200));

  useAtualizacaoTempoReal(['Alerta'], carregar);

  const atender = async (id) => {
    await base44.entities.Alerta.update(id, { status: 'ATENDIDO', atendido_em: new Date().toISOString() });
    carregar();
  };

  const mover = async (id, novoStatus) => {
    const patch = { status: novoStatus };
    if (novoStatus === 'ATENDIDO') patch.atendido_em = new Date().toISOString();
    await base44.entities.Alerta.update(id, patch);
    carregar();
  };

  const lista = alertas.filter((a) =>
    filtro === 'TODOS' ? true : filtro === 'ATIVOS' ? a.status !== 'ATENDIDO' : a.status === filtro
  );

  return (
    <>
      <PageHeader title="Alertas de segurança" subtitle="Ocorrências geradas por eventos do NERV Wear e ações da equipe responsável." />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-border bg-card p-1">
          <button
            onClick={() => setVisao('tabela')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              visao === 'tabela' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            <TableIcon className="h-3.5 w-3.5" /> Tabela
          </button>
          <button
            onClick={() => setVisao('kanban')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              visao === 'kanban' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Quadro
          </button>
        </div>

        {visao === 'tabela' && (
          <div className="flex flex-wrap gap-2">
            {FILTROS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFiltro(f.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filtro === f.key ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground ring-1 ring-border hover:bg-muted'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {visao === 'kanban' && <KanbanOcorrencias alertas={alertas} onMover={mover} />}

      {visao === 'tabela' && (
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Funcionário</th>
              <th className="px-5 py-3 font-medium">Evento</th>
              <th className="px-5 py-3 font-medium">Área</th>
              <th className="px-5 py-3 font-medium">Horário</th>
              <th className="px-5 py-3 font-medium">Prioridade</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {lista.map((a) => (
              <tr key={a.id} className="hover:bg-muted/40">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-foreground">{a.funcionario_nome}</p>
                  <p className="text-xs text-muted-foreground">{a.matricula}</p>
                </td>
                <td className="px-5 py-3.5 text-muted-foreground">{a.descricao || a.tipo}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{a.area_nome || '—'}</td>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {a.data_hora ? format(new Date(a.data_hora), 'dd/MM HH:mm') : '—'}
                </td>
                <td className="px-5 py-3.5"><StatusBadge value={a.prioridade} /></td>
                <td className="px-5 py-3.5"><StatusBadge value={a.status} /></td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/ocorrencia?id=${a.id}`}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground ring-1 ring-border hover:bg-muted"
                    >
                      Ocorrência
                    </Link>
                    {a.status !== 'ATENDIDO' && (
                      <button
                        onClick={() => atender(a.id)}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                      >
                        Atendido
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {lista.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-muted-foreground">Nenhum alerta neste filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      )}
    </>
  );
}