import React from 'react';
import { Card } from '@/components/ui/card';
import { Watch, AlertTriangle, Layers } from 'lucide-react';

const COMPONENTES = [
  {
    nome: 'Microcontrolador ESP32',
    papel: 'O "cérebro" da pulseira: lê os sensores, aplica a lógica de detecção local e envia os eventos pelo rádio.',
    tec: 'ESP32 (Wi-Fi/Bluetooth nativos) — o mesmo módulo já simulado no sistema',
    limit: 'Consome bateria; exige modos de suspensão e amostragem intermitente para durar a jornada.',
  },
  {
    nome: 'Acelerômetro / giroscópio',
    papel: 'Detecta impactos, movimentos bruscos e imobilidade anormal — o principal gatilho automático de possível queda.',
    tec: 'MPU-6050 ou ADXL345 (baixo custo, amplamente disponível)',
    limit: 'Trabalho braçal, subir/descer do trator e máquinas vibratórias geram padrões parecidos com queda; exige calibração por atividade.',
  },
  {
    nome: 'Botão físico de emergência',
    papel: 'Acionamento manual imediato de pedido de ajuda, sem depender da detecção automática nem de sensores vitais.',
    tec: 'Botão tátil reforçado, dimensionado para uso com luvas',
    limit: 'Precisa de proteção contra acionamento acidental (ex.: manter pressionado por alguns segundos).',
  },
  {
    nome: 'Sensor de FC e SpO₂',
    papel: 'Monitora frequência cardíaca e oxigenação como indicadores de atenção quando há alteração sustentada.',
    tec: 'MAX30102 (sensor óptico de baixo custo)',
    limit: 'Leitura indicativa: suor, posicionamento solto, pigmentação e movimento comprometem a medição. Não substitui oxímetro clínico.',
  },
  {
    nome: 'Comunicação LoRa 433 MHz',
    papel: 'Envia eventos a longas distâncias em áreas sem sinal de celular — mensagens curtas e de baixíssimo consumo.',
    tec: 'Módulo SX1278 + antena; gateway na sede conecta à plataforma',
    limit: 'Baixa taxa de dados (apenas mensagens curtas). O alcance real depende de relevo, obstáculos e antenas — cobertura universal não é prometida.',
  },
  {
    nome: 'Bateria',
    papel: 'Alimentar a jornada de trabalho completa (10–12h) com folga de segurança.',
    tec: 'Li-Po de 500–1000mAh com carregamento USB',
    limit: 'GPS contínuo é inviável no v1 pelo consumo; a localização usa a área cadastrada e o último ponto de conexão.',
  },
  {
    nome: 'Estrutura física',
    papel: 'Proteger a eletrônica de respingos, poeira e impactos, mantendo o conforto durante a jornada.',
    tec: 'Caixa protetora com vedação (alvo IP65), pulseira de silicone hipoalergênica e fecho de segurança',
    limit: 'Certificações formais de imersão e ensaios oficiais têm custo elevado e ficam para versões futuras.',
  },
];

const V1 = [
  'ESP32 + acelerômetro + botão de emergência',
  'Rádio LoRa 433 MHz e protocolo de mensagens curtas',
  'Confirmação de segurança por toque (LED + vibração)',
  'Bateria para a jornada + aviso de bateria baixa',
  'Caixa vedada contra respingos e poeira',
  'Localização por área e último ponto de conexão',
];

const FUTURO = [
  'Sensor de FC/SpO₂ integrado à lógica de indicadores',
  'GPS de baixo consumo (aquisição sob demanda)',
  'Display simples e feedback por vibração mais rico',
  'Redução de custo para fabricação em escala e certificações',
];

export default function PulseiraTecnica() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Watch className="h-4 w-4 text-emerald-500" /> Componentes, tecnologias e limitações
        </p>
        <div className="mt-4 space-y-3">
          {COMPONENTES.map((c) => (
            <div key={c.nome} className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium text-foreground">{c.nome}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground"><strong>Função:</strong> {c.papel}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><strong>Tecnologia candidata:</strong> {c.tec}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><strong>Limitações:</strong> {c.limit}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-emerald-500/30 p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Layers className="h-4 w-4 text-emerald-500" /> Versão 1 — essencial
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {V1.map((t) => <li key={t}>• {t}</li>)}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Prioridade: provar o ciclo completo <strong>perceber → comunicar → conectar</strong> com o mínimo de
            componentes. Os sensores biométricos entram na v2, depois da validação do protocolo de resposta.
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-medium text-foreground">Versões futuras — incrementos</p>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {FUTURO.map((t) => <li key={t}>• {t}</li>)}
          </ul>
        </Card>
      </div>

      <Card className="border-amber-500/40 p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <AlertTriangle className="h-4 w-4 text-amber-500" /> Interpretação dos dados — por que não é dispositivo médico
        </p>
        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground">
          <li>• Sensores ópticos de baixo custo são <strong>indicativos</strong>: suor, encaixe, movimento e temperatura alteram as leituras.</li>
          <li>• O acelerômetro detecta <strong>padrões compatíveis</strong> com queda, não a queda em si — por isso toda detecção passa por confirmação ou escalação, nunca por diagnóstico.</li>
          <li>• Os valores servem como <strong>gatilho de atenção</strong> para acionar pessoas, e não como medição clínica ou base de decisão médica.</li>
          <li>• Essa fronteira deve constar explicitamente na comunicação do produto, no consentimento do trabalhador e no tratamento de dados (LGPD).</li>
        </ul>
      </Card>
    </div>
  );
}