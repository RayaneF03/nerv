import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { LayoutDashboard, Siren, Users, Map, Watch, ShieldAlert, ShieldCheck, Sun, Moon, BrainCircuit, HeartPulse, Settings, FileText } from 'lucide-react';
import UserMenu from '@/components/UserMenu';

const NAV_GROUPS = [
  {
    titulo: 'Operação',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/alertas', label: 'Alertas', icon: Siren },
      { to: '/funcionarios', label: 'Funcionários', icon: Users },
      { to: '/mapa', label: 'Mapa', icon: Map },
    ],
  },
  {
    titulo: 'Prevenção & bem-estar',
    items: [
      { to: '/ia-preventiva', label: 'IA Preventiva', icon: BrainCircuit },
      { to: '/bem-estar', label: 'Bem-estar', icon: HeartPulse },
    ],
  },
  {
    titulo: 'Dispositivos',
    items: [
      { to: '/simulador', label: 'Simulador', icon: Watch },
    ],
  },
  {
    titulo: 'Sistema',
    items: [
      { to: '/proposta', label: 'Proposta', icon: FileText },
      { to: '/configuracoes', label: 'Configurações', icon: Settings },
    ],
  },
];

const FLAT = NAV_GROUPS.flatMap((g) => g.items);

// Layout do administrador — centro de comando com barra superior clara.
export default function LayoutAdmin() {
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();

  const navItem = ({ to, label, icon: Icon }) => {
    const active = pathname === to;
    return (
      <Link
        key={to}
        to={to}
        className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
          active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
      >
        <Icon className="h-4 w-4" /> {label}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-muted text-foreground">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-semibold tracking-tight text-foreground">NERV · Admin</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Centro de comando</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1.5 lg:flex">
            {NAV_GROUPS.map((g, gi) => (
              <React.Fragment key={g.titulo}>
                {gi > 0 && <span className="mx-2 h-6 w-px self-center bg-border" />}
                {g.items.map(navItem)}
              </React.Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-sm border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground sm:flex">
              <ShieldCheck className="h-3.5 w-3.5" /> Administrador
            </span>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted"
              aria-label="Alternar tema"
            >
              <Sun className="h-4 w-4 hidden dark:block" />
              <Moon className="h-4 w-4 block dark:hidden" />
            </button>
            <UserMenu />
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto px-4 pb-2.5 lg:hidden">{FLAT.map(navItem)}</nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
        <Outlet />
      </main>
    </div>
  );
}