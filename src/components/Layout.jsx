import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Siren, Users, Map, Watch, ShieldCheck, BrainCircuit, HeartPulse, Settings, FileText } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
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

// Layout do funcionário (sidebar escura) — mantém o visual original.
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar-background px-5 py-8 lg:flex">
        <div className="flex items-center gap-2.5 px-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-white">NERV</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-sidebar-foreground/70">Segurança Agro</p>
          </div>
        </div>
        <nav className="mt-10 flex-1 space-y-6 overflow-y-auto">
          {NAV_GROUPS.map((g) => (
            <div key={g.titulo}>
              <p className="px-3 text-[10px] font-medium uppercase tracking-wider text-slate-500">{g.titulo}</p>
              <div className="mt-2 space-y-1.5">
                {g.items.map(({ to, label, icon: Icon }) => {
                  const active = pathname === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
                        active ? 'bg-white/10 text-white' : 'text-sidebar-foreground hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="mt-auto space-y-2">
          <ThemeToggle />
          <p className="px-2 text-[10px] leading-relaxed text-slate-500">
            Ferramenta de segurança ocupacional. Não realiza diagnóstico médico. Dados tratados conforme a LGPD.
          </p>
        </div>
      </aside>

      <nav className="sticky top-0 z-20 flex gap-1.5 overflow-x-auto border-b border-sidebar-border bg-sidebar-background px-4 py-2.5 lg:hidden">
        {FLAT.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs ${
              pathname === to ? 'bg-white/10 text-white' : 'text-sidebar-foreground'
            }`}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
          </Link>
        ))}
      </nav>

      <main className="lg:pl-64">
        <div className="flex items-center justify-end border-b border-border bg-card/60 px-5 py-3 lg:px-10">
          <UserMenu />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}