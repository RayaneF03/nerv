import { useCallback, useEffect, useState } from 'react';

// Configuração do monitoramento (intervalo de atualização e limiar de
// bateria crítica), compartilhada entre telas via localStorage.
const CHAVE = 'nerv_config_monitoramento';
const PADRAO = { intervalo: 30, limiarCritico: 20 };

export default function useConfigMonitoramento() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      setConfig({ ...PADRAO, ...(salvo || {}) });
    } catch {
      setConfig(PADRAO);
    }
  }, []);

  const salvar = useCallback((nova) => {
    setConfig(nova);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(nova));
    } catch {
      // ignora falha de persistência local
    }
  }, []);

  return [config, salvar];
}