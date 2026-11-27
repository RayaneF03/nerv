import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, LogOut, ChevronDown } from 'lucide-react';

export default function UserMenu() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const handleLogout = async () => {
    await base44.auth.logout('/login');
  };

  const inicial = (user?.email || '?')[0]?.toUpperCase() || '?';
  const perfilLabel = user?.perfil === 'admin' ? 'Administrador' : 'Funcionário';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-sm text-foreground hover:bg-muted transition-colors">
          <span className="grid h-7 w-7 place-items-center rounded-sm bg-muted text-xs font-semibold text-foreground">
            {inicial}
          </span>
          <span className="hidden max-w-[140px] truncate sm:block">{user?.email || '...'}</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="truncate">{user?.email || 'Usuário'}</DropdownMenuLabel>
        <p className="px-2 pb-1 text-xs text-muted-foreground">{perfilLabel}</p>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate('/configuracoes')}>
          <Settings className="mr-2 h-4 w-4" /> Configurações
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
          <LogOut className="mr-2 h-4 w-4" /> Sair da conta
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}