import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Users, Watch, Siren, ClipboardList } from 'lucide-react';
import { isToday } from 'date-fns';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import AlertaCard from '@/components/AlertaCard';
import MapaPropriedade from '@/components/MapaPropriedade';
import GraficoOcorrencias from '@/components/GraficoOcorrencias';
import PainelDispositivos from '@/components/dispositivos/PainelDispositivos';
import StatusBadge from '@/components/StatusBadge';
import useAtualizacaoTempoReal from '@/hooks/useAtualizacaoTempoReal';

export default function Dashboard() {
  const [dados, setDados] = useState(null);

  const carregar = async () => {
    const [funcionarios, dispositivos, alertas, areas] = await Promise.all([
      base44.entities.Funcionario.list('-ultima_atualizacao', 300),
      base44.entities.Dispositivo.list('', 300),
      base44.entities.Alerta.list('-data_hora', 100),
      base44.entities.Area.list(),
    ]);
    setDados({ funcionarios, dispositivos, alertas, areas });
  };

  useAtualizacaoTempoReal(['Funcionario', 'Dispositivo', 'Alerta'], carregar);

  if (!dados) {
    return <div className="py-24 text-center text-sm text-muted-foreground">Carregando painel operacional…</div>;
  }

  const { funcionarios, dispositivos, alertas, areas } = dados;
  const ativos = alertas.filter((a) => a.status !== 'ATENDIDO');
  const hoje = alertas.filter((a) => a.data_hora && isToday(new Date(a.data_hora)));
  const contagem = ['NORMAL', 'ATENCAO', 'ALERTA', 'OFFLINE'].map((s) => ({
    status: s,
    total: funcionarios.filter((f) => f.status === s).length,
  }));

  return (
    <>
      <PageHeader
        title="Centro de Operações NERV"
        subtitle="Monitoramento de segurança ocupacional em campo. Dados atualizados automaticamente."
      >
        <Link
          to="/simulador"
          className="rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Abrir Simulador NERV Wear
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Funcionários monitorados" value={funcionarios.length} hint="Ativos no turno" />
        <StatCard
          icon={Watch}
          label="Dispositivos conectados"
          value={dispositivos.filter((d) => d.conectado).length}
          hint={`de ${dispositivos.length} registrados`}
          accent="slate"
        />
        <StatCard icon={Siren} label="Alertas ativos" value={ativos.length} hint="Aguardando ou em atendimento" accent="rose" />
        <StatCard icon={ClipboardList} label="Ocorrências hoje" value={hoje.length} hint="Registradas no dia" accent="amber" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Mapa da propriedade</p>
              <Link to="/mapa" className="text-xs font-medium text-foreground hover:underline">Ver completo</Link>
            </div>
            <MapaPropriedade areas={areas} funcionarios={funcionarios} alertas={ativos} />
          </div>
          <GraficoOcorrencias alertas={alertas} />
          <PainelDispositivos />
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Alertas recentes</p>
              <Link to="/alertas" className="text-xs font-medium text-foreground hover:underline">Todos</Link>
            </div>
            <div className="space-y-3">
              {alertas.slice(0, 4).map((a) => <AlertaCard key={a.id} alerta={a} />)}
              {alertas.length === 0 && <p className="py-6 text-center text-xs text-muted-foreground">Nenhum alerta registrado.</p>}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <p className="mb-4 text-sm font-medium text-foreground">Status dos funcionários</p>
            <div className="space-y-3">
              {contagem.map(({ status, total }) => (
                <div key={status} className="flex items-center justify-between">
                  <StatusBadge value={status} />
                  <span className="text-sm font-semibold text-foreground">{total}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}