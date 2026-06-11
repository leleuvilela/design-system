/* Leleu Vilela — "lv console" UI kit screens.
   Composes design-system primitives from the global namespace.
   Each screen + chrome piece is exposed on window for index.html. */

const DS = window.LeleuVilelaDesignSystem_a0cfc7;
const { Button, Badge, Avatar, Card, CardHeader, Input, Switch, Checkbox, Callout } = DS;

/* ---------- inline icons (lucide-style, 2px stroke) ---------- */
const Ic = ({ children, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>{children}</svg>
);
const IconGrid = (p) => <Ic {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></Ic>;
const IconFolder = (p) => <Ic {...p}><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></Ic>;
const IconCpu = (p) => <Ic {...p}><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></Ic>;
const IconCog = (p) => <Ic {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></Ic>;
const IconSearch = (p) => <Ic {...p}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></Ic>;
const IconPlus = (p) => <Ic {...p}><path d="M12 5v14M5 12h14"/></Ic>;
const IconMail = (p) => <Ic {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></Ic>;
const IconLock = (p) => <Ic {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></Ic>;
const IconArrow = (p) => <Ic {...p}><path d="M5 12h14M13 6l6 6-6 6"/></Ic>;
const IconBack = (p) => <Ic {...p}><path d="M19 12H5M11 6l-6 6 6 6"/></Ic>;
const IconBolt = (p) => <Ic {...p}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></Ic>;
const IconBell = (p) => <Ic {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></Ic>;

/* ---------- mock data ---------- */
const PROJECTS = [
  { name: "moesp", desc: "Dashboard e-ink para ESP32", accent: "mauve", tag: "Hardware", status: "live", lang: "Rust", dot: "var(--ctp-peach)", people: ["Leleu Vilela", "Marina"] },
  { name: "resumind", desc: "Análise de currículos com IA", accent: "blue", tag: "SaaS", status: "wip", lang: "TypeScript", dot: "var(--ctp-blue)", people: ["Leleu Vilela"] },
  { name: "leniser-wpp", desc: "Automação de WhatsApp", accent: "green", tag: "Bot", status: "live", lang: "Node", dot: "var(--ctp-green)", people: ["Leleu Vilela", "Rui", "Ana"] },
  { name: "cyb-dashboard", desc: "Painel de métricas em tempo real", accent: "teal", tag: "Web", status: "wip", lang: "React", dot: "var(--ctp-sky)", people: ["Leleu Vilela"] },
  { name: "transcript-folder", desc: "Transcrição em lote com Whisper", accent: "peach", tag: "CLI", status: "paused", lang: "Python", dot: "var(--ctp-yellow)", people: ["Leleu Vilela"] },
  { name: "cartao-personalizado", desc: "Cartão Nubank customizável", accent: "pink", tag: "Web", status: "live", lang: "JS", dot: "var(--ctp-pink)", people: ["Leleu Vilela", "Bia"] },
];
const STATUS = { live: { tone: "success", label: "Live" }, wip: { tone: "warning", label: "Em progresso" }, paused: { tone: "neutral", label: "Pausado" } };

/* ---------- Sidebar ---------- */
function Sidebar({ active, onNav }) {
  const items = [
    { id: "overview", label: "Visão geral", Icon: IconGrid },
    { id: "projects", label: "Projetos", Icon: IconFolder },
    { id: "devices", label: "Dispositivos", Icon: IconCpu },
    { id: "settings", label: "Configurações", Icon: IconCog },
  ];
  return (
    <aside style={{ width: 244, flexShrink: 0, background: "var(--surface-sunken)", borderRight: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", padding: "20px 14px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px 22px" }}>
        <img src="../../assets/mark.svg" width="32" height="32" alt="lv" />
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18, color: "var(--text-strong)", letterSpacing: "-0.02em" }}>lv console</span>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {items.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <button key={id} onClick={() => onNav(id)} style={{
              display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", border: "none", cursor: "pointer",
              borderRadius: "var(--radius-md)", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", fontWeight: on ? 600 : 500,
              background: on ? "var(--accent-subtle)" : "transparent", color: on ? "var(--ctp-mauve)" : "var(--text-muted)",
              transition: "background var(--dur-fast) var(--ease-out)", textAlign: "left",
            }}>
              <Icon size={18} /> {label}
            </button>
          );
        })}
      </nav>
      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10, padding: "10px 8px", borderTop: "1px solid var(--border-subtle)" }}>
        <Avatar name="Leleu Vilela" status="online" size={36} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-strong)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Leleu Vilela</div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", fontFamily: "var(--font-mono)" }}>@leleuvilela</div>
        </div>
      </div>
    </aside>
  );
}

/* ---------- Topbar ---------- */
function Topbar({ title, theme, onTheme }) {
  return (
    <header style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 28px", borderBottom: "1px solid var(--border-subtle)", background: "color-mix(in oklab, var(--surface-app) 80%, transparent)" }}>
      <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 600, color: "var(--text-strong)", letterSpacing: "-0.02em" }}>{title}</h1>
      <div style={{ flex: 1 }} />
      <div style={{ width: 240 }}><Input icon={<IconSearch />} placeholder="Buscar projetos…" size="sm" /></div>
      <button onClick={onTheme} title="Alternar tema" style={{ display: "inline-flex", padding: 9, borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", background: "var(--surface-raised)", color: "var(--text-muted)", cursor: "pointer" }}>
        {theme === "mocha" ? <Ic><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></Ic>
                          : <Ic><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></Ic>}
      </button>
      <button title="Notificações" style={{ display: "inline-flex", padding: 9, borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", background: "var(--surface-raised)", color: "var(--text-muted)", cursor: "pointer" }}><IconBell /></button>
      <Button variant="primary" iconLeft={<IconPlus />}>Novo projeto</Button>
    </header>
  );
}

/* ---------- Stat tiles ---------- */
function StatTile({ label, value, delta, tone }) {
  return (
    <Card padding={18} style={{ flex: 1 }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-faint)" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 8 }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 700, color: "var(--text-strong)", letterSpacing: "-0.02em" }}>{value}</span>
        {delta ? <Badge tone={tone} dot>{delta}</Badge> : null}
      </div>
    </Card>
  );
}

/* ---------- Project card ---------- */
function ProjectCard({ p, onOpen }) {
  const st = STATUS[p.status];
  return (
    <Card accent={p.accent} interactive padding={18} onClick={() => onOpen(p)}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: p.dot }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-muted)" }}>{p.lang}</span>
        </div>
        <Badge tone={st.tone} dot={p.status === "live"}>{st.label}</Badge>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 600, color: "var(--text-strong)", letterSpacing: "-0.01em" }}>{p.name}</div>
      <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 3, marginBottom: 16 }}>{p.desc}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex" }}>
          {p.people.map((n, i) => <span key={i} style={{ marginLeft: i ? -8 : 0 }}><Avatar name={n} size={26} /></span>)}
        </div>
        <Badge tone="neutral">{p.tag}</Badge>
      </div>
    </Card>
  );
}

/* ---------- Overview / Dashboard screen ---------- */
function OverviewScreen({ onOpen }) {
  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 22 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ctp-mauve)" }}>Boa noite, Leleu 🌙</span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)", letterSpacing: "-0.025em" }}>Seus projetos</span>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <StatTile label="Projetos ativos" value="12" delta="+2" tone="success" />
        <StatTile label="Dispositivos" value="3" delta="online" tone="info" />
        <StatTile label="Deploys (semana)" value="48" delta="+9%" tone="accent" />
        <StatTile label="Builds falhas" value="1" delta="atenção" tone="warning" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {PROJECTS.map((p) => <ProjectCard key={p.name} p={p} onOpen={onOpen} />)}
      </div>
    </div>
  );
}

/* ---------- Project detail (device focus) ---------- */
function ProjectScreen({ p, onBack }) {
  const [wifi, setWifi] = React.useState(true);
  const [refresh, setRefresh] = React.useState(false);
  return (
    <div style={{ padding: 28, overflow: "auto" }}>
      <button onClick={onBack} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", marginBottom: 18, padding: 0 }}>
        <IconBack size={16} /> Voltar
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: p.dot }} />
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)", letterSpacing: "-0.025em" }}>{p.name}</h2>
        <Badge tone={STATUS[p.status].tone} dot={p.status === "live"}>{STATUS[p.status].label}</Badge>
        <div style={{ flex: 1 }} />
        <Button variant="secondary">Logs</Button>
        <Button variant="primary" iconLeft={<IconBolt />}>Deploy</Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
        <Card padding={0} style={{ overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--text-strong)" }}>Preview do dispositivo</span>
            <Badge tone="info">e-ink · 2.9"</Badge>
          </div>
          <div style={{ padding: 26, display: "flex", justifyContent: "center", background: "var(--surface-sunken)" }}>
            <div style={{ width: 300, background: "#f4f1ea", borderRadius: 10, padding: 20, boxShadow: "var(--shadow-md)", color: "#1c1c1c", fontFamily: "var(--font-mono)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, opacity: .7 }}><span>moesp</span><span>21:48</span></div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700, margin: "10px 0 2px" }}>22.4°C</div>
              <div style={{ fontSize: 13, opacity: .8 }}>Umidade 58% · Quarto</div>
              <div style={{ height: 1, background: "#1c1c1c22", margin: "16px 0" }} />
              <div style={{ fontSize: 13 }}>💜 Bom dia, amor. 12 dias juntos.</div>
            </div>
          </div>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card padding={18}>
            <CardHeader title="Controles" subtitle="Estado em tempo real" />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Switch checked={wifi} onChange={setWifi} label="Conexão Wi-Fi" />
              <Switch checked={refresh} onChange={setRefresh} label="Auto-refresh (60s)" />
              <Checkbox checked label="Notificar ao desconectar" onChange={() => {}} />
            </div>
          </Card>
          <Callout tone={wifi ? "success" : "danger"} title={wifi ? "Dispositivo conectado" : "Sem conexão"}>
            {wifi ? "Último ping há 4s · firmware v1.3.2" : "Verifique a rede do ESP32."}
          </Callout>
        </div>
      </div>
    </div>
  );
}

/* ---------- Login ---------- */
function LoginScreen({ onSignIn }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--surface-app)" }}>
      <div style={{ width: 380, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <img src="../../assets/mark.svg" width="56" height="56" alt="lv" />
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 600, color: "var(--text-strong)", margin: "16px 0 4px", letterSpacing: "-0.02em" }}>lv console</h1>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-muted)", margin: "0 0 28px" }}>Faça login e comece a usar</p>
        <Card padding={24} style={{ width: "100%" }}>
          <form onSubmit={(e) => { e.preventDefault(); onSignIn(); }} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Input label="Endereço de e-mail" icon={<IconMail />} placeholder="voce@exemplo.com" defaultValue="leleu@vilela.dev" />
            <Input label="Sua senha" type="password" icon={<IconLock />} placeholder="•••••••" defaultValue="catppuccin" />
            <Checkbox checked label="Lembrar de mim" onChange={() => {}} />
            <Button type="submit" variant="primary" fullWidth iconRight={<IconArrow />}>Entrar na plataforma</Button>
          </form>
        </Card>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 20 }}>
          Não possui conta? <a href="#" style={{ color: "var(--ctp-mauve)", textDecoration: "none", fontWeight: 600 }}>Crie uma agora</a>
        </p>
      </div>
    </div>
  );
}

/* ---------- App shell / state machine ---------- */
function App() {
  const [authed, setAuthed] = React.useState(false);
  const [nav, setNav] = React.useState("overview");
  const [project, setProject] = React.useState(null);
  const [theme, setTheme] = React.useState("mocha");

  React.useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);

  if (!authed) return <LoginScreen onSignIn={() => setAuthed(true)} />;

  const titles = { overview: "Visão geral", projects: "Projetos", devices: "Dispositivos", settings: "Configurações" };
  return (
    <div style={{ display: "flex", height: "100%", background: "var(--surface-app)" }}>
      <Sidebar active={project ? "projects" : nav} onNav={(id) => { setProject(null); setNav(id); }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar title={project ? project.name : titles[nav]} theme={theme} onTheme={() => setTheme((t) => (t === "mocha" ? "latte" : "mocha"))} />
        <div style={{ flex: 1, minHeight: 0, overflow: "auto" }}>
          {project ? <ProjectScreen p={project} onBack={() => setProject(null)} />
                   : <OverviewScreen onOpen={setProject} />}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { LVApp: App, LVLogin: LoginScreen, LVOverview: OverviewScreen, LVProject: ProjectScreen });
