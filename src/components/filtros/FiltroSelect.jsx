import React from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

// Um seletor de filtro rápido para as telas de monitoramento.
export default function FiltroSelect({ label, valor, onValorChange, opcoes }) {
  return (
    <label className="flex items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <Select value={valor} onValueChange={onValorChange}>
        <SelectTrigger className="h-8 w-40 rounded text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded">
          {opcoes.map((o) => (
            <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}