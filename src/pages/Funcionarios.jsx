import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Search, Settings2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import FiltroSelect from '@/components/filtros/FiltroSelect';
import ConfigMonitoramento from '@/components/dispositivos/ConfigMonitoramento';
import useConfigMonitoramento from '@/hooks/useConfigMonitoramento';

export default function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [busca, setBusca] = useState('');
  const [filtroTurno, setFiltroTurno] = useState('todos');
  const [filtroStatus, setFiltroStatus] = useState('todos');
  const [filtroArea, setFiltroArea] = useState('todos');
  const [config, salvarConfig] = useConfigMonitoramento();
  const [configAberta, setConfigAberta] = useState(false);

  useEffect(() => {
    base44.entities.Funcionario.list('nome', 300).then(setFuncionarios);
  }, []);

  const lista = funcionarios.filter((f) =>
    `${f.nome} ${f.matricula} ${f.cargo} ${f.area_nome}`.toLowerCase().includes(busca.toLowerCase())
    && (filtroTurno === 'todos' || f.turno === filtroTurno)
    && (filtroStatus === 'todos' || f.status === filtroStatus)
    && (filtroArea === 'todos' || f.area_nome === filtroArea)
  );

  return (
    <>
      <PageHeader title="Funcionários monitorados" subtitle="Informações operacionais e de segurança. Dados sensíveis de saúde não são exibidos.">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, matrícula ou área"
              className="w-72 rounded-xl border border-border bg-card py-2.5 pl-9 pr-3 text-sm text-foreground outline-none focus:border-emerald-500"
            />
          </div>
          <Button variant="outline" size="sm" className="rounded" onClick={() => setConfigAberta(true)}>
            <Settings2 className="mr-1.5 h-3.5 w-3.5" /> Configurar
          </Button>
        </div>
      </PageHeader>

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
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
          label="Status"
          valor={filtroStatus}
          onValorChange={setFiltroStatus}
          opcoes={[
            { value: 'todos', label: 'Todos' },
            ...[...new Set(funcionarios.map((f) => f.status).filter(Boolean))].map((s) => ({ value: s, label: s })),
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

      <ConfigMonitoramento
        aberto={configAberta}
        onOpenChange={setConfigAberta}
        intervalo={config?.intervalo ?? 30}
        limiarCritico={config?.limiarCritico ?? 20}
        onSalvar={(novoIntervalo, novoLimiar) => {
          salvarConfig({ intervalo: novoIntervalo, limiarCritico: novoLimiar });
          toast.success('Configuração do monitoramento salva.');
        }}
      />

      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Nome</th>
              <th className="px-5 py-3 font-medium">Matrícula</th>
              <th className="px-5 py-3 font-medium">Cargo</th>
              <th className="px-5 py-3 font-medium">Área</th>
              <th className="px-5 py-3 font-medium">Dispositivo</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Última atualização</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {lista.map((f) => (
              <tr key={f.id} className="cursor-pointer hover:bg-muted/40">
                <td className="px-5 py-3.5">
                  <Link to={`/funcionario?id=${f.id}`} className="font-medium text-foreground hover:underline">
                    {f.nome}
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-muted-foreground">{f.matricula}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{f.cargo}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{f.area_nome}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">{f.dispositivo_codigo}</td>
                <td className="px-5 py-3.5"><StatusBadge value={f.status} /></td>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {f.ultima_atualizacao ? format(new Date(f.ultima_atualizacao), 'dd/MM HH:mm') : '—'}
                </td>
              </tr>
            ))}
            {lista.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-muted-foreground">Nenhum funcionário encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}