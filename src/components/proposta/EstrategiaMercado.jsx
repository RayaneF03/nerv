import React from 'react';
import { Card } from '@/components/ui/card';
import { Users, Tractor, SearchCheck, Handshake, TrendingUp } from 'lucide-react';

const PUBLICOS = [
  {
    icon: Users,
    nome: 'Trabalhador rural',
    papel: 'Usuário direto da pulseira',
    necessidades: 'Trabalhar sabendo que, se algo acontecer, alguém vai perceber; não depender de conseguir gritar ou ligar.',
    valor: 'Dispositivo leve, de uso diário, com pedido de ajuda em um toque e detecção automática como rede de proteção.',
  },
  {
    icon: Tractor,
    nome: 'Supervisor / responsável pela segurança',
    papel: 'Usuário da plataforma',
    necessidades: 'Saber o que está acontecendo com a equipe distribuída e agir rápido, mesmo longe de um computador.',
    valor: 'Fila priorizada de ocorrências, dados do evento, responsáveis disponíveis e registro completo das providências.',
  },
  {
    icon: TrendingUp,
    nome: 'Proprietário / gestor rural',
    papel: 'Comprador e implementador',
    necessidades: 'Reduzir exposição a acidentes de trabalho isolados, atender normas de segurança e ter previsibilidade de custo.',
    valor: 'Assinatura clara, relatórios operacionais e histórico audível das ocorrências e providências.',
  },
  {
    icon: Handshake,
    nome: 'Cooperativas e organizações do setor',
    papel: 'Parceiras de validação e distribuição',
    necessidades: 'Oferecer valor e segurança aos associados com solução aderente à realidade do campo.',
    valor: 'Canal de distribuição com escala, credibilidade e campo natural para projetos-piloto.',
  },
];

const ESTRATEGIA = [
  { etapa: 'Entrevistas', texto: 'Trabalhadores, gestores e profissionais de segurança do trabalho validam o problema e os fluxos reais (ver plano de validação).' },
  { etapa: 'Demonstrações', texto: 'Demo ao vivo com o simulador + protótipo da pulseira: a banca ou o gestor vê o ciclo completo funcionar.' },
  { etapa: 'Projeto-piloto', texto: '1–2 propriedades parceiras (idealmente via cooperativa) com pulseiras reais em uso supervisionado, medindo os KPIs definidos.' },
  { etapa: 'Ajuste e piloto ampliado', texto: 'Calibração dos limiares com os dados do piloto e expansão do número de dispositivos e áreas.' },
];

const MODELOS = [
  {
    nome: 'Venda do dispositivo + plano da plataforma',
    vantagens: 'Receita inicial no hardware + recorrente no software; cliente sente posse do equipamento.',
    desafios: 'Custo inicial pode travar a decisão; gestão de atualizações do parque instalado.',
  },
  {
    nome: 'Contrato de monitoramento (tudo incluso)',
    vantagens: 'Parcela única e previsível para o cliente; troca de dispositivos inclusa.',
    desafios: 'Exige capital de giro para o parque de dispositivos e capacidade de suporte contínuo.',
  },
  {
    nome: 'Aluguel do hardware + assinatura',
    vantagens: 'Menor barreira de entrada; hardware volta ao final do contrato.',
    desafios: 'Gestão de ativos, danos e logística de trocas.',
  },
];

const CONCORRENTES = [
  { categoria: 'Dispositivos "lone worker" internacionais', desc: 'Soluções industriais de trabalhador isolado (SOS, man-down), geralmente caras e pensadas para ambientes industriais urbanos — não para a realidade e conectividade rurais.' },
  { categoria: 'Relógios/aplicativos de SOS por celular', desc: 'Dependem de sinal celular e da bateria do telefone — exatamente o que falta no meio da lavoura.' },
  { categoria: 'Sistemas de rastreamento veicular/telemetria', desc: 'Monitoram máquinas e veículos, não as pessoas; não detectam quedas nem estados de risco.' },
];

export default function EstrategiaMercado() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Públicos-alvo</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {PUBLICOS.map(({ icon: Icon, nome, papel, necessidades, valor }) => (
            <div key={nome} className="rounded-xl border border-border p-4">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-emerald-500" />
                <p className="text-sm font-medium text-foreground">{nome}</p>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{papel}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><strong>Necessidades:</strong> {necessidades}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><strong>Valor do NERV:</strong> {valor}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <SearchCheck className="h-4 w-4 text-emerald-500" /> Estratégia de entrada e validação comercial
        </p>
        <div className="mt-3 space-y-2.5">
          {ESTRATEGIA.map((e, i) => (
            <div key={e.etapa} className="flex gap-3 rounded-xl border border-border p-3.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-600">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{e.etapa}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{e.texto}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Expansão para outros setores (construção, mineração, logística) é tratada como possibilidade futura — primeiro
          o NERV precisa validar a solução no agronegócio, que concentra o risco de trabalho isolado em áreas remotas.
        </p>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Modelos de comercialização</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {MODELOS.map((m) => (
            <div key={m.nome} className="rounded-xl border border-border p-4">
              <p className="text-sm font-medium text-foreground">{m.nome}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground"><strong>Vantagens:</strong> {m.vantagens}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground"><strong>Desafios:</strong> {m.desafios}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Preços não são definidos aqui: dependem das cotações da planilha de custos e dos resultados dos pilotos.</p>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-medium text-foreground">Concorrência — hipótese a confirmar por pesquisa</p>
        <div className="mt-3 space-y-2.5">
          {CONCORRENTES.map((c) => (
            <div key={c.categoria} className="rounded-xl border border-border p-3.5">
              <p className="text-sm font-medium text-foreground">{c.categoria}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          A alegação de "não existir concorrente brasileiro equivalente" é uma <strong>hipótese</strong> a confirmar com
          pesquisa de mercado formal. Os diferenciais propostos do NERV: custo acessível, comunicação LoRa pensada para
          áreas sem sinal, camada socioemocional preventiva e hierarquia de resposta local em três níveis.
        </p>
      </Card>
    </div>
  );
}