import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Loader2, Sparkles, AlertTriangle, Lightbulb, Activity, Stethoscope, Sofa, Eye } from 'lucide-react';

const RISCO_COR = {
  baixo: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  medio: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  alto: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

const ACAO = {
  monitorar: { label: 'Monitorar', icon: Eye },
  encaminhar_terapeuta: { label: 'Encaminhar a terapeuta', icon: Stethoscope },
  setor_tranquilo: { label: 'Realocar para setor tranquilo', icon: Sofa },
};

export default function IAPreventiva() {
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const analisar = async () => {
    setLoading(true);
    setErro('');
    try {
      const res = await base44.functions.invoke('analisePreventivaIA', {});
      setResultado(res.data?.analise || null);
    } catch (e) {
      setErro(e.message || 'Falha na análise');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="IA Preventiva"
        subtitle="Inteligência artificial que analisa ocorrências, leituras da pulseira e estado socioemocional para prever padrões e agir antes do incidente."
      >
        <Button onClick={analisar} disabled={loading} className="h-11">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Brain className="mr-2 h-4 w-4" />}
          {loading ? 'Analisando…' : resultado ? 'Reanalisar dados' : 'Executar análise'}
        </Button>
      </PageHeader>

      {erro && (
        <div className="mb-6 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300">
          {erro}
        </div>
      )}

      {!resultado && !loading && (
        <Card className="flex flex-col items-center justify-center gap-3 p-16 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-lg border border-border bg-muted text-foreground">
            <Brain className="h-7 w-7" />
          </div>
          <p className="text-sm text-muted-foreground">A IA cruza ocorrências, padrões e estresse para indicar ações preventivas.</p>
        </Card>
      )}

      {loading && (
        <Card className="flex flex-col items-center justify-center gap-3 p-16 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Processando padrões e previsões…</p>
        </Card>
      )}

      {resultado && !loading && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4">
              <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><AlertTriangle className="h-4 w-4" /> Em risco</p>
              <p className="mt-1 text-2xl font-semibold text-foreground">{resultado.analises?.filter((a) => a.risco !== 'baixo').length || 0}</p>
            </Card>
            <Card className="p-4">
              <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><Sparkles className="h-4 w-4" /> Padrões detectados</p>
              <p className="mt-1 text-2xl font-semibold text-foreground">{resultado.padroes?.length || 0}</p>
            </Card>
            <Card className="p-4">
              <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground"><Lightbulb className="h-4 w-4" /> Ações preventivas</p>
              <p className="mt-1 text-2xl font-semibold text-foreground">{resultado.prevencao?.length || 0}</p>
            </Card>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium text-foreground">Análise por funcionário</p>
            <div className="grid gap-4 md:grid-cols-2">
              {resultado.analises?.map((a, i) => {
                const AcaoIcon = ACAO[a.acao]?.icon || Eye;
                return (
                  <Card key={i} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-foreground">{a.funcionario_nome}</p>
                        <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${RISCO_COR[a.risco] || RISCO_COR.baixo}`}>Risco {a.risco}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                        <AcaoIcon className="h-3.5 w-3.5" /> {ACAO[a.acao]?.label || a.acao}
                      </span>
                    </div>
                    {a.sinais?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {a.sinais.map((s, j) => (
                          <span key={j} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{s}</span>
                        ))}
                      </div>
                    )}
                    <p className="mt-3 text-sm text-foreground">{a.recomendacao}</p>
                  </Card>
                );
              })}
              {resultado.analises?.length === 0 && <p className="text-sm text-muted-foreground">Nenhum sinal de risco detectado. Equipe estável.</p>}
            </div>
          </div>

          {resultado.padroes?.length > 0 && (
            <Card className="p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground"><Activity className="h-4 w-4 text-muted-foreground" /> Padrões identificados</p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
                {resultado.padroes.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </Card>
          )}

          {resultado.prevencao?.length > 0 && (
            <Card className="p-5">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground"><Lightbulb className="h-4 w-4 text-amber-500" /> Ações preventivas recomendadas</p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground">
                {resultado.prevencao.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </Card>
          )}
        </div>
      )}
    </>
  );
}