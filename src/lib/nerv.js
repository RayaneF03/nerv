import { base44 } from '@/api/base44Client';

export const TIPO_LABEL = {
  QUEDA: 'Possível queda',
  PEDIDO_AJUDA: 'Pedido de ajuda',
  AUSENCIA_MOVIMENTO: 'Ausência de movimento',
  DISPOSITIVO_OFFLINE: 'Dispositivo offline',
  RISCO_SOCIOEMOCIONAL: 'Risco socioemocional (preventivo)',
};

const PRIORIDADE = {
  QUEDA: 'ALTA',
  PEDIDO_AJUDA: 'ALTA',
  AUSENCIA_MOVIMENTO: 'MEDIA',
  DISPOSITIVO_OFFLINE: 'BAIXA',
  RISCO_SOCIOEMOCIONAL: 'MEDIA',
};

/**
 * Simula o endpoint POST /api/nerv/evento:
 * registra o evento no histórico e, quando necessário, gera um alerta.
 */
export async function registrarEvento({ funcionario, tipo, respondeu = false }) {
  const agora = new Date().toISOString();
  const latitude = funcionario.latitude ?? -22.296 + (Math.random() - 0.5) * 0.01;
  const longitude = funcionario.longitude ?? -48.558 + (Math.random() - 0.5) * 0.01;
  const geraAlerta = tipo !== 'NORMAL' && !respondeu;

  await base44.entities.HistoricoEvento.create({
    funcionario_id: funcionario.id,
    funcionario_nome: funcionario.nome,
    tipo,
    data_hora: agora,
    latitude,
    longitude,
    respondeu,
    gerou_alerta: geraAlerta,
  });

  let alerta = null;
  if (geraAlerta) {
    alerta = await base44.entities.Alerta.create({
      funcionario_id: funcionario.id,
      funcionario_nome: funcionario.nome,
      matricula: funcionario.matricula,
      tipo,
      descricao: TIPO_LABEL[tipo],
      data_hora: agora,
      area_nome: funcionario.area_nome,
      prioridade: PRIORIDADE[tipo] || 'MEDIA',
      status: 'AGUARDANDO',
      latitude,
      longitude,
      pos_x: funcionario.pos_x,
      pos_y: funcionario.pos_y,
      respondeu,
    });
  }

  await base44.entities.Funcionario.update(funcionario.id, {
    status: geraAlerta ? (PRIORIDADE[tipo] === 'ALTA' ? 'ALERTA' : 'ATENCAO') : 'NORMAL',
    ultima_atualizacao: agora,
    latitude,
    longitude,
  });

  return { alerta, geraAlerta };
}

export const SOCIOEMOCIONAL_LABEL = {
  ESTAVEL: 'Estável',
  ATENTO: 'Atento',
  CRITICO: 'Crítico',
};

export const ENCAMINHAMENTO_LABEL = {
  NENHUM: 'Nenhum',
  TERAPEUTA: 'Terapeuta',
  SETOR_TRANQUILO: 'Setor tranquilo',
};

const PROTOCOLO_PULSEIRA = 'LoRa 433MHz (baixa frequência)';

/**
 * Simula a leitura da pulseira bônus (ESP32 + antena, protocolo de baixa frequência):
 * envia um número (estresse 0-100) e flags sim/não (movimento e risco socioemocional).
 * Atualiza o estado socioemocional do funcionário.
 */
export async function registrarLeituraPulseira({ funcionario, estresse, movimento, risco }) {
  const agora = new Date().toISOString();
  await base44.entities.LeituraPulseira.create({
    funcionario_id: funcionario.id,
    funcionario_nome: funcionario.nome,
    estresse,
    movimento,
    risco,
    protocolo: PROTOCOLO_PULSEIRA,
    data_hora: agora,
  });

  const socioemocional = estresse >= 70 ? 'CRITICO' : estresse >= 40 ? 'ATENTO' : 'ESTAVEL';
  await base44.entities.Funcionario.update(funcionario.id, {
    estresse,
    socioemocional,
    ultima_atualizacao: agora,
  });

  return { socioemocional };
}

/**
 * Cria um alerta preventivo de risco socioemocional para um funcionário com estresse elevado,
 * para que a equipe de apoio possa acionar suporte antes de um incidente.
 */
export async function criarAlertaPreventivo({ funcionario }) {
  const agora = new Date().toISOString();
  const estresse = funcionario.estresse || 0;
  return await base44.entities.Alerta.create({
    funcionario_id: funcionario.id,
    funcionario_nome: funcionario.nome,
    matricula: funcionario.matricula,
    tipo: 'RISCO_SOCIOEMOCIONAL',
    descricao: `Estresse elevado (${estresse}/100) — apoio socioemocional recomendado`,
    data_hora: agora,
    area_nome: funcionario.area_nome,
    prioridade: estresse >= 70 ? 'ALTA' : 'MEDIA',
    status: 'AGUARDANDO',
    pos_x: funcionario.pos_x,
    pos_y: funcionario.pos_y,
  });
}