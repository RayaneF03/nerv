import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import PageHeader from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeartPulse, Stethoscope, Sofa, X, Brain, BellPlus, CalendarPlus, CalendarClock } from 'lucide-react';
import GraficoEvolucaoEstresse from '@/components/GraficoEvolucaoEstresse';
import AgendarReuniao from '@/components/AgendarReuniao';
import RelatorioBemEstar from '@/components/RelatorioBemEstar';
import { criarAlertaPreventivo } from '@/lib/nerv';
import useAtualizacaoTempoReal from '@/hooks/useAtualizacaoTempoReal';

const SOCIO_COR = {
  ESTAVEL: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  ATENTO: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  CRITICO: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};
const SOCIO_LABEL = { ESTAVEL: 'Estável', ATENTO: 'Atento', CRITICO: 'Crítico' };
const ENC_LABEL = { NENHUM: 'Nenhum', TERAPEUTA: 'Com terapeuta', SETOR_TRANQUILO: 'Setor tranquilo' };
const REUNIAO_LABEL = { CHECKIN: 'Check-in', TERAPEUTA: 'Terapeuta' };

function corEstresse(v) {
  if (v >= 70) return 'bg-rose-500';
  if (v >= 40) return 'bg-amber-500';
  return 'bg-emerald-500';
}

export default function BemEstar() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [leituras, setLeituras] = useState([]);
  const [reunioes, setReunioes] = useState([]);
  const [atualizando, setAtualizando] = useState('');
  const [criandoAlerta, setCriandoAlerta] = useState('');
  const [graficoAlvo, setGraficoAlvo] = useState('');
  const [alvoReuniao, setAlvoReuniao] = useState(null);

  const load = async () => {
    const [f, l, r] = await Promise.all([
      base44.entities.Funcionario.list('nome', 300),
      base44.entities.LeituraPulseira.list('-data_hora', 200),
      base44.entities.ReuniaoSuporte.filter({ status: 'AGENDADA' }, 'data_hora', 50),
    ]);
    setFuncionarios(f);
    setLeituras(l);
    setReunioes(r);
  };

  useAtualizacaoTempoReal(['Funcionario', 'LeituraPulseira', 'ReuniaoSuporte'], load);

  const encaminhar = async (f, encaminhamento) => {
    setAtualizando(f.id);
    try {
      await base44.entities.Funcionario.update(f.id, { encaminhamento });
      setFuncionarios((prev) => prev.map((x) => (x.id === f.id ? { ...x, encaminhamento } : x)));
    } finally {
      setAtualizando('');
    }
  };

  const alertarPreventivo = async (f) => {
    setCriandoAlerta(f.id);
    try {
      await criarAlertaPreventivo({ funcionario: f });
    } finally {
      setCriandoAlerta('');
    }
  };

  const cancelarReuniao = async (r) => {
    await base44.entities.ReuniaoSuporte.update(r.id, { status: 'CANCELADA' });
    setReunioes((prev) => prev.filter((x) => x.id !== r.id));
  };

  const criticos = funcionarios.filter((f) => (f.estresse || 0) >= 70 || f.socioemocional === 'CRITICO');
  const media = funcionarios.length
    ? Math.round(funcionarios.reduce((s, f) => s + (f.estresse || 0), 0) / funcionarios.length)
    : 0;

  return (
    <>
      <PageHeader
        title="Bem-estar socioemocional"
        subtitle="Acompanhe a evolução do estresse da equipe, identifique quem precisa de apoio e agende suporte antes que vire incidente."
      >
        <div className="flex flex-wrap gap-2">
          <RelatorioBemEstar />
          <Link
            to="/ia-preventiva"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            <Brain className="h-4 w-4" /> Análise da IA
          </Link>
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><HeartPulse className="h-4 w-4 text-rose-500" /> Estresse médio</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{media}<span className="text-base text-muted-foreground">/100</span></p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Em estado crítico</p>
          <p className="mt-1 text-2xl font-semibold text-rose-600 dark:text-rose-400">{criticos.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Com encaminhamento</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{funcionarios.filter((f) => f.encaminhamento && f.encaminhamento !== 'NENHUM').length}</p>
        </Card>
        <Card className="p-4">
          <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><CalendarClock className="h-4 w-4 text-muted-foreground" /> Reuniões agendadas</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{reunioes.length}</p>
        </Card>
      </div>

      {/* Gráfico de evolução */}
      <Card className="mt-6 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground">Evolução do estresse</p>
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted-foreground">Ver:</label>
            <select
              value={graficoAlvo}
              onChange={(e) => setGraficoAlvo(e.target.value)}
              className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground"
            >
              <option value="">Equipe (média)</option>
              {funcionarios.map((f) => (
                <option key={f.id} value={f.id}>{f.nome}</option>
              ))}
            </select>
          </div>
        </div>
        <GraficoEvolucaoEstresse leituras={leituras} funcionarioId={graficoAlvo || undefined} />
        <p className="mt-3 text-xs text-muted-foreground">Linha verde = nível de estresse (0-100). Limite crítico em 70, atenção em 40. Gere leituras no Simulador (pulseira).</p>
      </Card>

      {/* Precisa de apoio */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-medium text-foreground">Precisa de apoio agora</p>
        {criticos.length === 0 ? (
          <Card className="p-6 text-center text-sm text-muted-foreground">Ninguém em estado crítico no momento. 🌱</Card>
        ) : (
          <div className="space-y-3">
            {criticos.map((f) => {
              const est = f.estresse || 0;
              return (
                <Card key={f.id} className="border-rose-300 p-4 dark:border-rose-500/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/funcionario?id=${f.id}`} className="font-medium text-foreground hover:underline">{f.nome}</Link>
                      <p className="text-xs text-muted-foreground">Estresse {est}/100 · {f.area_nome || '—'}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => alertarPreventivo(f)} disabled={criandoAlerta === f.id}>
                        <BellPlus className="mr-1.5 h-3.5 w-3.5" /> {criandoAlerta === f.id ? 'Criando…' : 'Alerta preventivo'}
                      </Button>
                      <Button size="sm" onClick={() => setAlvoReuniao(f)}>
                        <CalendarPlus className="mr-1.5 h-3.5 w-3.5" /> Agendar suporte
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Reuniões agendadas */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-medium text-foreground">Reuniões de suporte agendadas</p>
        <Card className="p-5">
          <div className="space-y-2.5">
            {reunioes.map((r) => (
              <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{r.funcionario_nome}</p>
                  <p className="text-xs text-muted-foreground">
                    {REUNIAO_LABEL[r.tipo] || r.tipo} · {r.data_hora ? format(new Date(r.data_hora), "dd/MM/yyyy 'às' HH:mm") : '—'}
                    {r.observacoes ? ` · ${r.observacoes}` : ''}
                  </p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => cancelarReuniao(r)}>
                  <X className="mr-1.5 h-3.5 w-3.5" /> Cancelar
                </Button>
              </div>
            ))}
            {reunioes.length === 0 && <p className="py-6 text-center text-xs text-muted-foreground">Nenhuma reunião agendada.</p>}
          </div>
        </Card>
      </div>

      {/* Lista completa com encaminhamento */}
      <div className="mt-6 space-y-3">
        <p className="text-sm font-medium text-foreground">Equipe</p>
        {funcionarios.map((f) => {
          const est = f.estresse || 0;
          return (
            <Card key={f.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <Link to={`/funcionario?id=${f.id}`} className="font-medium text-foreground hover:underline">{f.nome}</Link>
                  <p className="text-xs text-muted-foreground">{f.cargo || '—'} · {f.area_nome || '—'}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${SOCIO_COR[f.socioemocional] || SOCIO_COR.ESTAVEL}`}>
                  {SOCIO_LABEL[f.socioemocional] || 'Estável'}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs text-muted-foreground">Estresse</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${corEstresse(est)}`} style={{ width: `${est}%` }} />
                </div>
                <span className="w-10 text-right text-sm font-semibold text-foreground">{est}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  Encaminhamento: <span className="font-medium text-foreground">{ENC_LABEL[f.encaminhamento] || 'Nenhum'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant={f.encaminhamento === 'TERAPEUTA' ? 'default' : 'outline'}
                    onClick={() => encaminhar(f, f.encaminhamento === 'TERAPEUTA' ? 'NENHUM' : 'TERAPEUTA')}
                    disabled={atualizando === f.id}
                  >
                    <Stethoscope className="mr-1.5 h-3.5 w-3.5" /> Terapeuta
                  </Button>
                  <Button
                    size="sm"
                    variant={f.encaminhamento === 'SETOR_TRANQUILO' ? 'default' : 'outline'}
                    onClick={() => encaminhar(f, f.encaminhamento === 'SETOR_TRANQUILO' ? 'NENHUM' : 'SETOR_TRANQUILO')}
                    disabled={atualizando === f.id}
                  >
                    <Sofa className="mr-1.5 h-3.5 w-3.5" /> Setor tranquilo
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setAlvoReuniao(f)}>
                    <CalendarPlus className="mr-1.5 h-3.5 w-3.5" /> Reunião
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
        {funcionarios.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">Nenhum funcionário carregado.</p>}
      </div>

      <AgendarReuniao open={!!alvoReuniao} onOpenChange={(o) => !o && setAlvoReuniao(null)} funcionario={alvoReuniao} onAgendado={load} />
    </>
  );
}