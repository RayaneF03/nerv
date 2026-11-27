import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { base44 } from '@/api/base44Client';
import PageHeader from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogOut, ShieldCheck, HardHat, Sun, Moon, UserCog, Save, Lock } from 'lucide-react';

export default function Configuracoes() {
  const [user, setUser] = useState(null);
  const { theme, setTheme } = useTheme();

  // Perfil
  const [nome, setNome] = useState('');
  const [salvandoNome, setSalvandoNome] = useState(false);

  // Senha
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [salvandoSenha, setSalvandoSenha] = useState(false);

  // Usuários (admin)
  const [usuarios, setUsuarios] = useState([]);
  const [carregandoUsers, setCarregandoUsers] = useState(false);

  useEffect(() => {
    base44.auth.me().then((u) => {
      setUser(u);
      setNome(u?.nome_exibicao || u?.full_name || '');
    }).catch(() => {});
  }, []);

  const isAdmin = user?.perfil === 'admin' || user?.role === 'admin';

  const salvarNome = async () => {
    setSalvandoNome(true);
    try {
      await base44.auth.updateMe({ nome_exibicao: nome });
    } finally {
      setSalvandoNome(false);
    }
  };

  const salvarSenha = async () => {
    if (novaSenha !== confirmaSenha) return;
    if (!user?.id) return;
    setSalvandoSenha(true);
    try {
      await base44.auth.changePassword({
        userId: user.id,
        currentPassword: senhaAtual,
        newPassword: novaSenha,
      });
      setSenhaAtual('');
      setNovaSenha('');
      setConfirmaSenha('');
    } finally {
      setSalvandoSenha(false);
    }
  };

  const carregarUsuarios = async () => {
    setCarregandoUsers(true);
    try {
      const res = await base44.functions.invoke('gerenciarUsuarios', { operacao: 'listar' });
      setUsuarios(res.data?.users || []);
    } finally {
      setCarregandoUsers(false);
    }
  };

  const alterarPerfil = async (usuarioId, novoPerfil) => {
    await base44.functions.invoke('gerenciarUsuarios', { operacao: 'atualizar_perfil', usuario_id: usuarioId, perfil: novoPerfil });
    setUsuarios((prev) => prev.map((u) => (u.id === usuarioId ? { ...u, perfil: novoPerfil } : u)));
  };

  const handleLogout = async () => {
    await base44.auth.logout('/login');
  };

  if (!user) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    );
  }

  return (
    <>
      <PageHeader title="Configurações" subtitle="Gerencie sua conta, segurança e usuários do NERV." />

      <div className="max-w-2xl space-y-6">
        {/* Conta */}
        <Card className="p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Conta</h2>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-sm bg-muted text-foreground">
              {isAdmin ? <ShieldCheck className="h-6 w-6" /> : <HardHat className="h-6 w-6" />}
            </div>
            <div>
              <p className="font-medium text-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground">{isAdmin ? 'Administrador · Centro de comando' : 'Funcionário · Campo'}</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome de exibição</Label>
              <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" value={user.email || ''} disabled className="opacity-60" />
              <p className="text-xs text-muted-foreground">O e-mail é fixo e não pode ser alterado.</p>
            </div>
            <Button onClick={salvarNome} disabled={salvandoNome} className="h-10">
              <Save className="mr-2 h-4 w-4" /> Salvar nome
            </Button>
          </div>
        </Card>

        {/* Senha */}
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Senha</h2>
          </div>
          <div className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="senhaAtual">Senha atual</Label>
              <Input id="senhaAtual" type="password" value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)} placeholder="••••••••" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="novaSenha">Nova senha</Label>
                <Input id="novaSenha" type="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmaSenha">Confirmar nova senha</Label>
                <Input id="confirmaSenha" type="password" value={confirmaSenha} onChange={(e) => setConfirmaSenha(e.target.value)} placeholder="••••••••" />
              </div>
            </div>
            <Button
              onClick={salvarSenha}
              disabled={salvandoSenha || !senhaAtual || !novaSenha || novaSenha !== confirmaSenha}
              className="h-10"
            >
              <Save className="mr-2 h-4 w-4" /> Atualizar senha
            </Button>
          </div>
        </Card>

        {/* Aparência */}
        <Card className="p-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Aparência</h2>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Tema</p>
              <p className="text-xs text-muted-foreground">Alterne entre modo claro e escuro.</p>
            </div>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground hover:bg-muted"
            >
              {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              {theme === 'dark' ? 'Escuro' : 'Claro'}
            </button>
          </div>
        </Card>

        {/* Gerenciar usuários (admin) */}
        {isAdmin && (
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCog className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Gerenciar usuários</h2>
              </div>
              <Button variant="outline" size="sm" onClick={carregarUsuarios} disabled={carregandoUsers}>
                {carregandoUsers ? 'Carregando...' : usuarios.length ? 'Atualizar' : 'Listar usuários'}
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Ajuste o perfil de quem escolheu errado no cadastro.</p>

            <div className="mt-4 space-y-2">
              {usuarios.map((u) => (
                <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{u.nome || u.email}</p>
                    <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                  </div>
                  <div className="inline-flex rounded-lg border border-border p-0.5">
                    {['funcionario', 'admin'].map((p) => (
                      <button
                        key={p}
                        onClick={() => alterarPerfil(u.id, p)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          u.perfil === p ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
                        }`}
                      >
                        {p === 'admin' ? 'Administrador' : 'Funcionário'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {usuarios.length === 0 && (
                <p className="py-6 text-center text-xs text-muted-foreground">Clique em “Listar usuários” para carregar.</p>
              )}
            </div>
          </Card>
        )}

        <Button variant="destructive" onClick={handleLogout} className="h-11">
          <LogOut className="mr-2 h-4 w-4" /> Sair da conta
        </Button>
      </div>
    </>
  );
}