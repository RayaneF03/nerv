import React from 'react';
import { Card } from '@/components/ui/card';
import { Rocket, AlertTriangle } from 'lucide-react';

const ETAPAS = [
  {
    nome: 'Etapa 1 — Pulseira v1 funcional',
    prioridade: 'Alta (essencial)',
    deps: 'Nenhuma — pode começar já',
    escopo: 'Montar ESP32 + acelerômetro + botão de emergência + rádio LoRa + bateria + caixa prototipada em impressão 3D. Lógica local de detecção e confirmação.',
    riscos: 'Calibração do acelerômetro confundir trabalho braçal com queda; consumo maior que o estimado.',
    criterio: 'Um evento real gerado pela pulseira chega à plataforma e aparece como ocorrência.',
  },
  {
    nome: 'Etapa 2 — Gateway na sede',
    prioridade: 'Alta',
    deps: 'Etapa 1',
    escopo: 'Gateway LoRa com antena elevada + conexão com a plataforma; fila offline e sincronização de eventos bufferizados.',
    riscos: 'Alcance real abaixo do esperado por relevo/obstáculos; instabilidade da internet da sede.',
    criterio: 'Eventos enviados dentro do alcance testado chegam íntegros e em ordem, inclusive após queda de conexão.',
  },
  {
    nome: 'Etapa 3 — Protocolo escalonado na plataforma',
    prioridade: 'Alta',
    deps: 'Etapas 1–2 (paralelizável em parte com o software já existente)',
    escopo: 'Temporizador de confirmação configurável (5–10 min), estados das ocorrências (Em verificação, Aguardando resposta, Sem resposta, Emergência acionada, Resolvida) e escalação nos 3 níveis de responsáveis.',
    riscos: 'Janela mal calibrada gerar excesso de notificações ou demora excessiva.',
    criterio: 'Fluxo completo demonstrado no Simulador com todos os estados e a hierarquia de responsáveis.',
  },
  {
    nome: 'Etapa 4 — Validação controlada e piloto',
    prioridade: 'Média — só após 1–3',
    deps: 'Etapas 1–3',
    escopo: 'Ensaios de queda simulada, autonomia e alcance; depois piloto em 1–2 propriedades parceiras com uso supervisionado e coleta dos KPIs.',
    riscos: 'Logística de acesso às propriedades; resistência/adaptação dos trabalhadores; alarmes falsos em atividades não previstas.',
    criterio: 'KPIs da aba Testes preenchidos com dados reais; decisão informada sobre a v2.',
  },
  {
    nome: 'Etapa 5 — v2 e redução de custo',
    prioridade: 'Baixa — após validação',
    deps: 'Etapa 4',
    escopo: 'Sensor biométrico integrado à lógica de indicadores, localização mais fina, revisão de componentes e fornecedores para custo de escala.',
    riscos: 'Sensores ópticos de baixo custo não atingirem consistência aceitável para gatilhos.',
    criterio: 'v2 com custo unitário cotado e indicadores biométricos validados em ensaio.',
  },
];

export default function PlanoDesenvolvimento() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Rocket className="h-4 w-4 text-emerald-500" /> Etapas, dependências e riscos
        </p>
        <div className="mt-4 space-y-3">
          {ETAPAS.map((e) => (
            <div key={e.nome} className="rounded-xl border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-foreground">{e.nome}</p>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600">{e.prioridade}</span>
              </div>
              <div className="mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground">
                <p><strong>Dependências:</strong> {e.deps}</p>
                <p><strong>Escopo:</strong> {e.escopo}</p>
                <p className="flex gap-1.5"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" /><span><strong>Riscos:</strong> {e.riscos}</span></p>
                <p><strong>Critério de conclusão:</strong> {e.criterio}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Princípio do plano: cada etapa termina com um <strong>resultado demonstrável</strong> — nada avança sobre
          suposições não verificadas. O que pode ser implementado agora (software, simulador, protocolo) já está em
          andamento; o que depende de testes, infraestrutura e validação em campo está explícito acima.
        </p>
      </Card>
    </div>
  );
}