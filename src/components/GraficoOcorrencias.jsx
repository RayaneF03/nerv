import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { subDays, format, isSameDay } from 'date-fns';

export default function GraficoOcorrencias({ alertas = [] }) {
  const dados = Array.from({ length: 7 }).map((_, i) => {
    const dia = subDays(new Date(), 6 - i);
    return {
      dia: format(dia, 'dd/MM'),
      ocorrencias: alertas.filter((a) => a.data_hora && isSameDay(new Date(a.data_hora), dia)).length,
    };
  });

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <p className="text-sm font-medium text-foreground">Ocorrências nos últimos 7 dias</p>
      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dados}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="dia" tickLine={false} axisLine={false} fontSize={11} stroke="hsl(var(--muted-foreground))" />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} stroke="hsl(var(--muted-foreground))" width={24} />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid hsl(var(--border))',
                background: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))',
                fontSize: 12,
              }}
            />
            <Bar dataKey="ocorrencias" fill="#435547" radius={[2, 2, 0, 0]} maxBarSize={38} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
