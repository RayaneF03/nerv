import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { PersonStanding, HandHelping, MoonStar, CheckCircle2, Watch, Activity, Radio, Wifi } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { registrarEvento, registrarLeituraPulseira, TIPO_LABEL } from '@/lib/nerv';

const ACOES = [
  { tipo: 'QUEDA', label: 'Simular queda', icon: PersonStanding, cor: 'bg-rose-600 hover:bg-rose-700' },
  { tipo: 'PEDIDO_AJUDA', label: 'Simular pedido de ajuda', icon: HandHelping, cor: 'bg-orange-600 hover:bg-orange-700' },
  { tipo: 'AUSENCIA_MOVIMENTO', label: 'Simular ausência de movimento', icon: MoonStar, cor: 'bg-amber-600 hover:bg-amber-700' },
  { tipo: 'NORMAL', label: 'Simular situação normal', icon: CheckCircle2, cor: 'bg-emerald-600 hover:bg-emerald-700' },
];

export default function Simulador() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [selecionado, setSelecionado] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [log, setLog] = useState([]);

  // Pulseira bônus (ESP32 + antena, LoRa baixa frequência)
  const [estresse, setEstresse] = useState(35);
  const [movimento, setMovimento] = useState(true);
  const [risco, setRisco] = useState(false);

  useEffect(() => {
    base44.entities.Funcionario.list('nome', 300).then((f) => {
      setFuncionarios(f);
      if (f[0]) setSelecionado(f[0].id);
    });
  }, []);

  const enviar = async (tipo) => {
    const funcionario = funcionarios.find((f) => f.id === selecionado);
    if (!funcionario) return;
    setEnviando(true);
    const { alerta, geraAlerta } = await registrarEvento({ funcionario, tipo, respondeu: tipo === 'NORMAL' });
    setLog((l) => [
      {
        id: Date.now(),
        texto: geraAlerta
          ? `Relógio · evento ${tipo} recebido de ${funcionario.nome} → alerta ${alerta.prioridade} criado`
          : `Relógio · evento ${tipo} recebido de ${funcionario.nome} → nenhum alerta necessário`,
        alertaId: alerta?.id,
      },
      ...l,
    ]);
    setEnviando(false);
  };

  const enviarPulseira = async () => {
    const funcionario = funcionarios.find((f) => f.id === selecionado);
    if (!funcionario) return;
    setEnviando(true);
    const { socioemocional } = await registrarLeituraPulseira({ funcionario, estresse, movimento, risco });
    setLog((l) => [
      {
        id: Date.now(),
        texto: `Pulseira · leitura de ${funcionario.nome}: estresse=${estresse}, movimento=${movimento ? 'sim' : 'não'}, risco=${risco ? 'sim' : 'não'} → socioemocional ${socioemocional}`,
      },
      ...l,
    ]);
    setEnviando(false);
  };

  return (
    <>
      <PageHeader
        title="Simulador NERV Wear"
        subtitle="Reproduz os eventos enviados pelos dispositivos vestíveis. O relógio cobre segurança; a pulseira bônus mede o socioemocional."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm lg:col-span-2">
          <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Funcionário / dispositivo</label>
          <select
            value={selecionado}
            onChange={(e) => setSelecionado(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-emerald-500"
          >
            {funcionarios.map((f) => (
              <option key={f.id} value={f.id}>{f.nome} — {f.dispositivo_codigo || 'sem dispositivo'} · {f.area_nome}</option>
            ))}
          </select>

          {/* Dispositivo: relógio */}
          <div className="mt-6">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Watch className="h-4 w-4 text-muted-foreground" /> Relógio NERV Wear — segurança
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {ACOES.map(({ tipo, label, icon: Icon, cor }) => (
                <button
                  key={tipo}
                  onClick={() => enviar(tipo)}
                  disabled={enviando || !selecionado}
                  className={`flex items-center gap-3 rounded-xl px-4 py-4 text-left text-sm font-medium text-white transition-colors disabled:opacity-50 ${cor}`}
                >
                  <Icon className="h-5 w-5 shrink-0" /> {label}
                </button>
              ))}
            </div>
          </div>

          {/* Dispositivo: pulseira bônus */}
          <div className="mt-6 border-t border-border pt-6">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Activity className="h-4 w-4 text-rose-500" /> Pulseira bônus — socioemocional
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Radio className="h-3.5 w-3.5" /> ESP32 + antena</span>
              <span className="inline-flex items-center gap-1"><Wifi className="h-3.5 w-3.5" /> LoRa 433MHz (baixa frequência)</span>
              <span>Envia número (estresse) + sim/não (movimento, risco)</span>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Nível de estresse (número enviado)</span>
                  <span className="font-semibold text-foreground">{estresse}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={estresse}
                  onChange={(e) => setEstresse(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-500"
                />
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <input type="checkbox" checked={movimento} onChange={(e) => setMovimento(e.target.checked)} className="accent-emerald-500" />
                  Movimento: {movimento ? 'sim' : 'não'}
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground">
                  <input type="checkbox" checked={risco} onChange={(e) => setRisco(e.target.checked)} className="accent-rose-500" />
                  Risco socioemocional: {risco ? 'sim' : 'não'}
                </label>
              </div>

              <button
                onClick={enviarPulseira}
                disabled={enviando || !selecionado}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-700 disabled:opacity-50"
              >
                <Activity className="h-4 w-4" /> Enviar leitura da pulseira
              </button>
            </div>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            Fluxo: dispositivo → processamento do evento/leitura → atualização do dashboard e do bem-estar socioemocional.
          </p>
        </div>

        <div className="rounded-lg border border-sidebar-border bg-sidebar-background p-5 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-medium text-white"><Watch className="h-4 w-4 text-white/70" /> Console de eventos</p>
          <div className="mt-4 space-y-3">
            {log.map((l) => (
              <div key={l.id} className="rounded-xl bg-white/5 p-3 text-xs text-slate-300">
                <p>{l.texto}</p>
                {l.alertaId && (
                  <Link to={`/ocorrencia?id=${l.alertaId}`} className="mt-1.5 inline-block font-medium text-white underline">
                    Abrir ocorrência →
                  </Link>
                )}
              </div>
            ))}
            {log.length === 0 && <p className="py-8 text-center text-xs text-slate-500">Nenhum evento enviado nesta sessão.</p>}
          </div>
          <ul className="mt-6 space-y-1 border-t border-white/10 pt-4 text-[11px] text-slate-500">
            {Object.entries(TIPO_LABEL).map(([k, v]) => <li key={k}>{k} · {v}</li>)}
          </ul>
        </div>
      </div>
    </>
  );
}