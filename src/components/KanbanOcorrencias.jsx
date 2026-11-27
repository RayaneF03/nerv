import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { format } from 'date-fns';
import { MapPin } from 'lucide-react';
import StatusBadge from '@/components/StatusBadge';

const COLUNAS = [
  { key: 'AGUARDANDO', titulo: 'Pendente', cor: 'text-rose-600 dark:text-rose-400', barra: 'bg-rose-500' },
  { key: 'EM_ATENDIMENTO', titulo: 'Em atendimento', cor: 'text-amber-600 dark:text-amber-400', barra: 'bg-amber-500' },
  { key: 'ATENDIDO', titulo: 'Resolvido', cor: 'text-emerald-600 dark:text-emerald-400', barra: 'bg-emerald-500' },
];

export default function KanbanOcorrencias({ alertas, onMover }) {
  const [origem, setOrigem] = useState(null);

  const onDragEnd = (result) => {
    setOrigem(null);
    const { destination, draggableId } = result;
    if (!destination) return;
    const destino = destination.droppableId;
    const alvo = alertas.find((a) => a.id === draggableId);
    if (alvo && alvo.status !== destino) onMover(draggableId, destino);
  };

  return (
    <DragDropContext onDragStart={() => setOrigem(true)} onDragEnd={onDragEnd}>
      <div className="grid gap-4 lg:grid-cols-3">
        {COLUNAS.map((col) => {
          const itens = alertas.filter((a) => a.status === col.key);
          return (
            <div key={col.key} className="flex flex-col rounded-lg border border-border bg-muted/40">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${col.barra}`} />
                  <h3 className={`text-sm font-semibold ${col.cor}`}>{col.titulo}</h3>
                </div>
                <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground ring-1 ring-border">
                  {itens.length}
                </span>
              </div>
              <Droppable droppableId={col.key}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 space-y-3 overflow-y-auto p-3 transition-colors ${
                      snapshot.isDraggingOver ? 'bg-emerald-500/5' : ''
                    }`}
                    style={{ minHeight: 220 }}
                  >
                    {itens.map((a, index) => (
                      <Draggable key={a.id} draggableId={a.id} index={index}>
                        {(prov, snap) => (
                          <div
                            ref={prov.innerRef}
                            {...prov.draggableProps}
                            {...prov.dragHandleProps}
                            className={`rounded-xl border bg-card p-3.5 shadow-sm transition-shadow ${
                              snap.isDragging ? 'shadow-lg ring-2 ring-emerald-500/40' : 'border-border'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-foreground">{a.descricao || a.tipo}</p>
                              <StatusBadge value={a.prioridade} />
                            </div>
                            <p className="mt-1.5 text-xs text-muted-foreground">{a.funcionario_nome}</p>
                            <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{a.area_nome || '—'}</span>
                              <span>{a.data_hora ? format(new Date(a.data_hora), 'dd/MM HH:mm') : '—'}</span>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                    {itens.length === 0 && (
                      <p className="py-8 text-center text-xs text-muted-foreground/60">Arraste um chamado para cá.</p>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}