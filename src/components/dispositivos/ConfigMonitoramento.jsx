import React, { useEffect, useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from '@/components/ui/select';

// Diálogo de configuração do monitoramento: intervalo de leitura e
// limiar de bateria crítica.
export default function ConfigMonitoramento({ aberto, onOpenChange, intervalo, limiarCritico, onSalvar }) {
  const [rascunhoIntervalo, setRascunhoIntervalo] = useState(intervalo);
  const [rascunhoLimiar, setRascunhoLimiar] = useState(limiarCritico);

  useEffect(() => {
    if (aberto) {
      setRascunhoIntervalo(intervalo);
      setRascunhoLimiar(limiarCritico);
    }
  }, [aberto, intervalo, limiarCritico]);

  return (
    <Dialog open={aberto} onOpenChange={onOpenChange}>
      <DialogContent className="rounded">
        <DialogHeader>
          <DialogTitle>Configurar monitoramento</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-2">
          <div className="space-y-2.5">
            <Label className="text-xs text-muted-foreground">Intervalo de atualização</Label>
            <Select value={String(rascunhoIntervalo)} onValueChange={(v) => setRascunhoIntervalo(Number(v))}>
              <SelectTrigger className="rounded font-mono text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded">
                <SelectItem value="10">10 segundos</SelectItem>
                <SelectItem value="30">30 segundos</SelectItem>
                <SelectItem value="60">60 segundos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">Bateria crítica abaixo de</Label>
              <span className="font-mono text-sm tabular-nums text-foreground">{rascunhoLimiar}%</span>
            </div>
            <Slider
              value={[rascunhoLimiar]}
              onValueChange={(v) => setRascunhoLimiar(v[0])}
              min={5}
              max={50}
              step={5}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" size="sm" className="rounded" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            size="sm"
            className="rounded"
            onClick={() => {
              onSalvar(rascunhoIntervalo, rascunhoLimiar);
              onOpenChange(false);
            }}
          >
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}