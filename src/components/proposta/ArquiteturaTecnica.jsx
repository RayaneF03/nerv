import React from 'react';
import { Card } from '@/components/ui/card';
import { Watch, Radio, Cloud, Smartphone, ArrowRight, BatteryLow, WifiOff, RefreshCcw } from 'lucide-react';

const CAMADAS = [
  { icon: Watch, titulo: 'Pulseira', texto: 'Sensores + lógica local de detecção, confirmação de segurança e buffer de eventos.' },
  { icon: Radio, titulo: 'Gateway LoRa', texto: 'Antena na sede da propriedade recebe os eventos e os encaminha pela internet disponível.' },
  { icon: Cloud, titulo: 'Plataforma NERV', texto: 'Processa alertas, prioriza ocorrências e notifica em tempo real os responsáveis.' },
  { icon: Smartphone, titulo: 'Supervisores', texto: 'App/painel com mapa, prioridades, acionamento de responsáveis e registro de providências.' },
];

const TECNOLOGIAS = [
  {
    nome: 'LoRa 433 MHz (escolha do projeto)',
    alcance: 'De centenas de metros a alguns quilômetros em campo, variando com relevo, obstáculos, altura da antena e potência — deve ser medido em cada propriedade',
    consumo: 'Muito baixo',
    infra: '1 gateway na sede + antena; sem plano de dados por pulseira',
    limit: 'Mensagens curtas (dezenas de bytes); sem áudio/dados brutos; sem promessa de cobertura universal',
  },
  {
    nome: 'Rede celular (LTE/4G)',
    alcance: 'Onde a operadora tem sinal — irregular em áreas rurais',
    consumo: 'Médio a alto',
    infra: 'Chip + plano de dados por dispositivo',
    limit: 'Depende da cobertura existente; custo recorrente por pulseira',
  },
  {
    nome: 'Wi-Fi / Bluetooth',
    alcance: 'Dezenas de metros',
    consumo: 'Médio',
    infra: 'Roteador',
    limit: 'Serve apenas nos arredores da sede; inútil no meio da lavoura',
  },
  {
    nome: 'Satelital (futuro)',
    alcance: 'Amplo, independente de torres',
    consumo: 'Médio',
    infra: 'Antena dedicada + serviço por assinatura',
    limit: 'Custo elevado por mensagem; avaliado apenas em versões futuras',
  },
];

export default function ArquiteturaTecnica() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Arquitetura em 4 camadas</p>
        <div className="mt-4 grid items-stretch gap-3 md:grid-cols-4">
          {CAMADAS.map(({ icon: Icon, titulo, texto }, i) => (
            <React.Fragment key={titulo}>
              <div className="rounded-xl border border-border p-4">
                <Icon className="h-5 w-5 text-emerald-500" />
                <p className="mt-2 text-sm font-medium text-foreground">{titulo}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{texto}</p>
              </div>
              {i < CAMADAS.length - 1 && (
                <ArrowRight className="hidden h-5 w-5 shrink-0 self-center text-muted-foreground md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Importante: existem <strong>dois alcances diferentes</strong> — o da pulseira até o gateway (rádio LoRa,
          dentro da propriedade) e o do gateway até a plataforma (internet na sede). O acesso remoto do supervisor à
          plataforma usa a rede normal do celular dele. No protótipo inicial, o gateway exige alguma forma de
          conexão fixa na sede (fibra, LTE da operadora).
        </p>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Comparativo de conectividade rural</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3">Tecnologia</th>
                <th className="py-2 pr-3">Alcance estimado em condições reais</th>
                <th className="py-2 pr-3">Consumo</th>
                <th className="py-2 pr-3">Infraestrutura / custo</th>
                <th className="py-2">Limitações</th>
              </tr>
            </thead>
            <tbody>
              {TECNOLOGIAS.map((t) => (
                <tr key={t.nome} className="border-b border-border/60 align-top">
                  <td className="py-2.5 pr-3 font-medium text-foreground">{t.nome}</td>
                  <td className="py-2.5 pr-3 leading-relaxed text-muted-foreground">{t.alcance}</td>
                  <td className="py-2.5 pr-3 text-muted-foreground">{t.consumo}</td>
                  <td className="py-2.5 pr-3 leading-relaxed text-muted-foreground">{t.infra}</td>
                  <td className="py-2.5 leading-relaxed text-muted-foreground">{t.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <RefreshCcw className="h-5 w-5 text-emerald-500" />
          <p className="mt-2 text-sm font-medium text-foreground">Fila offline e sincronização</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            A pulseira grava os eventos em um buffer circular com carimbo de tempo próprio. Quando o rádio alcança o
            gateway (ou a conexão dele volta), os eventos são reenviados em ordem. A plataforma diferencia
            "tempo do evento" de "tempo de recebimento" — um alerta atrasado nunca é descartado.
          </p>
        </Card>
        <Card className="p-5">
          <BatteryLow className="h-5 w-5 text-amber-500" />
          <p className="mt-2 text-sm font-medium text-foreground">Bateria baixa</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Limiares configuráveis (ex.: 20% e 10%) geram avisos preventivos ao supervisor antes que o dispositivo fique
            sem energia. Bateria zerada = dispositivo marcado como OFFLINE com a última localização conhecida e o
            horário da última atualização.
          </p>
        </Card>
        <Card className="p-5">
          <WifiOff className="h-5 w-5 text-rose-500" />
          <p className="mt-2 text-sm font-medium text-foreground">Falha de comunicação</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Sem sinal por um tempo configurável, a plataforma emite um alerta DISPOSITIVO_OFFLINE para o supervisor —
            ausência de sinal também é uma informação de segurança. Caso não seja possível contatar o trabalhador, a
            verificação presencial é acionada.
          </p>
        </Card>
      </div>
    </div>
  );
}