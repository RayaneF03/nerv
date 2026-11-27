import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';

export default function AgendarReuniao({ open, onOpenChange, funcionario, onAgendado }) {
  const [dataHora, setDataHora] = useState('');
  const [tipo, setTipo] = useState('CHECKIN');
  const [observacoes, setObservacoes] = useState('');
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (open) {
      setDataHora('');
      setObservacoes('');
      setTipo('CHECKIN');
    }
  }, [open]);

  const agendar = async () => {
    if (!funcionario || !dataHora) return;
    setSalvando(true);
    try {
      await base44.entities.ReuniaoSuporte.create({
        funcionario_id: funcionario.id,
        funcionario_nome: funcionario.nome,
        data_hora: new Date(dataHora).toISOString(),
        tipo,
        status: 'AGENDADA',
        observacoes,
      });
      onAgendado?.();
      onOpenChange(false);
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agendar reunião de suporte — {funcionario?.nome}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>Tipo de apoio</Label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground"
            >
              <option value="CHECKIN">Check-in / conversa</option>
              <option value="TERAPEUTA">Sessão com terapeuta</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dataHora">Data e hora</Label>
            <Input id="dataHora" type="datetime-local" value={dataHora} onChange={(e) => setDataHora(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="obs">Observações</Label>
            <Input id="obs" value={observacoes} onChange={(e) => setObservacoes(e.target.value)} placeholder="Motivo do acompanhamento…" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={agendar} disabled={salvando || !dataHora}>{salvando ? 'Agendando…' : 'Agendar reunião'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}