import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Play, Square, RotateCcw, Settings2, RadioTower } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import ItemDispositivo from './ItemDispositivo';
import ConfigMonitoramento from './ConfigMonitoramento';
import FiltroSelect from '@/components/filtros/FiltroSelect';
import useConfigMonitoramento from '@/hooks/useConfigMonitoramento';

// Painel tático: bateria e sinal de todos os NERV Wear em tempo real,
// com controles de iniciar/parar/reiniciar/configurar.
export default function PainelDispositivos() {
  const [dispositivos, setDispositivos] = useState(null);
  const [monitorando, setMonitorando] = useState(true);
  const [config, salvarConfig] = useConfigMonitoramento();
  const [configAberta, setConfigAberta] = useState(false);

  // Filtros rápidos (turno e área vêm do funcionário vinculado ao dispositivo)
  const [funcionarios, setFuncionarios] = useState([]);
  const [filtroStatus, setFiltroStatus] = useState('todos');
  const [filtroTurno, setFiltroTurno] = useState('todos');
  const [filtroArea, setFiltroArea] = useState('todos');

  const intervalo = config?.intervalo ?? 30;
  const limiarCritico = config?.limiarCritico ?? 20;

  const carregar = async () => {
    const lista = await base44.entities.Dispositivo.list('', 300);
    setDispositivos(lista);
  };
  const carregarRef = useRef(carregar);
  carregarRef.current = carregar;

  useEffect(() => {
    base44.entities.Funcionario.list('', 300).then(setFuncionarios).catch(() => {});
  }, []);

  useEffect(() => {
    if (!monitorando || !config) return;
    carregarRef.current();

    const t = setInterval(() => carregarRef.current(), intervalo * 1000);

    // Recarga por evento em tempo real, com debounce de 1s para rajadas.
    let agendado = null;
    const planejar = () => {
      if (agendado) return;
      agendado = setTimeout(() => {
        agendado = null;
        carregarRef.current();
      }, 1000);
    };
    const unsub = base44.entities.Dispositivo.subscribe(() => planejar());

    return () => {
      clearInterval(t);
      if (agendado) clearTimeout(agendado);
      if (unsub) unsub();
    };
  }, [monitorando, intervalo]);

  const iniciar = () => {
    setMonitorando(true);
    toast.success('Monitoramento de dispositivos iniciado.');
  };

  const parar = () => {
    setMonitorando(false);
    toast('Monitoramento de dispositivos parado.');
  };

  const reiniciar = () => {
    setMonitorando(false);
    setTimeout(() => setMonitorando(true), 400);
    toast('Monitoramento de dispositivos reiniciado.');
  };

  const donoPorDispositivo = {};
  funcionarios.forEach((f) => {
    if (f.dispositivo_codigo) donoPorDispositivo[f.dispositivo_codigo] = f;
  });

  const filtrados = (dispositivos ?? []).filter((d) => {
    if (filtroStatus !== 'todos' && !!d.conectado !== (filtroStatus === 'online')) return false;
    const dono = donoPorDispositivo[d.codigo];
    if (filtroTurno !== 'todos' && dono?.turno !== filtroTurno) return false;
    if (filtroArea !== 'todos' && dono?.area_nome !== filtroArea) return false;
    return true;
  });

  const ordenados = [...filtrados].sort((a, b) => {
    if ((a.conectado ?? true) !== (b.conectado ?? true)) return a.conectado ? 1 : -1;
    return (a.bateria ?? 0) - (b.bateria ?? 0);
  });
  const online = ordenados.filter((d) => d.conectado).length;
  const bateriaMedia = ordenados.length
    ? Math.round(ordenados.reduce((s, d) => s + (d.bateria ?? 0), 0) / ordenados.length)
    : 0;

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <RadioTower className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium text-foreground">Painel tático · NERV Wear</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {ordenados.length} dispositivos · {online} online · bateria média {bateriaMedia}%
            </p>
          </div>
          <span className="flex items-center gap-1.5 pl-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                monitorando ? 'animate-pulse bg-emerald-500' : 'bg-rose-600'
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {monitorando ? 'monitorando' : 'parado'}
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" className="rounded" onClick={iniciar} disabled={monitorando}>
            <Play className="mr-1.5 h-3.5 w-3.5" /> Iniciar
          </Button>
          <Button size="sm" variant="outline" className="rounded" onClick={parar} disabled={!monitorando}>
            <Square className="mr-1.5 h-3.5 w-3.5" /> Parar
          </Button>
          <Button size="sm" variant="outline" className="rounded" onClick={reiniciar}>
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Reiniciar
          </Button>
          <Button size="sm" variant="outline" className="rounded" onClick={() => setConfigAberta(true)}>
            <Settings2 className="mr-1.5 h-3.5 w-3.5" /> Configurar
          </Button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-3">
        <FiltroSelect
          label="Conexão"
          valor={filtroStatus}
          onValorChange={setFiltroStatus}
          opcoes={[
            { value: 'todos', label: 'Todas' },
            { value: 'online', label: 'Conectados' },
            { value: 'offline', label: 'Desconectados' },
          ]}
        />
        <FiltroSelect
          label="Turno"
          valor={filtroTurno}
          onValorChange={setFiltroTurno}
          opcoes={[
            { value: 'todos', label: 'Todos' },
            ...[...new Set(funcionarios.map((f) => f.turno).filter(Boolean))].map((t) => ({ value: t, label: t })),
          ]}
        />
        <FiltroSelect
          label="Área"
          valor={filtroArea}
          onValorChange={setFiltroArea}
          opcoes={[
            { value: 'todos', label: 'Todas' },
            ...[...new Set(funcionarios.map((f) => f.area_nome).filter(Boolean))].map((a) => ({ value: a, label: a })),
          ]}
        />
      </div>

      <div className="max-h-80 space-y-2 overflow-y-auto pr-1 sm:grid sm:grid-cols-2 sm:gap-2 sm:space-y-0">
        {ordenados.map((d) => (
          <ItemDispositivo key={d.id} dispositivo={d} limiarCritico={limiarCritico} />
        ))}
        {dispositivos && dispositivos.length === 0 && (
          <p className="col-span-2 py-6 text-center text-xs text-muted-foreground">
            Nenhum dispositivo NERV Wear encontrado com os filtros atuais.
          </p>
        )}
        {dispositivos === null && (
          <p className="col-span-2 py-6 text-center text-xs text-muted-foreground">Carregando dispositivos…</p>
        )}
        {!monitorando && dispositivos && (
          <p className="col-span-2 pt-2 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:pb-2">
            Atualização em tempo real pausada — pressione Iniciar para retomar
          </p>
        )}
      </div>

      <ConfigMonitoramento
        aberto={configAberta}
        onOpenChange={setConfigAberta}
        intervalo={intervalo}
        limiarCritico={limiarCritico}
        onSalvar={(novoIntervalo, novoLimiar) => {
          salvarConfig({ intervalo: novoIntervalo, limiarCritico: novoLimiar });
          toast.success('Configuração do monitoramento salva.');
        }}
      />
    </div>
  );
}