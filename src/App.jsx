import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  Check,
  Clock3,
  Cpu,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  MapPinned,
  Menu,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Siren,
  Sparkles,
  Users,
  Watch,
  X,
} from 'lucide-react';
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
  useSearchParams,
} from 'react-router-dom';
import { base44 } from '@/api/base44Client';

const navigation = [
  { to: '/', label: 'Visão geral', icon: LayoutDashboard, end: true },
  { to: '/alertas', label: 'Alertas', icon: Bell },
  { to: '/funcionarios', label: 'Funcionários', icon: Users },
  { to: '/mapa', label: 'Mapa da propriedade', icon: MapPinned },
  { to: '/bem-estar', label: 'Bem-estar', icon: HeartPulse },
  { to: '/ia-preventiva', label: 'IA preventiva', icon: Sparkles },
  { to: '/configuracoes', label: 'Dispositivos e equipe', icon: Cpu },
  { to: '/simulador', label: 'Simulador NERV Wear', icon: Watch },
];

const priorityClass = {
  ALTA: 'danger',
  MEDIA: 'warning',
  BAIXA: 'neutral',
};

const statusClass = {
  NORMAL: 'success',
  ATENCAO: 'warning',
  ALERTA: 'danger',
  OFFLINE: 'neutral',
  AGUARDANDO: 'warning',
  EM_ATENDIMENTO: 'info',
  ATENDIDO: 'success',
};

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value));
}

function humanize(value = '') {
  return value
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
}

function useEntityList(name, order = '', limit = 300) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    base44.entities[name]
      .list(order, limit)
      .then((result) => {
        if (active) setRecords(result);
      })
      .catch((cause) => {
        if (active) setError(cause.message || `Não foi possível carregar ${name}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [name, order, limit, revision]);

  return {
    records,
    loading,
    error,
    reload: () => setRevision((value) => value + 1),
    setRecords,
  };
}

function PageHeader({ title, subtitle, action }) {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">NERV · CENTRO DE OPERAÇÕES</p>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

function Notice({ children, tone = 'error' }) {
  if (!children) return null;
  return <div className={`notice ${tone}`}>{children}</div>;
}

function Loading({ label = 'Carregando dados...' }) {
  return (
    <div className="loading">
      <span className="spinner" />
      {label}
    </div>
  );
}

function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge ${tone}`}>{humanize(children || '—')}</span>;
}

function AuthFrame({ title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-mark">
          <ShieldCheck size={25} />
        </div>
        <div className="auth-heading">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {children}
        {footer && <div className="auth-footer">{footer}</div>}
      </section>
      <span className="auth-caption">NERV · Segurança ocupacional em campo</span>
    </main>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const returnTo = params.get('returnTo') || '/';

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      navigate(returnTo, { replace: true });
    } catch (cause) {
      setError(cause.message || 'E-mail ou senha inválidos.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthFrame
      title="Bem-vindo de volta"
      subtitle="Acesse sua conta"
      footer={
        <>
          Não tem conta? <Link to="/register">Criar uma</Link>
        </>
      }
    >
      <button
        className="button button-outline google-button"
        onClick={() => base44.auth.loginWithProvider('google', new URL(returnTo, window.location.origin).toString())}
        type="button"
      >
        <span className="google-mark">G</span>
        Entrar com Google
      </button>
      <div className="or-divider"><span>ou</span></div>
      <form className="form-stack" onSubmit={submit}>
        <label className="field">
          <span>E-mail</span>
          <input
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@exemplo.com"
            required
            type="email"
            value={email}
          />
        </label>
        <label className="field">
          <span className="field-between">
            Senha <Link to="/forgot-password">Esqueceu a senha?</Link>
          </span>
          <input
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            required
            type="password"
            value={password}
          />
        </label>
        <Notice>{error}</Notice>
        <button className="button button-primary full-width" disabled={busy} type="submit">
          {busy ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </AuthFrame>
  );
}

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function register(event) {
    event.preventDefault();
    if (password !== confirm) {
      setError('As senhas não coincidem.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await base44.auth.register({ email, password });
      setSent(true);
    } catch (cause) {
      setError(cause.message || 'Falha ao criar a conta.');
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    setError('');
    setBusy(true);
    try {
      const result = await base44.auth.verifyOtp({ email, otpCode: otp });
      if (result?.access_token) base44.auth.setToken(result.access_token);
      await base44.auth.updateMe({ perfil: 'funcionario' });
      navigate('/', { replace: true });
    } catch (cause) {
      setError(cause.message || 'Código de verificação inválido.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthFrame
      title={sent ? 'Verifique seu e-mail' : 'Criar uma conta'}
      subtitle={sent ? `Enviamos um código para ${email}` : 'Acesse o centro de operações NERV'}
      footer={<>Já tem conta? <Link to="/login">Entrar</Link></>}
    >
      {sent ? (
        <div className="form-stack">
          <label className="field">
            <span>Código de verificação</span>
            <input
              autoComplete="one-time-code"
              maxLength={6}
              onChange={(event) => setOtp(event.target.value)}
              placeholder="000000"
              value={otp}
            />
          </label>
          <Notice>{error}</Notice>
          <button className="button button-primary full-width" disabled={busy || otp.length < 6} onClick={verify}>
            {busy ? 'Verificando...' : 'Verificar'}
          </button>
          <button
            className="button button-text full-width"
            onClick={() => base44.auth.resendOtp(email).catch((cause) => setError(cause.message || 'Falha ao reenviar o código.'))}
          >
            Reenviar código
          </button>
        </div>
      ) : (
        <form className="form-stack" onSubmit={register}>
          <label className="field"><span>E-mail</span><input autoComplete="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          <label className="field"><span>Senha</span><input autoComplete="new-password" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
          <label className="field"><span>Confirmar senha</span><input autoComplete="new-password" onChange={(event) => setConfirm(event.target.value)} required type="password" value={confirm} /></label>
          <Notice>{error}</Notice>
          <button className="button button-primary full-width" disabled={busy} type="submit">{busy ? 'Criando...' : 'Criar conta'}</button>
        </form>
      )}
    </AuthFrame>
  );
}

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await base44.auth.resetPasswordRequest(email);
      setSent(true);
    } catch (cause) {
      setError(cause.message || 'Não foi possível enviar o link.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthFrame title="Recuperar senha" subtitle="Enviaremos um link para redefinir sua senha." footer={<Link to="/login">Voltar para entrar</Link>}>
      {sent ? <p className="success-message">Se houver uma conta com esse e-mail, você receberá instruções em breve.</p> : (
        <form className="form-stack" onSubmit={submit}>
          <label className="field"><span>E-mail</span><input autoComplete="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
          <Notice>{error}</Notice>
          <button className="button button-primary full-width" disabled={busy} type="submit">{busy ? 'Enviando...' : 'Enviar link'}</button>
        </form>
      )}
    </AuthFrame>
  );
}

function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const resetToken = params.get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (password !== confirm) {
      setError('As senhas não coincidem.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await base44.auth.resetPassword({ resetToken, newPassword: password });
      navigate('/login', { replace: true });
    } catch (cause) {
      setError(cause.message || 'Não foi possível redefinir a senha.');
    } finally {
      setBusy(false);
    }
  }

  if (!resetToken) {
    return <AuthFrame title="Link inválido" subtitle="Solicite um novo link para redefinir sua senha." footer={<Link to="/forgot-password">Solicitar novo link</Link>} />;
  }

  return (
    <AuthFrame title="Nova senha" subtitle="Informe sua nova senha." footer={<Link to="/login">Voltar para entrar</Link>}>
      <form className="form-stack" onSubmit={submit}>
        <label className="field"><span>Nova senha</span><input autoComplete="new-password" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
        <label className="field"><span>Confirmar senha</span><input autoComplete="new-password" onChange={(event) => setConfirm(event.target.value)} required type="password" value={confirm} /></label>
        <Notice>{error}</Notice>
        <button className="button button-primary full-width" disabled={busy} type="submit">{busy ? 'Salvando...' : 'Redefinir senha'}</button>
      </form>
    </AuthFrame>
  );
}

function ProtectedLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    base44.auth.me()
      .then((result) => {
        if (active) setUser(result);
      })
      .catch(() => {
        if (active) navigate(`/login?returnTo=${encodeURIComponent(location.pathname + location.search)}`, { replace: true });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [location.pathname, location.search, navigate]);

  async function logout() {
    try {
      await base44.auth.logout();
      navigate('/login', { replace: true });
    } catch (cause) {
      setError(cause.message || 'Não foi possível encerrar a sessão.');
    }
  }

  if (loading) return <Loading label="Verificando acesso..." />;
  if (!user) return null;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><ShieldCheck size={20} /></span>
          <span><strong>NERV</strong><small>FIELD SAFETY</small></span>
        </Link>
        <div className="nav-caption">OPERAÇÃO</div>
        <nav className="side-nav">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end={end}
              key={to}
              onClick={() => setMenuOpen(false)}
              to={to}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
              {to === '/alertas' && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="connection-status"><span className="live-dot" /> Sistema operacional</div>
          <div className="user-card">
            <span className="avatar">{(user.nome_exibicao || user.full_name || user.email || 'N').slice(0, 1).toUpperCase()}</span>
            <span className="user-meta"><strong>{user.nome_exibicao || user.full_name || 'Usuário'}</strong><small>{user.perfil || user.role || 'funcionário'}</small></span>
            <button aria-label="Sair" className="icon-button" onClick={logout} title="Sair"><LogOut size={16} /></button>
          </div>
        </div>
      </aside>
      {menuOpen && <button aria-label="Fechar menu" className="mobile-backdrop" onClick={() => setMenuOpen(false)} />}
      <main className="main-area">
        <div className="mobile-topbar">
          <button aria-label="Abrir menu" className="icon-button" onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
          <strong>NERV</strong>
          <span className="live-dot" />
        </div>
        <Notice>{error}</Notice>
        <div className="content-wrap">
          <Outlet context={{ user }} />
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, tone = 'slate' }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17} /></span></div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  );
}

function AlertRows({ alerts, onStatusChange }) {
  if (!alerts.length) return <div className="empty-state"><ShieldCheck size={28} /><strong>Nenhum alerta encontrado</strong><span>As ocorrências registradas aparecerão aqui.</span></div>;
  return (
    <div className="table-scroll">
      <table>
        <thead><tr><th>Funcionário</th><th>Ocorrência</th><th>Área</th><th>Prioridade</th><th>Horário</th><th>Status</th><th /></tr></thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id}>
              <td><Link className="table-primary" to={`/ocorrencia?id=${alert.id}`}>{alert.funcionario_nome || 'Funcionário'}</Link><small>{alert.matricula || 'Sem matrícula'}</small></td>
              <td>{humanize(alert.tipo)}<small>{alert.descricao}</small></td>
              <td>{alert.area_nome || '—'}</td>
              <td><Badge tone={priorityClass[alert.prioridade]}>{alert.prioridade}</Badge></td>
              <td>{formatDate(alert.data_hora)}</td>
              <td>
                <select
                  aria-label={`Status de ${alert.funcionario_nome}`}
                  className="status-select"
                  onChange={(event) => onStatusChange(alert, event.target.value)}
                  value={alert.status}
                >
                  <option value="AGUARDANDO">Aguardando</option>
                  <option value="EM_ATENDIMENTO">Em atendimento</option>
                  <option value="ATENDIDO">Atendido</option>
                </select>
              </td>
              <td><Link aria-label="Abrir ocorrência" className="icon-button" to={`/ocorrencia?id=${alert.id}`}><ArrowUpRight size={16} /></Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DashboardPage() {
  const employees = useEntityList('Funcionario');
  const devices = useEntityList('Dispositivo');
  const alerts = useEntityList('Alerta', '-data_hora', 50);
  const [actionError, setActionError] = useState('');
  const openAlerts = alerts.records.filter((alert) => alert.status !== 'ATENDIDO');
  const todayCount = alerts.records.filter((alert) => alert.data_hora && new Date(alert.data_hora).toDateString() === new Date().toDateString()).length;

  return (
    <>
      <PageHeader
        action={<Link className="button button-primary" to="/simulador"><Play size={15} /> Abrir Simulador NERV Wear</Link>}
        subtitle="Monitoramento de segurança ocupacional em campo. Dados atualizados automaticamente."
        title="Centro de Operações NERV"
      />
      {[employees.error, devices.error, alerts.error].filter(Boolean).map((error) => <Notice key={error}>{error}</Notice>)}
      <Notice>{actionError}</Notice>
      {(employees.loading || devices.loading || alerts.loading) ? <Loading /> : (
        <>
          <section className="stats-grid">
            <StatCard icon={Users} label="Funcionários monitorados" value={employees.records.length} note="Ativos no turno" tone="blue" />
            <StatCard icon={Radio} label="Dispositivos conectados" value={devices.records.filter((device) => device.conectado).length} note={`de ${devices.records.length} registrados`} />
            <StatCard icon={Siren} label="Alertas ativos" value={openAlerts.length} note="Aguardando ou em atendimento" tone={openAlerts.length ? 'red' : 'green'} />
            <StatCard icon={Clock3} label="Ocorrências hoje" value={todayCount} note="Eventos registrados" tone="amber" />
          </section>
          <section className="panel">
            <div className="panel-heading"><div><h2>Alertas recentes</h2><p>Ocorrências que podem exigir ação da equipe.</p></div><Link className="text-link" to="/alertas">Ver todos <ArrowUpRight size={14} /></Link></div>
            <AlertRows alerts={openAlerts.slice(0, 5)} onStatusChange={async (alert, status) => {
              setActionError('');
              try {
                await base44.entities.Alerta.update(alert.id, { status });
                alerts.reload();
              } catch (cause) {
                setActionError(cause.message || 'Não foi possível atualizar o alerta.');
              }
            }} />
          </section>
          <section className="panel">
            <div className="panel-heading"><div><h2>Status da equipe</h2><p>Estado mais recente dos funcionários monitorados.</p></div><Link className="text-link" to="/funcionarios">Ver equipe <ArrowUpRight size={14} /></Link></div>
            <div className="employee-grid">
              {employees.records.slice(0, 6).map((employee) => (
                <Link className="employee-card" key={employee.id} to={`/funcionario?id=${employee.id}`}>
                  <span className="avatar">{(employee.nome || 'F').slice(0, 1)}</span>
                  <span className="employee-card-info"><strong>{employee.nome}</strong><small>{employee.area_nome || 'Área não informada'}</small></span>
                  <Badge tone={statusClass[employee.status]}>{employee.status}</Badge>
                </Link>
              ))}
              {!employees.records.length && <div className="empty-inline">Nenhum funcionário cadastrado.</div>}
            </div>
          </section>
        </>
      )}
    </>
  );
}

function AlertsPage() {
  const { records, loading, error, reload } = useEntityList('Alerta', '-data_hora', 300);
  const [filter, setFilter] = useState('ativos');
  const [actionError, setActionError] = useState('');
  const filtered = records.filter((alert) => filter === 'todos' || alert.status !== 'ATENDIDO');

  async function updateStatus(alert, status) {
    setActionError('');
    try {
      const changes = { status };
      if (status === 'ATENDIDO') changes.atendido_em = new Date().toISOString();
      await base44.entities.Alerta.update(alert.id, changes);
      reload();
    } catch (cause) {
      setActionError(cause.message || 'Não foi possível atualizar o alerta.');
    }
  }

  return (
    <>
      <PageHeader subtitle="Alertas com prioridade, tabela e acompanhamento do atendimento." title="Alertas e ocorrências" />
      <Notice>{error || actionError}</Notice>
      <section className="panel">
        <div className="panel-heading"><div><h2>Ocorrências</h2><p>{filtered.length} registro(s)</p></div>
          <div className="segmented-control">
            <button className={filter === 'ativos' ? 'selected' : ''} onClick={() => setFilter('ativos')}>Ativos</button>
            <button className={filter === 'todos' ? 'selected' : ''} onClick={() => setFilter('todos')}>Todos</button>
          </div>
        </div>
        {loading ? <Loading /> : <AlertRows alerts={filtered} onStatusChange={updateStatus} />}
      </section>
    </>
  );
}

function EmployeesPage() {
  const { records, loading, error } = useEntityList('Funcionario');
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => records.filter((employee) => `${employee.nome} ${employee.matricula} ${employee.area_nome}`.toLowerCase().includes(search.toLowerCase())), [records, search]);
  return (
    <>
      <PageHeader subtitle="Acompanhe status, área e informações de segurança da equipe." title="Funcionários" />
      <Notice>{error}</Notice>
      <section className="panel">
        <div className="panel-heading"><div><h2>Equipe monitorada</h2><p>{filtered.length} funcionário(s)</p></div>
          <label className="search-field"><Search size={16} /><input onChange={(event) => setSearch(event.target.value)} placeholder="Buscar funcionário" value={search} /></label>
        </div>
        {loading ? <Loading /> : (
          <div className="table-scroll"><table><thead><tr><th>Funcionário</th><th>Matrícula</th><th>Cargo</th><th>Área</th><th>Status</th><th>Estresse</th><th /></tr></thead>
            <tbody>{filtered.map((employee) => <tr key={employee.id}>
              <td><Link className="table-primary" to={`/funcionario?id=${employee.id}`}>{employee.nome}</Link></td>
              <td>{employee.matricula || '—'}</td><td>{employee.cargo || '—'}</td><td>{employee.area_nome || '—'}</td>
              <td><Badge tone={statusClass[employee.status]}>{employee.status}</Badge></td>
              <td><StressValue value={employee.estresse} /></td>
              <td><Link aria-label="Abrir funcionário" className="icon-button" to={`/funcionario?id=${employee.id}`}><ArrowUpRight size={16} /></Link></td>
            </tr>)}</tbody>
          </table>{!filtered.length && <div className="empty-inline">Nenhum funcionário encontrado.</div>}</div>
        )}
      </section>
    </>
  );
}

function StressValue({ value = 0 }) {
  const tone = value >= 70 ? 'danger' : value >= 40 ? 'warning' : 'success';
  return <span className={`stress-value ${tone}`}><span className="stress-bar"><i style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></span>{value}/100</span>;
}

function EmployeePage() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const [employee, setEmployee] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [person, allAlerts, allReadings] = await Promise.all([
        base44.entities.Funcionario.get(id),
        base44.entities.Alerta.list('-data_hora', 100),
        base44.entities.LeituraPulseira.list('-data_hora', 100),
      ]);
      setEmployee(person);
      setAlerts(allAlerts.filter((item) => item.funcionario_id === id));
      setReadings(allReadings.filter((item) => item.funcionario_id === id).slice(0, 8));
    } catch (cause) {
      setError(cause.message || 'Não foi possível carregar o funcionário.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (id) load(); else { setError('Funcionário não informado.'); setLoading(false); } }, [id]);

  async function refer(action) {
    setBusy(true);
    setError('');
    try {
      await base44.entities.Funcionario.update(id, { encaminhamento: action });
      await load();
    } catch (cause) {
      setError(cause.message || 'Não foi possível atualizar o encaminhamento.');
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Loading />;
  if (!employee) return <><PageHeader title="Funcionário" /><Notice>{error}</Notice><Link className="button button-outline" to="/funcionarios"><ArrowLeft size={15} /> Voltar</Link></>;

  return (
    <>
      <PageHeader action={<Link className="button button-outline" to="/funcionarios"><ArrowLeft size={15} /> Voltar à equipe</Link>} subtitle={`${employee.cargo || 'Funcionário'} · ${employee.area_nome || 'Área não informada'}`} title={employee.nome} />
      <Notice>{error}</Notice>
      <section className="stats-grid two">
        <StatCard icon={Activity} label="Status operacional" value={humanize(employee.status)} note={`Última atualização: ${formatDate(employee.ultima_atualizacao)}`} tone={statusClass[employee.status] === 'danger' ? 'red' : 'blue'} />
        <StatCard icon={HeartPulse} label="Nível de estresse" value={`${employee.estresse || 0}/100`} note={`Estado socioemocional: ${humanize(employee.socioemocional)}`} tone={(employee.estresse || 0) >= 70 ? 'red' : 'green'} />
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Acompanhamento socioemocional</h2><p>Encaminhamento deve ser combinado com o funcionário e a equipe de apoio.</p></div></div>
        <div className="action-row">
          <button className="button button-outline" disabled={busy} onClick={() => refer('NENHUM')}>Sem encaminhamento</button>
          <button className="button button-outline" disabled={busy} onClick={() => refer('TERAPEUTA')}>Encaminhar para terapeuta</button>
          <button className="button button-outline" disabled={busy} onClick={() => refer('SETOR_TRANQUILO')}>Setor mais tranquilo</button>
          <span className="muted">Atual: {humanize(employee.encaminhamento || 'NENHUM')}</span>
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Leituras recentes da pulseira</h2><p>Últimos registros disponíveis.</p></div></div>
        {readings.length ? <div className="table-scroll"><table><thead><tr><th>Horário</th><th>Estresse</th><th>Movimento</th><th>Sinal de risco</th></tr></thead><tbody>{readings.map((reading) => <tr key={reading.id}><td>{formatDate(reading.data_hora)}</td><td><StressValue value={reading.estresse} /></td><td>{reading.movimento ? 'Detectado' : 'Sem movimento'}</td><td>{reading.risco ? <Badge tone="danger">Sim</Badge> : 'Não'}</td></tr>)}</tbody></table></div> : <div className="empty-inline">Nenhuma leitura cadastrada.</div>}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Ocorrências deste funcionário</h2><p>Histórico de alertas associados.</p></div></div>
        {alerts.length ? <AlertRows alerts={alerts} onStatusChange={async (alert, status) => {
          setError('');
          try {
            await base44.entities.Alerta.update(alert.id, { status });
            await load();
          } catch (cause) {
            setError(cause.message || 'Não foi possível atualizar a ocorrência.');
          }
        }} /> : <div className="empty-inline">Nenhuma ocorrência registrada.</div>}
      </section>
    </>
  );
}

function MapPage() {
  const areas = useEntityList('Area');
  const employees = useEntityList('Funcionario');
  const alerts = useEntityList('Alerta', '-data_hora', 100);
  const pendingAlerts = alerts.records.filter((alert) => alert.status !== 'ATENDIDO');
  return (
    <>
      <PageHeader subtitle="Talhões, equipes em campo e ocorrências ativas. A localização depende dos dados enviados pelos dispositivos." title="Mapa da propriedade" />
      {[areas.error, employees.error, alerts.error].filter(Boolean).map((error) => <Notice key={error}>{error}</Notice>)}
      {(areas.loading || employees.loading || alerts.loading) ? <Loading /> : (
        <div className="map-layout">
          <section className="map-canvas">
            <div className="map-grid" />
            {areas.records.map((area, index) => (
              <div className="map-area" key={area.id} style={{ left: `${area.pos_x ?? 8 + index * 24}%`, top: `${area.pos_y ?? 8 + index % 2 * 35}%`, width: `${area.largura ?? 20}%`, height: `${area.altura ?? 24}%` }}>
                <strong>{area.nome}</strong><small>{area.cultura || area.codigo || 'Área de operação'}</small>
              </div>
            ))}
            {employees.records.map((employee, index) => (
              <Link className={`map-marker ${employee.status === 'ALERTA' ? 'marker-alert' : ''}`} key={employee.id} style={{ left: `${employee.pos_x ?? 12 + index * 9}%`, top: `${employee.pos_y ?? 58 + index % 3 * 8}%` }} title={employee.nome} to={`/funcionario?id=${employee.id}`}>
                <Users size={14} /><span>{employee.nome}</span>
              </Link>
            ))}
            {!areas.records.length && !employees.records.length && <div className="map-empty">Cadastre áreas e funcionários para visualizar o mapa.</div>}
            <div className="map-legend"><span><i className="legend-person" /> Equipe</span><span><i className="legend-alert" /> Alerta</span></div>
          </section>
          <aside className="map-side-panel">
            <div className="panel-heading"><div><h2>Alertas ativos</h2><p>{pendingAlerts.length} ocorrência(s)</p></div></div>
            {pendingAlerts.length ? pendingAlerts.map((alert) => <Link className="map-alert" key={alert.id} to={`/ocorrencia?id=${alert.id}`}><span className="alert-symbol"><AlertTriangle size={15} /></span><span><strong>{alert.funcionario_nome}</strong><small>{humanize(alert.tipo)} · {alert.area_nome || 'Área não informada'}</small></span><Badge tone={priorityClass[alert.prioridade]}>{alert.prioridade}</Badge></Link>) : <div className="empty-inline">Sem alertas ativos.</div>}
          </aside>
        </div>
      )}
    </>
  );
}

function OccurrencePage() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const navigate = useNavigate();
  const [alert, setAlert] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    base44.entities.Alerta.get(id)
      .then((record) => { if (active) setAlert(record); })
      .catch((cause) => { if (active) setError(cause.message || 'Não foi possível carregar a ocorrência.'); });
    return () => { active = false; };
  }, [id]);

  async function update(status) {
    setBusy(true);
    setError('');
    try {
      const changes = { status };
      if (status === 'ATENDIDO') changes.atendido_em = new Date().toISOString();
      await base44.entities.Alerta.update(id, changes);
      setAlert((previous) => ({ ...previous, ...changes }));
    } catch (cause) {
      setError(cause.message || 'Não foi possível atualizar a ocorrência.');
    } finally {
      setBusy(false);
    }
  }

  if (!alert && !error) return <Loading />;
  return (
    <>
      <PageHeader action={<button className="button button-outline" onClick={() => navigate('/alertas')}><ArrowLeft size={15} /> Voltar aos alertas</button>} subtitle={alert ? `${alert.area_nome || 'Área não informada'} · ${formatDate(alert.data_hora)}` : ''} title={alert ? humanize(alert.tipo) : 'Ocorrência'} />
      <Notice>{error}</Notice>
      {alert && <div className="detail-grid">
        <section className="panel detail-main">
          <div className="detail-status"><Badge tone={priorityClass[alert.prioridade]}>{alert.prioridade}</Badge><Badge tone={statusClass[alert.status]}>{alert.status}</Badge></div>
          <h2>{alert.funcionario_nome || 'Funcionário'}</h2><p className="muted">{alert.descricao || 'Sem descrição adicional.'}</p>
          <dl className="detail-list"><div><dt>Matrícula</dt><dd>{alert.matricula || '—'}</dd></div><div><dt>Área</dt><dd>{alert.area_nome || '—'}</dd></div><div><dt>Responsável acionado</dt><dd>{alert.responsavel_acionado || 'Ainda não registrado'}</dd></div><div><dt>Atendido em</dt><dd>{formatDate(alert.atendido_em)}</dd></div></dl>
          {alert.funcionario_id && <Link className="text-link" to={`/funcionario?id=${alert.funcionario_id}`}>Ver perfil do funcionário <ArrowUpRight size={14} /></Link>}
          <div className="action-row">
            <button className="button button-outline" disabled={busy} onClick={() => update('EM_ATENDIMENTO')}>Iniciar atendimento</button>
            <button className="button button-primary" disabled={busy} onClick={() => update('ATENDIDO')}><Check size={15} /> Marcar como atendido</button>
          </div>
        </section>
        <section className="panel"><div className="panel-heading"><div><h2>Localização registrada</h2><p>Posição fornecida no momento do alerta.</p></div></div><div className="location-placeholder"><MapPinned size={25} /><span>{alert.latitude != null && alert.longitude != null ? `${alert.latitude.toFixed(5)}, ${alert.longitude.toFixed(5)}` : 'Localização não disponível'}</span></div></section>
      </div>}
    </>
  );
}

async function createWearableEvent(employee, type, answered = false) {
  const now = new Date().toISOString();
  const latitude = employee.latitude ?? -22.296 + (Math.random() - 0.5) * 0.01;
  const longitude = employee.longitude ?? -48.558 + (Math.random() - 0.5) * 0.01;
  const createsAlert = type !== 'NORMAL' && !answered;
  await base44.entities.HistoricoEvento.create({
    funcionario_id: employee.id,
    funcionario_nome: employee.nome,
    tipo: type,
    data_hora: now,
    latitude,
    longitude,
    respondeu: answered,
    gerou_alerta: createsAlert,
  });
  let alert = null;
  if (createsAlert) {
    const priorities = { QUEDA: 'ALTA', PEDIDO_AJUDA: 'ALTA', AUSENCIA_MOVIMENTO: 'MEDIA', DISPOSITIVO_OFFLINE: 'MEDIA' };
    const descriptions = {
      QUEDA: 'Possível queda detectada pelo dispositivo.',
      PEDIDO_AJUDA: 'Pedido de ajuda acionado pelo funcionário.',
      AUSENCIA_MOVIMENTO: 'Ausência de movimento detectada.',
      DISPOSITIVO_OFFLINE: 'Dispositivo sem comunicação.',
    };
    alert = await base44.entities.Alerta.create({
      funcionario_id: employee.id,
      funcionario_nome: employee.nome,
      matricula: employee.matricula,
      tipo: type,
      descricao: descriptions[type],
      data_hora: now,
      area_nome: employee.area_nome,
      prioridade: priorities[type] || 'MEDIA',
      status: 'AGUARDANDO',
      latitude,
      longitude,
      pos_x: employee.pos_x,
      pos_y: employee.pos_y,
      respondeu: answered,
    });
  }
  await base44.entities.Funcionario.update(employee.id, {
    status: createsAlert ? (type === 'QUEDA' || type === 'PEDIDO_AJUDA' ? 'ALERTA' : 'ATENCAO') : 'NORMAL',
    ultima_atualizacao: now,
    latitude,
    longitude,
  });
  return alert;
}

function SimulatorPage() {
  const { records: employees, loading, error } = useEntityList('Funcionario');
  const [employeeId, setEmployeeId] = useState('');
  const [eventType, setEventType] = useState('QUEDA');
  const [stress, setStress] = useState(35);
  const [movement, setMovement] = useState(true);
  const [risk, setRisk] = useState(false);
  const [message, setMessage] = useState('');
  const [actionError, setActionError] = useState('');
  const [busy, setBusy] = useState(false);
  const employee = employees.find((item) => item.id === employeeId);

  useEffect(() => { if (!employeeId && employees[0]) setEmployeeId(employees[0].id); }, [employeeId, employees]);

  async function sendEvent(event) {
    event.preventDefault();
    if (!employee) {
      setActionError('Cadastre ou selecione um funcionário antes de enviar o evento.');
      return;
    }
    setBusy(true);
    setActionError('');
    setMessage('');
    try {
      if (eventType === 'LEITURA_PULSEIRA') {
        const now = new Date().toISOString();
        await base44.entities.LeituraPulseira.create({
          funcionario_id: employee.id,
          funcionario_nome: employee.nome,
          estresse: Number(stress),
          movimento: movement,
          risco,
          protocolo: 'LoRa 433MHz (baixa frequência)',
          data_hora: now,
        });
        const socioemocional = stress >= 70 ? 'CRITICO' : stress >= 40 ? 'ATENTO' : 'ESTAVEL';
        await base44.entities.Funcionario.update(employee.id, { estresse: Number(stress), socioemocional, ultima_atualizacao: now });
        setMessage(`Leitura registrada para ${employee.nome}: estresse ${stress}/100.`);
      } else {
        const alert = await createWearableEvent(employee, eventType);
        setMessage(alert ? `Evento ${humanize(eventType)} registrado e alerta ${alert.prioridade.toLowerCase()} criado.` : `Evento registrado para ${employee.nome}; nenhum alerta foi necessário.`);
      }
    } catch (cause) {
      setActionError(cause.message || 'Não foi possível registrar o evento.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader subtitle="Reproduza eventos enviados pelos dispositivos vestíveis para validar os fluxos do painel." title="Simulador NERV Wear" />
      <Notice>{error || actionError}</Notice>
      <section className="panel simulator-panel">
        <div className="panel-heading"><div><h2>Enviar evento de demonstração</h2><p>O evento será registrado nas entidades Base44 vinculadas a este projeto.</p></div><span className="device-icon"><Watch size={22} /></span></div>
        {loading ? <Loading /> : <form className="simulator-form" onSubmit={sendEvent}>
          <label className="field"><span>Funcionário / dispositivo</span><select onChange={(event) => setEmployeeId(event.target.value)} value={employeeId}><option value="">Selecione um funcionário</option>{employees.map((person) => <option key={person.id} value={person.id}>{person.nome} · {person.dispositivo_codigo || 'sem dispositivo'}</option>)}</select></label>
          <label className="field"><span>Tipo de evento</span><select onChange={(event) => setEventType(event.target.value)} value={eventType}><option value="QUEDA">Queda</option><option value="PEDIDO_AJUDA">Pedido de ajuda / SOS</option><option value="AUSENCIA_MOVIMENTO">Ausência de movimento</option><option value="DISPOSITIVO_OFFLINE">Dispositivo offline</option><option value="NORMAL">Evento normal</option><option value="LEITURA_PULSEIRA">Leitura da pulseira socioemocional</option></select></label>
          {eventType === 'LEITURA_PULSEIRA' && <div className="reading-options">
            <label className="field"><span>Estresse: {stress}/100</span><input max="100" min="0" onChange={(event) => setStress(event.target.value)} type="range" value={stress} /></label>
            <label className="toggle"><input checked={movement} onChange={(event) => setMovement(event.target.checked)} type="checkbox" /> Movimento detectado</label>
            <label className="toggle"><input checked={risk} onChange={(event) => setRisk(event.target.checked)} type="checkbox" /> Sinal de risco socioemocional</label>
          </div>}
          <Notice tone="success">{message}</Notice>
          <button className="button button-primary" disabled={busy || loading || !employees.length} type="submit"><Play size={15} />{busy ? 'Enviando...' : 'Enviar evento'}</button>
        </form>}
      </section>
    </>
  );
}

function WellbeingPage() {
  const employees = useEntityList('Funcionario');
  const readings = useEntityList('LeituraPulseira', '-data_hora', 300);
  const meetings = useEntityList('ReuniaoSuporte', '-data_hora', 100);
  const [personId, setPersonId] = useState('');
  const [meetingType, setMeetingType] = useState('CHECKIN');
  const [meetingDate, setMeetingDate] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [busy, setBusy] = useState(false);
  const critical = employees.records.filter((person) => person.socioemocional === 'CRITICO' || (person.estresse || 0) >= 70);

  async function schedule(event) {
    event.preventDefault();
    const person = employees.records.find((item) => item.id === personId);
    if (!person || !meetingDate) return;
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await base44.entities.ReuniaoSuporte.create({
        funcionario_id: person.id,
        funcionario_nome: person.nome,
        data_hora: new Date(meetingDate).toISOString(),
        tipo: meetingType,
        status: 'AGENDADA',
      });
      setSuccess(`Apoio agendado para ${person.nome}.`);
      meetings.reload();
    } catch (cause) {
      setError(cause.message || 'Não foi possível agendar o apoio.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader subtitle="Acompanhe tendências da pulseira e organize conversas de apoio." title="Bem-estar socioemocional" />
      {[employees.error, readings.error, meetings.error, error].filter(Boolean).map((item) => <Notice key={item}>{item}</Notice>)}
      {(employees.loading || readings.loading || meetings.loading) ? <Loading /> : (
        <>
          <section className="stats-grid three">
            <StatCard icon={HeartPulse} label="Funcionários monitorados" value={employees.records.length} note="Com perfil cadastrado" />
            <StatCard icon={Activity} label="Estado crítico" value={critical.length} note="Estresse elevado ou estado crítico" tone={critical.length ? 'red' : 'green'} />
            <StatCard icon={Radio} label="Leituras da pulseira" value={readings.records.length} note="Registros disponíveis" tone="blue" />
          </section>
          <div className="two-column">
            <section className="panel"><div className="panel-heading"><div><h2>Estado atual da equipe</h2><p>Indicadores informados pelos dispositivos.</p></div></div>
              {employees.records.length ? <div className="wellbeing-list">{employees.records.map((person) => <div className="wellbeing-row" key={person.id}><span className="employee-card-info"><strong>{person.nome}</strong><small>{person.area_nome || 'Área não informada'} · {humanize(person.socioemocional)}</small></span><StressValue value={person.estresse} /></div>)}</div> : <div className="empty-inline">Nenhum funcionário cadastrado.</div>}
            </section>
            <section className="panel"><div className="panel-heading"><div><h2>Agendar reunião de suporte</h2><p>Check-in ou apoio com terapeuta.</p></div></div>
              <form className="form-stack" onSubmit={schedule}>
                <label className="field"><span>Funcionário</span><select onChange={(event) => setPersonId(event.target.value)} required value={personId}><option value="">Selecione</option>{employees.records.map((person) => <option key={person.id} value={person.id}>{person.nome}</option>)}</select></label>
                <label className="field"><span>Tipo de apoio</span><select onChange={(event) => setMeetingType(event.target.value)} value={meetingType}><option value="CHECKIN">Check-in / conversa</option><option value="TERAPEUTA">Sessão com terapeuta</option></select></label>
                <label className="field"><span>Data e hora</span><input onChange={(event) => setMeetingDate(event.target.value)} required type="datetime-local" value={meetingDate} /></label>
                <Notice tone="success">{success}</Notice>
                <button className="button button-primary" disabled={busy} type="submit"><Plus size={15} /> Agendar suporte</button>
              </form>
            </section>
          </div>
          <section className="panel"><div className="panel-heading"><div><h2>Reuniões de suporte</h2><p>Agendamentos disponíveis.</p></div></div>
            {meetings.records.length ? <div className="table-scroll"><table><thead><tr><th>Funcionário</th><th>Tipo</th><th>Data</th><th>Status</th></tr></thead><tbody>{meetings.records.map((meeting) => <tr key={meeting.id}><td>{meeting.funcionario_nome}</td><td>{humanize(meeting.tipo)}</td><td>{formatDate(meeting.data_hora)}</td><td><Badge tone={statusClass[meeting.status]}>{meeting.status}</Badge></td></tr>)}</tbody></table></div> : <div className="empty-inline">Nenhuma reunião agendada.</div>}
          </section>
        </>
      )}
    </>
  );
}

function AiPage() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function analyze() {
    setBusy(true);
    setError('');
    try {
      const response = await base44.functions.invoke('analisePreventivaIA', {});
      setResult(response.analise || response);
    } catch (cause) {
      setError(cause.message || 'Não foi possível executar a análise preventiva.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader action={<button className="button button-primary" disabled={busy} onClick={analyze}><Sparkles size={16} />{busy ? 'Analisando...' : 'Executar análise'}</button>} subtitle="A IA cruza estresse, ocorrências e leituras recentes para apoiar ações preventivas." title="IA preventiva" />
      <Notice>{error}</Notice>
      {!result ? <section className="empty-panel"><span className="feature-icon"><Sparkles size={23} /></span><h2>Análise de risco e prevenção</h2><p>Execute uma análise para consultar sinais de atenção, padrões recorrentes e recomendações preventivas.</p><button className="button button-outline" disabled={busy} onClick={analyze}><RefreshCw size={15} /> Iniciar análise</button></section> : (
        <>
          <section className="panel"><div className="panel-heading"><div><h2>Funcionários que precisam de atenção</h2><p>Recomendações geradas a partir dos dados recentes.</p></div><span className="result-label"><Sparkles size={14} /> ANÁLISE CONCLUÍDA</span></div>
            {result.analises?.length ? <div className="analysis-grid">{result.analises.map((item, index) => <article className="analysis-card" key={`${item.funcionario_nome}-${index}`}><div className="analysis-top"><strong>{item.funcionario_nome}</strong><Badge tone={item.risco === 'alto' ? 'danger' : item.risco === 'medio' ? 'warning' : 'success'}>{item.risco}</Badge></div><p>{item.recomendacao}</p>{item.sinais?.length > 0 && <ul>{item.sinais.map((sign) => <li key={sign}>{sign}</li>)}</ul>}<span className="muted">Ação sugerida: {humanize(item.acao)}</span></article>)}</div> : <div className="empty-inline">Nenhum funcionário com sinais de risco identificados nos dados consultados.</div>}
          </section>
          <div className="two-column">
            <section className="panel"><div className="panel-heading"><div><h2>Padrões observados</h2></div></div>{result.padroes?.length ? <ul className="recommendation-list">{result.padroes.map((item) => <li key={item}>{item}</li>)}</ul> : <div className="empty-inline">Sem padrões registrados.</div>}</section>
            <section className="panel"><div className="panel-heading"><div><h2>Ações preventivas gerais</h2></div></div>{result.prevencao?.length ? <ul className="recommendation-list">{result.prevencao.map((item) => <li key={item}>{item}</li>)}</ul> : <div className="empty-inline">Sem ações sugeridas.</div>}</section>
          </div>
        </>
      )}
    </>
  );
}

function SettingsPage() {
  const devices = useEntityList('Dispositivo');
  const contacts = useEntityList('Responsavel');
  const { user } = useOutletContext();
  return (
    <>
      <PageHeader subtitle="Inventário dos dispositivos vestíveis e responsáveis pela resposta." title="Dispositivos e equipe" />
      {[devices.error, contacts.error].filter(Boolean).map((error) => <Notice key={error}>{error}</Notice>)}
      {(devices.loading || contacts.loading) ? <Loading /> : (
        <>
          <section className="panel"><div className="panel-heading"><div><h2>Dispositivos registrados</h2><p>Relógios e pulseiras NERV Wear.</p></div><span className="panel-count">{devices.records.length}</span></div>
            {devices.records.length ? <div className="table-scroll"><table><thead><tr><th>Código</th><th>Funcionário</th><th>Modelo</th><th>Conexão</th><th>Bateria</th><th>Último sinal</th></tr></thead><tbody>{devices.records.map((device) => <tr key={device.id}><td className="table-primary">{device.codigo}</td><td>{device.funcionario_nome || '—'}</td><td>{device.modelo || '—'}</td><td><Badge tone={device.conectado ? 'success' : 'danger'}>{device.conectado ? 'Conectado' : 'Offline'}</Badge></td><td>{device.bateria != null ? `${device.bateria}%` : '—'}</td><td>{formatDate(device.ultimo_sinal)}</td></tr>)}</tbody></table></div> : <div className="empty-inline">Nenhum dispositivo cadastrado.</div>}
          </section>
          <section className="panel"><div className="panel-heading"><div><h2>Responsáveis de resposta</h2><p>Hierarquia de acionamento por nível.</p></div><span className="panel-count">{contacts.records.length}</span></div>
            {contacts.records.length ? <div className="contact-grid">{[...contacts.records].sort((a, b) => a.nivel - b.nivel).map((contact) => <article className="contact-card" key={contact.id}><span className="contact-level">NÍVEL {contact.nivel}</span><strong>{contact.nome}</strong><span>{contact.funcao || 'Responsável'}</span><small>{contact.area_atuacao || 'Todas as áreas'}</small><small>{contact.telefone || 'Telefone não informado'}</small><Badge tone={contact.ativo ? 'success' : 'neutral'}>{contact.ativo ? 'Ativo' : 'Inativo'}</Badge></article>)}</div> : <div className="empty-inline">Nenhum responsável cadastrado.</div>}
          </section>
          {user?.role === 'admin' && <div className="role-note"><ShieldCheck size={15} /> Você está acessando como administrador. O gerenciamento de usuários está disponível pelas funções administrativas do projeto.</div>}
        </>
      )}
    </>
  );
}

function ProposalPage() {
  return (
    <>
      <PageHeader subtitle="Segurança ocupacional para equipes em operações rurais." title="Projeto NERV" />
      <section className="proposal-hero"><span className="feature-icon"><ShieldCheck size={25} /></span><div><h2>Prevenção, resposta e acompanhamento em campo</h2><p>O NERV integra dispositivos vestíveis, comunicação e um painel de operações para apoiar o cuidado com trabalhadores em áreas extensas.</p></div></section>
      <div className="feature-grid">
        {[
          [Siren, 'Resposta a eventos', 'Alertas priorizados para quedas, pedidos de ajuda e outros sinais de risco.'],
          [MapPinned, 'Visibilidade operacional', 'Áreas, equipes e ocorrências reunidas no mapa da propriedade.'],
          [HeartPulse, 'Apoio socioemocional', 'Leituras de estresse e organização de reuniões de suporte.'],
          [Sparkles, 'Prevenção assistida', 'Análise dos dados disponíveis para destacar padrões e ações preventivas.'],
        ].map(([Icon, title, copy]) => <article className="feature-card" key={title}><Icon size={19} /><strong>{title}</strong><p>{copy}</p></article>)}
      </div>
      <p className="privacy-note">Dados de bem-estar são sensíveis. O acesso e o uso devem seguir as permissões e políticas da organização, com tratamento adequado conforme a LGPD.</p>
    </>
  );
}

function NotFoundPage() {
  return <div className="empty-panel"><h1>404</h1><p>Esta página não foi encontrada.</p><Link className="button button-outline" to="/">Voltar ao início</Link></div>;
}

export {
  AiPage,
  AlertsPage,
  DashboardPage,
  EmployeePage,
  EmployeesPage,
  ForgotPasswordPage,
  LoginPage,
  MapPage,
  NotFoundPage,
  OccurrencePage,
  ProtectedLayout,
  ProposalPage,
  RegisterPage,
  ResetPasswordPage,
  SettingsPage,
  SimulatorPage,
  WellbeingPage,
};
