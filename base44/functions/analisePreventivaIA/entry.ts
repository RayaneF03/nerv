import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';

// IA preventiva do NERV: analisa dados operacionais + socioemocionais e prevê padrões de risco,
// sugerindo ações preventivas (monitorar, encaminhar a terapeuta ou realocar para setor tranquilo).
export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Não autorizado' }, { status: 401 });

    const [funcionarios, alertas, leituras, historicos] = await Promise.all([
      base44.entities.Funcionario.list('', 300),
      base44.entities.Alerta.list('-data_hora', 50),
      base44.entities.LeituraPulseira.list('-data_hora', 100),
      base44.entities.HistoricoEvento.list('-data_hora', 50),
    ]);

    const resumoFuncionarios = funcionarios.map((f) => ({
      nome: f.nome,
      area: f.area_nome,
      status: f.status,
      estresse: f.estresse ?? 0,
      socioemocional: f.socioemocional,
      encaminhamento: f.encaminhamento,
    }));
    const resumoAlertas = alertas.map((a) => ({
      nome: a.funcionario_nome,
      tipo: a.tipo,
      prioridade: a.prioridade,
      status: a.status,
      area: a.area_nome,
    }));
    const resumoLeituras = leituras.map((l) => ({
      nome: l.funcionario_nome,
      estresse: l.estresse,
      movimento: l.movimento,
      risco: l.risco,
    }));
    const resumoHistoricos = historicos.map((h) => ({
      nome: h.funcionario_nome,
      tipo: h.tipo,
      gerou_alerta: h.gerou_alerta,
    }));

    const prompt =
      'Você é a IA preventiva do sistema NERV de segurança ocupacional no agronegócio. ' +
      'Analise os dados operacionais, ocorrências e leituras socioemocionais da pulseira abaixo. ' +
      'Para cada funcionário que apresente sinais de risco (estresse alto, ocorrências recentes, risco socioemocional), ' +
      'gere um diagnóstico com risco (baixo/medio/alto), sinais observados, recomendação preventiva e uma ação entre: monitorar, encaminhar_terapeuta, setor_tranquilo. ' +
      'Identifique padrões recorrentes (padroes) e liste ações preventivas gerais (prevencao). ' +
      'Responda APENAS com o JSON conforme o schema. Dados:\n' +
      JSON.stringify({
        funcionarios: resumoFuncionarios,
        alertas: resumoAlertas,
        leiturasPulseira: resumoLeituras,
        historicos: resumoHistoricos,
      });

    const resultado = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: {
          analises: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                funcionario_nome: { type: 'string' },
                risco: { type: 'string', enum: ['baixo', 'medio', 'alto'] },
                sinais: { type: 'array', items: { type: 'string' } },
                recomendacao: { type: 'string' },
                acao: { type: 'string', enum: ['monitorar', 'encaminhar_terapeuta', 'setor_tranquilo'] },
              },
              required: ['funcionario_nome', 'risco', 'recomendacao', 'acao'],
            },
          },
          padroes: { type: 'array', items: { type: 'string' } },
          prevencao: { type: 'array', items: { type: 'string' } },
        },
        required: ['analises', 'padroes', 'prevencao'],
      },
    });

    return Response.json({ analise: resultado });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}