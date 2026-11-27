import React from 'react';
import { Card } from '@/components/ui/card';
import { Video } from 'lucide-react';

// Roteiro para vídeo pitch de até 2 minutos (~120s de narração, ritmo calmo).
const CENAS = [
  {
    tempo: '0:00 – 0:15',
    bloco: 'O problema',
    narracao:
      'Imagine o começo do dia no campo: um trabalhador sai para a lavoura, sozinho, a quilômetros da sede. Ele tem ferramenta, água e experiência. O que ele não tem é alguém por perto se algo acontecer.',
    cena: 'Plano aberto ao amanhecer; um trabalhador se afastando da sede. Som ambiente, sem trilha ainda.',
  },
  {
    tempo: '0:15 – 0:35',
    bloco: 'As consequências',
    narracao:
      'Se ele cair, passar mal ou se machucar, pode ser que ninguém perceba por muito tempo. E quando a descoberta demora, o atendimento também demora. Não é falta de cuidado — é falta de comunicação.',
    cena: 'Campo vazio, silêncio. Corte para o celular sem sinal. Trilha entra, contida.',
  },
  {
    tempo: '0:35 – 1:00',
    bloco: 'A solução',
    narracao:
      'O NERV é uma pulseira de segurança criada para o trabalhador do campo. Ela percebe impactos e quedas, monitora indicadores de atenção e tem um botão de emergência. E funciona onde o sinal de celular não chega, com comunicação de longo alcance.',
    cena: 'Render 3D da pulseira girando; close no botão de emergência. Gráfico simples do LoRa até a antena da sede.',
  },
  {
    tempo: '1:00 – 1:30',
    bloco: 'O funcionamento',
    narracao:
      'Quando algo suspeito é detectado, a pulseira pergunta: você está bem? Se o trabalhador confirmar, tudo bem — o evento fica registrado. Se não houver resposta, o supervisor é notificado com a área, a última localização e o horário da última atualização. E um toque no botão dispara o pedido de ajuda na hora, sem esperar nada.',
    cena: 'Screen recording real da plataforma: alerta surgindo no dashboard, Kanban escalando, responsável acionado. Intercalar close na pulseira vibrando.',
  },
  {
    tempo: '1:30 – 1:45',
    bloco: 'O impacto esperado',
    narracao:
      'Nosso objetivo é simples e mensurável: reduzir o tempo entre o incidente e o atendimento. Uma resposta mais rápida pode mudar o desfecho de um acidente — e é isso que vamos medir nos pilotos.',
    cena: 'Supervisor conferindo o alerta no celular e indo até o campo. Sem estatísticas sem fonte na tela.',
  },
  {
    tempo: '1:45 – 2:00',
    bloco: 'O futuro do projeto',
    narracao:
      'A plataforma já funciona. O próximo passo é validar a pulseira no campo, ao lado de quem trabalha. Porque segurança não é promessa — é presença, tecnologia e resposta. NERV: perceber, comunicar, conectar.',
    cena: 'Trabalhador com a pulseira acenando; logo NERV com as três palavras. Encerra.',
  },
];

export default function RoteiroPitch() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Video className="h-4 w-4 text-emerald-500" /> Roteiro — 2 minutos
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          Ritmo de fala calmo (~150 palavras/min). Frases curtas, transições por silêncio + música. Nada de dramatização
          excessiva, promessas ou números sem fonte — o tom é humano e realista.
        </p>
        <div className="mt-4 space-y-3">
          {CENAS.map((c) => (
            <div key={c.tempo} className="rounded-xl border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-foreground">{c.bloco}</p>
                <span className="text-xs font-mono text-muted-foreground">{c.tempo}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{c.narracao}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground"><strong>Cena:</strong> {c.cena}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Recursos visuais do vídeo</p>
        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
          <li>• Renders 3D da pulseira (aba Protótipo visual) para os blocos 3 e 4.</li>
          <li>• <strong>Screen recording real</strong> da plataforma para o bloco 4 — é o diferencial: o software já existe.</li>
          <li>• Filmagem simples de campo (amanhecer, trabalhador, celular sem sinal) para os blocos 1 e 2.</li>
          <li>• Trilha instrumental discreta, crescente a partir do bloco 3; encerramento com as três palavras-chave.</li>
        </ul>
      </Card>
    </div>
  );
}