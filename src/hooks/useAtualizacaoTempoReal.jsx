import { useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';

// Atualização orientada a eventos: as telas recarregam apenas quando as
// entidades mudam (inscrição em tempo real), com um intervalo lento apenas
// como rede de segurança — evita estourar o limite de requisições do banco.
export default function useAtualizacaoTempoReal(entidades, carregar, intervalo = 120000) {
  const carregarRef = useRef(carregar);
  carregarRef.current = carregar;

  useEffect(() => {
    carregarRef.current();
    const t = setInterval(() => carregarRef.current(), intervalo);

    // Agrupa rajadas de eventos em uma única recarga (debounce de 1s).
    let agendado = null;
    const planejar = () => {
      if (agendado) return;
      agendado = setTimeout(() => {
        agendado = null;
        carregarRef.current();
      }, 1000);
    };

    const unsubs = entidades.map((nome) => base44.entities[nome].subscribe(() => planejar()));

    return () => {
      clearInterval(t);
      if (agendado) clearTimeout(agendado);
      unsubs.forEach((u) => u && u());
    };
  }, [intervalo]);
}