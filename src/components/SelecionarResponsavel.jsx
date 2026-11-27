import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { X, Phone, Shield } from 'lucide-react';

const NIVEIS = [
  { nivel: 1, titulo: '1ª Resposta', desc: 'Técnicos de segurança presentes no campo' },
  { nivel: 2, titulo: 'Supervisão', desc: 'Supervisores e encarregados de área' },
  { nivel: 3, titulo: 'Emergência externa', desc: 'SAMU, Bombeiros e apoio médico' },
];

export default function SelecionarResponsavel({ onSelect, onClose }) {
  const [resp, setResp] = useState([]);

  useEffect(() => {
    base44.entities.Responsavel.filter({ ativo: true }, 'nivel', 50).then(setResp);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-lg border border-border bg-card p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-muted-foreground" />
            <h3 className="font-display text-lg font-semibold text-foreground">Acionar responsável</h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Selecione quem a equipe deve acionar para esta ocorrência, conforme a hierarquia de atendimento.
        </p>

        <div className="mt-5 max-h-[60vh] space-y-5 overflow-y-auto pr-1">
          {NIVEIS.map((n) => {
            const lista = resp.filter((r) => r.nivel === n.nivel);
            return (
              <div key={n.nivel}>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{n.titulo}</p>
                <p className="text-xs text-muted-foreground/70">{n.desc}</p>
                <div className="mt-2 space-y-2">
                  {lista.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => onSelect(r)}
                      className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left transition-colors hover:border-emerald-500 hover:bg-muted/50"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{r.nome}</p>
                        <p className="text-xs text-muted-foreground">{r.funcao}{r.area_atuacao ? ` · ${r.area_atuacao}` : ''}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" /> {r.telefone}
                      </span>
                    </button>
                  ))}
                  {lista.length === 0 && <p className="px-1 text-xs text-muted-foreground/60">Nenhum cadastrado neste nível.</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}