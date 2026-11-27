import React from 'react';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Circle, LayoutDashboard } from 'lucide-react';

const EXISTENTES = [
  { tela: 'Dashboard', oque: 'Resumo operacional: contadores, mapa da propriedade, ocorrências recentes e distribuição de status.' },
  { tela: 'Alertas', oque: 'Fila de ocorrências com prioridade, filtros por status e alternância entre tabela e Kanban.' },
  { tela: 'Ocorrência', oque: 'Detalhe do evento com acionamento do responsável adequado (níveis 1, 2 e 3) e registro de atendimento.' },
  { tela: 'Mapa', oque: 'Posições por área, último sinal conhecido e marcação de alertas ativos.' },
  { tela: 'Funcionários / Detalhe', oque: 'Cadastro, dispositivo associado, status, histórico de eventos e leituras.' },
  { tela: 'Bem-estar + IA Preventiva', oque: 'Estresse, encaminhamentos, reuniões de suporte e sugestões de intervenção.' },
  { tela: 'Simulador', oque: 'Disparo de eventos do relógio e leituras da pulseira para demonstrações e testes.' },
  { tela: 'Relatórios', oque: 'Exportação em PDF do consolidado de estresse e ocorrências por funcionário.' },
];

const EVOLUCOES = [
  'Fila priorizada por gravidade + tempo decorrido, com destaque visual para "sem resposta" e prazos estourando.',
  'Painel do evento com os dados dos sensores no momento (impacto, indicadores) e o horário da última atualização.',
  'Lista de responsáveis disponíveis no momento e estimativa de tempo de deslocamento, quando houver dados suficientes.',
  'Registro obrigatório de providências e conclusão antes de marcar a ocorrência como resolvida.',
  'Notificações push/desktop para supervisores fora do painel.',
  'Relatórios operacionais agendados (semanal/mensal) para o gestor da propriedade.',
];

const UX = [
  'Mobile-first: o supervisor da propriedade consulta pelo celular, muitas vezes na beira do campo.',
  'Alto contraste e alvos de toque grandes, pensados para uso com sol forte e mãos ocupadas.',
  'Linguagem simples e sem jargão: "Sem resposta" em vez de "timeout".',
  'Hierarquia clara: o que precisa de ação agora aparece primeiro; histórico e relatórios ficam depois.',
];

export default function TelasPlataforma() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Telas já implementadas no protótipo
        </p>
        <div className="mt-3 space-y-2.5">
          {EXISTENTES.map((t) => (
            <div key={t.tela} className="rounded-xl border border-border p-3.5">
              <p className="text-sm font-medium text-foreground">{t.tela}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{t.oque}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Circle className="h-4 w-4 text-amber-500" /> Evoluções propostas
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {EVOLUCOES.map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </Card>
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <LayoutDashboard className="h-4 w-4 text-emerald-500" /> Princípios de experiência de uso
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {UX.map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}