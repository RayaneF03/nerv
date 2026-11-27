import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui/button';
import { FileDown, Loader2 } from 'lucide-react';
import { TIPO_LABEL, SOCIOEMOCIONAL_LABEL, ENCAMINHAMENTO_LABEL } from '@/lib/nerv';

const media = (vals) => (vals.length ? Math.round(vals.reduce((s, v) => s + v, 0) / vals.length) : 0);

/**
 * Consolida, para cada funcionário, o histórico de estresse (leituras da pulseira)
 * e as ocorrências (alertas) registradas — base do relatório de tendências.
 */
function consolidar(funcionarios, leituras, alertas) {
  return funcionarios.map((f) => {
    // leituras vêm ordenadas da mais recente para a mais antiga
    const estresses = leituras.filter((l) => l.funcionario_id === f.id).map((l) => l.estresse || 0);
    const doFunc = alertas.filter((a) => a.funcionario_id === f.id);
    const porTipo = {};
    doFunc.forEach((a) => {
      porTipo[a.tipo] = (porTipo[a.tipo] || 0) + 1;
    });

    const ultimas = estresses.slice(0, 5);
    const anteriores = estresses.slice(5, 10);
    let tendencia = 'Histórico insuficiente';
    if (ultimas.length && anteriores.length) {
      const delta = media(ultimas) - media(anteriores);
      tendencia = delta >= 5 ? 'Piorando' : delta <= -5 ? 'Melhorando' : 'Estável';
    }

    return {
      funcionario: f,
      leituras: estresses.length,
      media: media(estresses),
      pico: estresses.length ? Math.max(...estresses) : 0,
      tendencia,
      ocorrencias: doFunc.length,
      porTipo,
    };
  });
}

function gerarPdf(consolidado, { leituras, alertas }) {
  const doc = new jsPDF();
  const L = 14;
  let y = 20;
  const quebra = (alt) => {
    if (y + alt > 280) {
      doc.addPage();
      y = 20;
    }
  };

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('NERV - Relatório Consolidado de Bem-Estar', L, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Gerado em ${format(new Date(), "dd/MM/yyyy 'às' HH:mm")}`, L, y);
  y += 6;

  const datas = [...leituras, ...alertas]
    .filter((d) => d.data_hora)
    .map((d) => new Date(d.data_hora).getTime())
    .filter((t) => !isNaN(t));
  if (datas.length) {
    doc.text(
      `Período dos dados: ${format(new Date(Math.min(...datas)), 'dd/MM/yyyy')} a ${format(new Date(Math.max(...datas)), 'dd/MM/yyyy')}`,
      L,
      y
    );
  }
  y += 10;

  // Resumo da equipe
  const estresseAtual = consolidado.map((c) => c.funcionario.estresse || 0);
  const criticos = consolidado.filter(
    (c) => (c.funcionario.estresse || 0) >= 70 || c.funcionario.socioemocional === 'CRITICO'
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Resumo da equipe', L, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  [
    `Funcionários monitorados: ${consolidado.length}`,
    `Estresse médio atual: ${media(estresseAtual)}/100`,
    `Funcionários em estado crítico: ${criticos.length}${criticos.length ? ` (${criticos.map((c) => c.funcionario.nome).join(', ')})` : ''}`,
    `Leituras de pulseira no período: ${leituras.length}`,
    `Ocorrências registradas no período: ${alertas.length}`,
  ].forEach((linha) => {
    quebra(8);
    doc.text(linha, L, y);
    y += 6;
  });
  y += 4;

  // Histórico por funcionário
  quebra(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Histórico por funcionário', L, y);
  y += 8;

  consolidado.forEach((c) => {
    const f = c.funcionario;
    quebra(40);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(`${f.nome}${f.area_nome ? ` (${f.area_nome})` : ''}`, L, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const detalhes = [
      `Estado atual: estresse ${f.estresse || 0}/100 - ${SOCIOEMOCIONAL_LABEL[f.socioemocional] || 'Estável'} - encaminhamento: ${
        ENCAMINHAMENTO_LABEL[f.encaminhamento] || 'Nenhum'
      }`,
      `Histórico de estresse: ${c.leituras} leitura(s) - média ${c.media}/100 - pico ${c.pico}/100 - tendência: ${c.tendencia}`,
      `Ocorrências: ${c.ocorrencias}${
        c.ocorrencias ? ` (${Object.entries(c.porTipo).map(([t, n]) => `${TIPO_LABEL[t] || t}: ${n}`).join(', ')})` : ''
      }`,
    ];
    detalhes.forEach((linha) => {
      const quebradas = doc.splitTextToSize(linha, 180);
      quebra(quebradas.length * 5 + 4);
      doc.text(quebradas, L, y);
      y += quebradas.length * 5;
    });
    y += 7;
  });

  // Rodapé em todas as páginas
  const paginas = doc.internal.getNumberOfPages();
  for (let i = 1; i <= paginas; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(`NERV - dados sensíveis tratados conforme a LGPD - página ${i} de ${paginas}`, L, 292);
    doc.setTextColor(0);
  }

  doc.save(`relatorio-bem-estar-${format(new Date(), 'yyyy-MM-dd-HHmm')}.pdf`);
}

// Botão que gera e baixa o relatório consolidado (estresse + ocorrências por funcionário).
export default function RelatorioBemEstar() {
  const [gerando, setGerando] = useState(false);

  const gerar = async () => {
    setGerando(true);
    try {
      const [funcionarios, leituras, alertas] = await Promise.all([
        base44.entities.Funcionario.list('nome', 300),
        base44.entities.LeituraPulseira.list('-data_hora', 500),
        base44.entities.Alerta.list('-data_hora', 500),
      ]);
      const consolidado = consolidar(funcionarios, leituras, alertas);
      gerarPdf(consolidado, { leituras, alertas });
    } finally {
      setGerando(false);
    }
  };

  return (
    <Button variant="outline" className="h-11 rounded-xl" onClick={gerar} disabled={gerando}>
      {gerando ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-4 w-4" />}
      {gerando ? 'Gerando…' : 'Relatório consolidado'}
    </Button>
  );
}