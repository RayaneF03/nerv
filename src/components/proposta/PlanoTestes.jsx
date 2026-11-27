import React from 'react';
import { Card } from '@/components/ui/card';
import { FlaskConical, ClipboardList, MessageSquare, Target, AlertTriangle } from 'lucide-react';

const TESTES = [
  { nome: 'Resistência a respingos e poeira', como: 'Exposição controlada a jato suave de água e poeira em operação normal.', criterio: 'Funciona normalmente após exposição; definido em ensaio interno, sem certificação formal no v1.' },
  { nome: 'Impactos', como: 'Quedas controladas de altura padronizada com a pulseira fixada em suporte.', criterio: 'Sem perda de função; registrar o resultado em ficha de ensaio.' },
  { nome: 'Autonomia da bateria', como: 'Jornada simulada de 10–12h com o ciclo real de sensores e rádio.', criterio: 'Bateria no fim da jornada acima da margem de segurança definida.' },
  { nome: 'Estabilidade da comunicação', como: 'Envios periódicos a distâncias crescentes, com e sem antena elevada.', criterio: 'Registrar taxa de entrega e alcance real por relevo — nunca presumir.' },
  { nome: 'Precisão/consistência dos sensores', como: 'Leituras repetidas em repouso e em movimento, comparadas entre si.', criterio: 'Consistência aceitável para gatilhos de atenção (não clínica).' },
  { nome: 'Detecção de quedas simuladas', como: 'Ensaios com manequim/colchonete em condições controladas.', criterio: 'Taxa de detecção alvo definida após os primeiros ensaios.' },
  { nome: 'Frequência de alarmes falsos', como: 'Registro de todo falso positivo durante o uso em trabalho real.', criterio: 'Redução contínua pela calibração; meta definida após a linha de base.' },
  { nome: 'Conectividade limitada', como: 'Cortar o sinal do gateway e restabelecer depois.', criterio: 'Eventos bufferizados chegam íntegros e em ordem após a reconexão.' },
];

const CUSTOS = [
  { categoria: 'Componentes eletrônicos', itens: 'ESP32, acelerômetro, botão, módulo LoRa, bateria, sensor biométrico (v2)', obs: 'Cotação com fornecedores nacionais e internacionais — a preencher' },
  { categoria: 'Estrutura física', itens: 'Caixa vedada, pulseira de silicone, fecho, vedantes', obs: 'Prototipagem em impressão 3D antes de molde/fabricação' },
  { categoria: 'Montagem', itens: 'Solda, montagem, testes individuais', obs: 'Tempo da equipe no protótipo; industrialização em escala é estimativa futura' },
  { categoria: 'Comunicação', itens: 'Gateway LoRa + antena + conexão da sede', obs: 'Custo por propriedade, diluído entre as pulseiras' },
  { categoria: 'Software', itens: 'Desenvolvimento da plataforma (já em andamento), manutenção, hospedagem', obs: 'Custo principal hoje é tempo de equipe' },
  { categoria: 'Manutenção', itens: 'Troca de pulseiras, baterias, suporte', obs: 'Definir após dados do piloto' },
];

const PERGUNTAS = [
  'Conte de uma situação em que alguém precisou de ajuda no campo e ela demorou a chegar. O que aconteceu?',
  'Quando você está longe da sede, como avisa alguém se passar mal ou tiver um problema?',
  'Quanto tempo costuma levar até alguém perceber que você está com um problema, na pior das hipóteses?',
  'Que procedimentos de segurança existem hoje na propriedade? O que funciona e o que não funciona na prática?',
  'Você já trabalhou com algum equipamento de segurança eletrônico? Como foi a experiência?',
  'O que te faria usar uma pulseira assim todos os dias? O que te faria desistir dela?',
];

const PERGUNTAS_GESTORES = [
  'Como você identifica hoje que um funcionário isolado teve um incidente?',
  'Qual o impacto (operacional, humano, financeiro) de um acidente descoberto tarde?',
  'Como seria para você justificar o investimento em um sistema desses? O que precisaria ver de resultado?',
];

const KPIS = [
  { nome: 'Tempo entre o evento e o recebimento do alerta', esperado: 'Segundos quando há conexão; atraso conhecido quando offline', medido: 'A medir nos ensaios' },
  { nome: 'Tempo entre o alerta e o início da verificação', esperado: 'Depende do deslocamento interno; esperamos redução vs. procedimento atual', medido: 'A medir no piloto' },
  { nome: 'Taxa de detecção dos eventos simulados', esperado: 'Alta nas quedas típicas; quantificar após calibração', medido: 'A medir nos ensaios controlados' },
  { nome: 'Frequência de alarmes falsos', esperado: 'Reduzível com calibração; linha de base a estabelecer', medido: 'A medir no uso real' },
  { nome: 'Percentual de alertas entregues com sucesso', esperado: 'Depende fortemente do relevo — medir por propriedade', medido: 'A medir' },
  { nome: 'Autonomia da bateria em uso real', esperado: 'Cobrir a jornada com folga', medido: 'A medir' },
  { nome: 'Facilidade de uso percebida', esperado: 'Avaliação positiva dos trabalhadores após adaptação', medido: 'A medir com entrevistas pós-piloto' },
];

export default function PlanoTestes() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <FlaskConical className="h-4 w-4 text-emerald-500" /> Plano de testes do protótipo
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3">Teste</th>
                <th className="py-2 pr-3">Como avaliar</th>
                <th className="py-2">Critério de aprovação sugerido</th>
              </tr>
            </thead>
            <tbody>
              {TESTES.map((t) => (
                <tr key={t.nome} className="border-b border-border/60 align-top">
                  <td className="py-2.5 pr-3 font-medium text-foreground">{t.nome}</td>
                  <td className="py-2.5 pr-3 leading-relaxed text-muted-foreground">{t.como}</td>
                  <td className="py-2.5 leading-relaxed text-muted-foreground">{t.criterio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Nota: as metas quantitativas (taxas e tempos) são definidas <strong>após</strong> a linha de base dos primeiros
          ensaios — não são presumidas.
        </p>
      </Card>

      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <ClipboardList className="h-4 w-4 text-emerald-500" /> Planilha de custos (estrutura a preencher)
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3">Categoria</th>
                <th className="py-2 pr-3">Itens</th>
                <th className="py-2 pr-3">Custo estimado</th>
                <th className="py-2">Observações</th>
              </tr>
            </thead>
            <tbody>
              {CUSTOS.map((c) => (
                <tr key={c.categoria} className="border-b border-border/60 align-top">
                  <td className="py-2.5 pr-3 font-medium text-foreground">{c.categoria}</td>
                  <td className="py-2.5 pr-3 leading-relaxed text-muted-foreground">{c.itens}</td>
                  <td className="py-2.5 pr-3 italic text-muted-foreground">A cotar</td>
                  <td className="py-2.5 leading-relaxed text-muted-foreground">{c.obs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          O custo de um protótipo unitário (com prototipagem 3D e montagem manual) é sempre maior que o custo futuro de
          fabricação em escala — as duas colunas devem ser tratadas separadamente, com valores reais após cotação.
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <MessageSquare className="h-4 w-4 text-emerald-500" /> Entrevistas — trabalhadores
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {PERGUNTAS.map((p) => <li key={p}>• {p}</li>)}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Perguntas abertas, sem induzir a resposta; registrar e transcrever.</p>
        </Card>
        <Card className="p-5">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <MessageSquare className="h-4 w-4 text-emerald-500" /> Entrevistas — gestores e segurança do trabalho
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {PERGUNTAS_GESTORES.map((p) => <li key={p}>• {p}</li>)}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Incluir também especialistas em saúde ocupacional e profissionais de emergência rural.
          </p>
        </Card>
      </div>

      <Card className="p-5">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Target className="h-4 w-4 text-emerald-500" /> Indicadores: hipótese vs. resultado medido
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3">Indicador</th>
                <th className="py-2 pr-3">Resultado esperado (hipótese)</th>
                <th className="py-2">Resultado medido</th>
              </tr>
            </thead>
            <tbody>
              {KPIS.map((k) => (
                <tr key={k.nome} className="border-b border-border/60 align-top">
                  <td className="py-2.5 pr-3 font-medium text-foreground">{k.nome}</td>
                  <td className="py-2.5 pr-3 leading-relaxed text-muted-foreground">{k.esperado}</td>
                  <td className="py-2.5 italic leading-relaxed text-muted-foreground">{k.medido}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          Nenhum depoimento, entrevista ou número de validação será apresentado como real antes de ser coletado — esta
          tabela é o instrumento para registrá-los.
        </p>
      </Card>
    </div>
  );
}