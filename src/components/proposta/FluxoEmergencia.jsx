import React from 'react';
import { Card } from '@/components/ui/card';
import { ArrowDown, Siren, BellRing, ShieldAlert, Hand, CircleDot } from 'lucide-react';

const ETAPAS = [
  {
    titulo: '1. Evento identificado',
    icon: CircleDot,
    texto: 'Três formas de acionamento: (A) automática — acelerômetro detecta impacto/queda ou imobilidade anormal; (B) indicadores — alteração sustentada nos parâmetros monitorados; (C) manual — botão de emergência pressionado.',
  },
  {
    titulo: '2. Confirmação de segurança',
    icon: BellRing,
    texto: 'A pulseira pede confirmação ao trabalhador (toque no botão). Janela configurável de 5 a 10 minutos, ajustável por tipo de evento e pelos resultados da validação em campo.',
  },
  {
    titulo: '3a. Trabalhador confirmou que está bem',
    icon: Hand,
    texto: 'O evento é registrado no histórico para análise posterior (calibração e estatísticas), sem escalar para os responsáveis.',
  },
  {
    titulo: '3b. Sem resposta no prazo — escalação',
    icon: Siren,
    texto: 'A plataforma notifica o supervisor (nível 1) com dados do evento, área, última localização e horário da última atualização. Sem verificação, escala para nível 2 (supervisão) e nível 3 (emergência externa).',
  },
  {
    titulo: '4. Acionamento imediato (eventos críticos)',
    icon: ShieldAlert,
    texto: 'Botão de emergência, impacto de alta magnitude ou evento classificado como crítico acionam o protocolo completo imediatamente, sem esperar o temporizador.',
  },
];

const ESTADOS = [
  { nome: 'Em verificação', cor: 'bg-sky-500', desc: 'Um responsável assumiu a verificação presencial da ocorrência.' },
  { nome: 'Aguardando resposta', cor: 'bg-amber-500', desc: 'Confirmação de segurança solicitada ao trabalhador, dentro da janela configurável.' },
  { nome: 'Sem resposta', cor: 'bg-orange-500', desc: 'Prazo esgotado sem confirmação — supervisor notificado com os dados disponíveis.' },
  { nome: 'Emergência acionada', cor: 'bg-rose-500', desc: 'Protocolo crítico acionado, incluindo emergência externa quando necessário.' },
  { nome: 'Ocorrência resolvida', cor: 'bg-emerald-500', desc: 'Verificação concluída e providências registradas para o histórico.' },
];

const FALSOS_ALARMES = [
  'Calibração do acelerômetro por atividade (colheita, maquinário, deslocamento a cavalo/a pé) com limiares testados em condições controladas.',
  'Combinação de indicadores antes de escalar: impacto forte + imobilidade posterior é muito mais confiável que impacto isolado.',
  'Janela de confirmação como válvula: o trabalhador encerra em segundos um alerta gerado por movimento comum.',
  'Histórico de falsos positivos por trabalhador e por área alimenta o ajuste fino dos limiares.',
  'Regra de ouro: nenhuma dessas técnicas aplica atraso extra ao acionamento manual — o botão sempre tem prioridade máxima.',
];

export default function FluxoEmergencia() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Fluxo: do evento à resolução</p>
        <div className="mt-4 space-y-3">
          {ETAPAS.map(({ icon: Icon, titulo, texto }, i) => (
            <React.Fragment key={titulo}>
              <div className="flex gap-3 rounded-xl border border-border p-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">{titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{texto}</p>
                </div>
              </div>
              {i < ETAPAS.length - 1 && <ArrowDown className="mx-auto h-4 w-4 text-muted-foreground" />}
            </React.Fragment>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="text-sm font-medium text-foreground">Estados das ocorrências</p>
          <div className="mt-3 space-y-2.5">
            {ESTADOS.map((e) => (
              <div key={e.nome} className="flex items-start gap-2.5">
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${e.cor}`} />
                <div>
                  <p className="text-sm font-medium text-foreground">{e.nome}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-medium text-foreground">Redução de alarmes falsos</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {FALSOS_ALARMES.map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}