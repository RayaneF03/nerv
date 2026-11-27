import React from 'react';
import { Card } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Watch, Radio, Cloud, Smartphone, ArrowRight, AlertTriangle } from 'lucide-react';

const FLUXO = [
  { icon: Watch, titulo: 'Pulseira', sub: 'Acelerômetro · botão SOS · sensores · buffer offline' },
  { icon: Radio, titulo: 'Gateway LoRa', sub: 'Antena na sede · fila e sincronização' },
  { icon: Cloud, titulo: 'Plataforma NERV', sub: 'Alertas · prioridade · temporizador' },
  { icon: Smartphone, titulo: 'Supervisor', sub: 'Notificação · mapa · acionamento' },
];

export default function PrototipoVisual() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Modelo tridimensional da pulseira</p>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-border">
            <Image src="https://media.base44.com/images/public/6a885653939c2342d1889696/9755dfb5a_generated_image.png" alt="Render 3D da pulseira NERV com botão de emergência laranja e detalhe verde" className="h-64 w-full" fittingType="fill" />
            <p className="p-3 text-xs text-muted-foreground">
              Render conceitual: estrutura grafite, anel verde de identidade e <strong>botão de emergência em destaque</strong>{' '}
              (acionável com luvas). Janela do sensor óptico na face interna (v2).
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <Image src="https://media.base44.com/images/public/6a885653939c2342d1889696/9d041df68_generated_image.png" alt="Trabalhador rural usando a pulseira NERV no campo ao pôr do sol" className="h-64 w-full" fittingType="fill" />
            <p className="p-3 text-xs text-muted-foreground">Uso em campo: pulseira na jornada real do trabalhador rural.</p>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Diagrama de comunicação</p>
        <div className="mt-4 grid items-stretch gap-3 md:grid-cols-7">
          {FLUXO.map(({ icon: Icon, titulo, sub }, i) => (
            <React.Fragment key={titulo}>
              <div className="rounded-xl border border-border p-3 md:col-span-1">
                <Icon className="h-5 w-5 text-emerald-500" />
                <p className="mt-1.5 text-sm font-medium text-foreground">{titulo}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{sub}</p>
              </div>
              {i < FLUXO.length - 1 && <ArrowRight className="hidden h-4 w-4 shrink-0 self-center text-muted-foreground md:block" />}
            </React.Fragment>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Evento suspeito → confirmação de segurança na pulseira → sem resposta, o supervisor recebe notificação com área,
          última localização e horário da última atualização → verificação presencial e acionamento da hierarquia.
        </p>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Peças de demonstração para apresentações</p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          <li>• <strong>Ocorrência detectada:</strong> Simulador dispara uma queda → alerta aparece no Dashboard em tempo real.</li>
          <li>• <strong>Confirmação do trabalhador:</strong> responder "estou bem" encerra o alerta e registra no histórico para análise.</li>
          <li>• <strong>Sem resposta / botão manual:</strong> ocorrência escala no Kanban (Aguardando → Sem resposta → Emergência) e aciona o responsável do nível adequado.</li>
          <li>• <strong>Localização e histórico:</strong> mapa da propriedade com o ponto do evento + página da ocorrência com toda a trilha de atendimento.</li>
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          As telas da plataforma na demonstração são o <strong>software real, já implementado</strong>; os renders da
          pulseira são <strong>representações conceituais</strong> do hardware em construção.
        </p>
      </Card>

      <Card className="border-amber-500/40 p-5">
        <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          Identidade visual única entre pulseira (grafite + verde + botão de emergência), plataforma (temas claro/escuro
          com o mesmo padrão) e slides — o mesmo padrão de cores e tipografia em tudo, para clareza e profissionalismo.
        </p>
      </Card>
    </div>
  );
}