import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import MapaPropriedade from '@/components/MapaPropriedade';
import StatusBadge from '@/components/StatusBadge';
import useAtualizacaoTempoReal from '@/hooks/useAtualizacaoTempoReal';

export default function Mapa() {
  const [dados, setDados] = useState(null);

  const carregar = async () => {
    const [areas, funcionarios, alertas] = await Promise.all([
      base44.entities.Area.list(),
      base44.entities.Funcionario.list('nome', 300),
      base44.entities.Alerta.list('-data_hora', 100),
    ]);
    setDados({ areas, funcionarios, alertas: alertas.filter((a) => a.status !== 'ATENDIDO') });
  };

  useAtualizacaoTempoReal(['Area', 'Funcionario', 'Alerta'], carregar);

  if (!dados) return <p className="py-24 text-center text-sm text-muted-foreground">Carregando mapa…</p>;

  return (
    <>
      <PageHeader title="Mapa da propriedade" subtitle="Talhões, equipes em campo e ocorrências ativas. Localização simulada no protótipo." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 shadow-sm lg:col-span-2">
          <MapaPropriedade {...dados} />
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Normal</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Atenção</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Alerta</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-slate-400" /> Offline</span>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <p className="mb-4 text-sm font-medium text-foreground">Áreas / talhões</p>
            <ul className="divide-y divide-border text-sm">
              {dados.areas.map((a) => (
                <li key={a.id} className="py-2.5">
                  <p className="font-medium text-foreground">{a.nome}</p>
                  <p className="text-xs text-muted-foreground">{a.cultura} · Resp. {a.responsavel}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <p className="mb-4 text-sm font-medium text-foreground">Ocorrências ativas no mapa</p>
            <ul className="space-y-3 text-sm">
              {dados.alertas.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-2">
                  <span className="truncate text-foreground">{a.funcionario_nome} · {a.area_nome}</span>
                  <StatusBadge value={a.prioridade} />
                </li>
              ))}
              {dados.alertas.length === 0 && <li className="py-4 text-center text-xs text-muted-foreground">Nenhuma ocorrência ativa.</li>}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}