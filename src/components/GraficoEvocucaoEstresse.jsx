import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format } from 'date-fns';

// Evolução do estresse ao longo do tempo.
// Sem funcionarioId: média da equipe por dia. Com funcionarioId: leituras individuais.
export default function GraficoEvolucaoEstresse({ leituras = [], funcionarioId }) {
  const data = useMemo(() => {
    if (funcionarioId) {
      return leituras
        .filter((l) => l.funcionario_id === funcionarioId)
        .map((l) => ({
          t: new Date(l.data_hora),
          hora: format(new Date(l.data_hora), 'dd/MM HH:mm'),
          estresse: l.estresse || 0,
        }))
        .sort((a, b) => a.t - b.t);
    }
    const byDay = {};
    leituras.forEach((l) => {
      if (!l.data_hora) return;
      const t = new Date(l.data_hora);
      const key = format(t, 'dd/MM');
      if (!byDay[key]) byDay[key] = { t, soma: 0, count: 0 };
      byDay[key].soma += l.estresse || 0;
      byDay[key].count += 1;
    });
    return Object.entries(byDay)
      .map(([key, v]) => ({ hora: key, estresse: Math.round(v.soma / v.count), t: v.t }))
      .sort((a, b) => a.t - b.t);
  }, [leituras, funcionarioId]);

  if (data.length === 0) {
    return <p className="py-10 text-center text-sm text-muted-foreground">Sem leituras da pulseira para exibir ainda.</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="hora" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
        <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--popover-foreground))' }} />
        <ReferenceLine y={70} stroke="#a06e6e" strokeDasharray="4 4" label={{ value: 'Crítico', fontSize: 10, fill: '#a06e6e', position: 'insideTopRight' }} />
        <ReferenceLine y={40} stroke="#9c8a5c" strokeDasharray="4 4" />
        <Line type="monotone" dataKey="estresse" stroke="#6c8371" strokeWidth={2} dot={{ r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}