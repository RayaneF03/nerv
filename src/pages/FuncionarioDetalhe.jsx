import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { ArrowLeft, Lock, HeartPulse } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';
import AlertaCard from '@/components/AlertaCard';
import { TIPO_LABEL, SOCIOEMOCIONAL_LABEL, ENCAMINHAMENTO_LABEL } from '@/lib/nerv';

export default function FuncionarioDetalhe() {
  const id = new URLSearchParams(window.location.search).get('id');
  const [funcionario, setFuncionario] = useState(null);
  const [alertas, setAlertas] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [leituras, setLeituras] = useState([]);

  useEffect(() => {
    if (!id) return;
    base44.entities.Funcionario.get(id).then(setFuncionario);
    base44.entities.Alerta.filter({ funcionario_id: id }, '-data_hora', 20).then(setAlertas);
    base44.entities.HistoricoEvento.filter({ funcionario_id: id }, '-data_hora', 20).then(setEventos);
    base44.entities.LeituraPulseira.filter({ funcionario_id: id }, '-data_hora', 10).then(setLeituras);
  }, [id]);

  if (!id) return <p className="py-24 text-center text-sm text-muted-foreground">Funcionário não informado.</p>;
  if (!funcionario) return <p className="py-24 text-center text-sm text-muted-foreground">Carregando…</p>;

  const campos = [
    ['Matrícula', funcionario.matricula],
    ['Cargo', funcionario.cargo],
    ['Área', funcionario.area_nome],
    ['Turno', funcionario.turno],
    ['Dispositivo', funcionario.dispositivo_codigo],
    ['Contato de emergência', funcionario.telefone_emergencia],
  ].filter(([label, value]) => value || label !== 'Contato de emergência');

  return (
    <>
      <Link to="/funcionarios" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Voltar aos funcionários
      </Link>

      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">{funcionario.nome}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{funcionario.cargo} · {funcionario.area_nome}</p>
          </div>
          <StatusBadge value={funcionario.status} />
        </div>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {campos.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
              <dd className="text-sm font-medium text-foreground">{value || '—'}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 flex items-start gap-2 rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Informações de saúde são sensíveis e de acesso restrito. Esta tela exibe apenas dados operacionais e de
          segurança necessários ao atendimento, conforme a LGPD.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-card p-5 shadow-sm">
        <p className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
          <HeartPulse className="h-4 w-4 text-rose-500" /> Bem-estar socioemocional
        </p>
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Nível de estresse</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${(funcionario.estresse || 0) >= 70 ? 'bg-rose-500' : (funcionario.estresse || 0) >= 40 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${funcionario.estresse || 0}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-foreground">{funcionario.estresse ?? 0}</span>
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Socioemocional</p>
            <p className="mt-2 text-sm font-medium text-foreground">{SOCIOEMOCIONAL_LABEL[funcionario.socioemocional] || 'Estável'}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Encaminhamento</p>
            <p className="mt-2 text-sm font-medium text-foreground">{ENCAMINHAMENTO_LABEL[funcionario.encaminhamento] || 'Nenhum'}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
          <p className="mb-4 text-sm font-medium text-foreground">Histórico de ocorrências</p>
          <div className="space-y-3">
            {alertas.map((a) => <AlertaCard key={a.id} alerta={a} />)}
            {alertas.length === 0 && <p className="py-6 text-center text-xs text-muted-foreground">Nenhuma ocorrência registrada.</p>}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
          <p className="mb-4 text-sm font-medium text-foreground">Eventos do dispositivo</p>
          <ul className="divide-y divide-border text-sm">
            {eventos.map((e) => (
              <li key={e.id} className="flex items-center justify-between py-2.5">
                <span className="text-foreground">{TIPO_LABEL[e.tipo] || e.tipo}</span>
                <span className="text-xs text-muted-foreground">
                  {e.data_hora ? format(new Date(e.data_hora), 'dd/MM HH:mm') : '—'}
                </span>
              </li>
            ))}
            {eventos.length === 0 && <li className="py-6 text-center text-xs text-muted-foreground">Sem eventos.</li>}
          </ul>

          <p className="mb-3 mt-5 border-t border-border pt-4 text-sm font-medium text-foreground">Leituras da pulseira</p>
          <ul className="space-y-2 text-xs">
            {leituras.map((lr) => (
              <li key={lr.id} className="flex items-center justify-between">
                <span className="text-foreground">
                  estresse {lr.estresse} · mov. {lr.movimento ? 'sim' : 'não'} · risco {lr.risco ? 'sim' : 'não'}
                </span>
                <span className="text-muted-foreground">{lr.data_hora ? format(new Date(lr.data_hora), 'dd/MM HH:mm') : '—'}</span>
              </li>
            ))}
            {leituras.length === 0 && <li className="py-4 text-center text-xs text-muted-foreground">Sem leituras da pulseira.</li>}
          </ul>
        </div>
      </div>
    </>
  );
}