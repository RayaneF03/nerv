import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { ArrowLeft, MapPin, Clock, User, PhoneCall, CheckCircle2, ShieldAlert } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import MapaPropriedade from '@/components/MapaPropriedade';
import SelecionarResponsavel from '@/components/SelecionarResponsavel';

export default function Ocorrencia() {
  const id = new URLSearchParams(window.location.search).get('id');
  const [alerta, setAlerta] = useState(null);
  const [areas, setAreas] = useState([]);
  const [salvando, setSalvando] = useState(false);
  const [modal, setModal] = useState(false);

  const carregar = async () => {
    const [a, ar] = await Promise.all([base44.entities.Alerta.get(id), base44.entities.Area.list()]);
    setAlerta(a);
    setAreas(ar);
  };

  useEffect(() => { if (id) carregar(); }, [id]);

  if (!id) return <p className="py-24 text-center text-sm text-muted-foreground">Ocorrência não informada.</p>;
  if (!alerta) return <p className="py-24 text-center text-sm text-muted-foreground">Carregando ocorrência…</p>;

  const selecionarResponsavel = async (r) => {
    setSalvando(true);
    setModal(false);
    await base44.entities.Alerta.update(alerta.id, {
      status: 'EM_ATENDIMENTO',
      responsavel_acionado: `${r.nome} — ${r.funcao}`,
      acionado_em: new Date().toISOString(),
    });
    await carregar();
    setSalvando(false);
  };

  const concluir = async () => {
    setSalvando(true);
    await base44.entities.Alerta.update(alerta.id, { status: 'ATENDIDO', atendido_em: new Date().toISOString() });
    if (alerta.funcionario_id) {
      await base44.entities.Funcionario.update(alerta.funcionario_id, { status: 'NORMAL' });
    }
    await carregar();
    setSalvando(false);
  };

  const info = [
    { icon: User, label: 'Funcionário', value: `${alerta.funcionario_nome || '—'} (${alerta.matricula || '—'})` },
    { icon: ShieldAlert, label: 'Evento', value: alerta.descricao || alerta.tipo },
    { icon: Clock, label: 'Data e hora', value: alerta.data_hora ? format(new Date(alerta.data_hora), "dd/MM/yyyy 'às' HH:mm") : '—' },
    { icon: MapPin, label: 'Área', value: alerta.area_nome || '—' },
    { icon: MapPin, label: 'Localização', value: alerta.latitude ? `${alerta.latitude.toFixed(4)}, ${alerta.longitude.toFixed(4)}` : 'Indisponível' },
    { icon: PhoneCall, label: 'Resposta no dispositivo', value: alerta.respondeu ? 'Trabalhador respondeu' : 'Sem resposta' },
  ];

  return (
    <>
      <Link to="/alertas" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Voltar aos alertas
      </Link>

      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">Ocorrência de segurança</p>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
              {alerta.descricao || alerta.tipo}
            </h1>
          </div>
          <div className="flex gap-2">
            <StatusBadge value={alerta.prioridade} />
            <StatusBadge value={alerta.status} />
          </div>
        </div>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-3">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
                <dd className="text-sm font-medium text-foreground">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        {alerta.responsavel_acionado && (
          <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            Responsável acionado: <strong>{alerta.responsavel_acionado}</strong>
            {alerta.acionado_em && ` · ${format(new Date(alerta.acionado_em), 'HH:mm')}`}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {alerta.status === 'AGUARDANDO' && (
            <button
              onClick={() => setModal(true)}
              disabled={salvando}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              <PhoneCall className="h-4 w-4" /> Acionar responsável
            </button>
          )}
          {alerta.status !== 'ATENDIDO' && (
            <button
              onClick={concluir}
              disabled={salvando}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" /> Marcar como atendida
            </button>
          )}
          {alerta.funcionario_id && (
            <Link
              to={`/funcionario?id=${alerta.funcionario_id}`}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground ring-1 ring-border hover:bg-muted"
            >
              Ver funcionário
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-card p-5 shadow-sm">
        <p className="mb-4 text-sm font-medium text-foreground">Localização da ocorrência</p>
        <MapaPropriedade areas={areas} alertas={[alerta]} />
      </div>

      {modal && <SelecionarResponsavel onSelect={selecionarResponsavel} onClose={() => setModal(false)} />}
    </>
  );
}