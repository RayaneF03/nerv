import React from 'react';
import { Card } from '@/components/ui/card';
import { ShieldCheck, Radio, HeartHandshake, CheckCircle2, Circle, FileCheck2 } from 'lucide-react';

const PILARES = [
  {
    icon: ShieldCheck,
    titulo: 'Perceber',
    texto: 'Acelerômetro, botão de emergência e monitoramento de indicadores identificam possíveis situações de risco — inclusive sem o trabalhador conseguir agir.',
  },
  {
    icon: Radio,
    titulo: 'Comunicar',
    texto: 'Comunicação de longo alcance via LoRa para áreas com sinal limitado, com armazenamento local dos eventos e sincronização automática quando a conexão volta.',
  },
  {
    icon: HeartHandshake,
    titulo: 'Conectar',
    texto: 'Hierarquia de responsáveis em três níveis — 1ª resposta, supervisão e emergência externa — acionada conforme a gravidade e o tipo do evento.',
  },
];

const IMPLEMENTADO = [
  'Monitoramento em tempo real de funcionários e dispositivos',
  'Alertas com prioridade, tabela e quadro Kanban',
  'Mapa da propriedade com áreas, posições e ocorrências',
  'Hierarquia de responsáveis em 3 níveis com acionamento',
  'Módulo socioemocional: estresse, encaminhamentos e reuniões de suporte',
  'IA preventiva que cruza estresse e ocorrências para sugerir intervenções',
  'Simulador de eventos (relógio e pulseira) para demonstrações',
  'Relatório consolidado de estresse e ocorrências em PDF',
  'Temas claro/escuro, layouts por perfil e autenticação segura',
];

const PROPOSTO = [
  'Pulseira física de baixo custo (ESP32 + LoRa + sensores)',
  'Gateway LoRa na sede da propriedade com fila offline',
  'Confirmação de segurança na pulseira e temporizador escalonado configurável',
  'Sensores de frequência cardíaca e SpO₂ (versão 2)',
  'Validação em campo: testes controlados e projetos-piloto',
];

export default function ResumoExecutivo() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-sm leading-relaxed text-foreground">
          O <strong>NERV — Rede Inteligente de Segurança para o Trabalhador do Campo</strong> é uma solução de segurança
          ocupacional que integra uma pulseira inteligente vestível, sensores, comunicação de longo alcance e uma
          plataforma de monitoramento em tempo real. Seu princípio central é:{' '}
          <em className="text-foreground">perceber que algo pode estar errado, comunicar rapidamente e conectar quem
          precisa de ajuda a quem pode ajudar</em>.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          O projeto já possui um protótipo de <strong>software funcional</strong> — toda a plataforma de monitoramento,
          alertas, mapa e hierarquia de resposta está implementada e pode ser demonstrada hoje com o simulador de
          dispositivos. A etapa atual é a construção da <strong>pulseira física de baixo custo</strong> e sua validação
          em propriedades rurais, detalhadas nas abas a seguir.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {PILARES.map(({ icon: Icon, titulo, texto }) => (
          <Card key={titulo} className="p-5">
            <Icon className="h-6 w-6 text-emerald-500" />
            <p className="mt-3 font-medium text-foreground">{titulo}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{texto}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Já implementado (software)
          </p>
          <ul className="mt-3 space-y-1.5">
            {IMPLEMENTADO.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" /> {t}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Circle className="h-4 w-4 text-amber-500" /> Proposto (hardware e validação)
          </p>
          <ul className="mt-3 space-y-1.5">
            {PROPOSTO.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-muted-foreground">
                <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" /> {t}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="border-emerald-500/30 p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <FileCheck2 className="h-4 w-4 text-emerald-500" /> Compromissos da proposta
        </p>
        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground">
          <li>• O NERV <strong>não é um dispositivo de diagnóstico médico</strong>: os sensores geram gatilhos de atenção, não laudos clínicos.</li>
          <li>• Nenhuma estatística, preço ou resultado de teste é apresentado sem fonte — valores aparecem como "a cotar/medir".</li>
          <li>• Dados sensíveis de saúde e localização são tratados conforme a LGPD, com acesso restrito por papel.</li>
          <li>• Benefícios são <strong>objetivos a validar</strong>, não promessas: o sistema não impede acidentes, busca reduzir atrasos no atendimento.</li>
        </ul>
      </Card>
    </div>
  );
}