import { useMemo, useState } from 'react';
import { demoData } from './data/demoData';

type NavItem = { key: string; label: string };

const navItems: NavItem[] = [
  { key: 'overview', label: 'Prehľad' },
  { key: 'projects', label: 'Projekty' },
  { key: 'linked', label: 'Prepojené systémy' },
  { key: 'confluence', label: 'Confluence zdroje' },
  { key: 'jira', label: 'Jira zdroje' },
  { key: 'kafka', label: 'Kafka / dátové toky' },
  { key: 'sql', label: 'SQL Workspace' },
  { key: 'asana', label: 'Asana tasky' },
  { key: 'calendar', label: 'Kalendár a deadliny' },
  { key: 'requirements', label: 'Požiadavky' },
  { key: 'decisions', label: 'Rozhodnutia' },
  { key: 'questions', label: 'Otvorené otázky' },
  { key: 'risks', label: 'Riziká a závislosti' },
  { key: 'communication', label: 'Komunikácia' },
  { key: 'meetings', label: 'Meetingy a prepisy' },
  { key: 'ai', label: 'AI Project Agent' },
  { key: 'exports', label: 'Exporty' },
  { key: 'traceability', label: 'Traceability Matrix' },
  { key: 'stakeholders', label: 'Stakeholder mapa' },
  { key: 'acceptance', label: 'Acceptance Criteria & QA' },
  { key: 'quality', label: 'BA Quality Check' },
  { key: 'settings', label: 'Nastavenia' }
];

const statusBanner = 'Local prototype mode: aplikácia beží lokálne, používa iba mock dáta alebo manuálne vložený text. Nečíta priamo Confluence, Jira, Teams, Asana, Kafka ani databázu.';

const Badge = ({ text }: { text: string }) => <span className="badge">{text}</span>;

const PriorityBadge = ({ priority = 'High' }: { priority?: string }) => <span className={`badge badge-${priority.toLowerCase()}`}>Priority: {priority}</span>;

const StatusBadge = ({ status = 'Analysis' }: { status?: string }) => <span className="badge badge-status">Status: {status}</span>;

const OverviewContent = () => (
  <>
    <div className="cards-grid">
      <article className="card"><h3>Progress</h3><p className="kpi">37%</p><StatusBadge status="Analýza" /></article>
      <article className="card"><h3>Health Score</h3><p className="kpi">72</p><PriorityBadge priority="Medium" /></article>
      <article className="card"><h3>Open Risks</h3><p className="kpi">5</p><PriorityBadge priority="High" /></article>
      <article className="card"><h3>Upcoming Deadlines</h3><p className="kpi">7</p><StatusBadge status="InProgress" /></article>
    </div>
    <section className="card">
      <h3>Roadmap Snapshot</h3>
      <div className="bars">
        <div><span>Analýza</span><div className="bar"><i style={{ width: '37%' }} /></div></div>
        <div><span>Návrh</span><div className="bar"><i style={{ width: '22%' }} /></div></div>
        <div><span>Delivery readiness</span><div className="bar"><i style={{ width: '54%' }} /></div></div>
      </div>
    </section>
    <section className="card">
      <h3>Latest Items</h3>
      <table>
        <thead><tr><th>Názov</th><th>Owner</th><th>Status</th><th>Priorita</th></tr></thead>
        <tbody>
          <tr><td>Trip lifecycle analysis</td><td>Peter</td><td>Analysis</td><td>High</td></tr>
          <tr><td>Offline mode requirement</td><td>Peter</td><td>InProgress</td><td>High</td></tr>
          <tr><td>Identity dependency</td><td>Marek</td><td>Blocked</td><td>Critical</td></tr>
        </tbody>
      </table>
    </section>
  </>
);

const GenericContent = ({ title }: { title: string }) => (
  <section className="card">
    <h2>{title}</h2>
    <p>Táto sekcia používa lokálne demo dáta a je pripravená na doplnenie tabuliek, kariet a detailov.</p>
  </section>
);

export function App() {
  const [activeRoute, setActiveRoute] = useState(navItems[0].key);
  const [search, setSearch] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(demoData.projects[0]?.id ?? '');

  const selectedProject = useMemo(
    () => demoData.projects.find((project) => project.id === selectedProjectId) ?? demoData.projects[0],
    [selectedProjectId]
  );

  const filteredNav = useMemo(
    () => navItems.filter((item) => item.label.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const activeTitle = navItems.find((item) => item.key === activeRoute)?.label ?? 'Prehľad';

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Workspace Hub</h1>
        <nav>
          {filteredNav.map((item) => (
            <button
              key={item.key}
              className={item.key === activeRoute ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveRoute(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Aktuálny projekt</p>
            <h2>{selectedProject?.name ?? 'Driver App'}</h2>
          </div>
          <div className="topbar-controls">
            <select value={selectedProjectId} onChange={(event) => setSelectedProjectId(event.target.value)}>
              {demoData.projects.map((project) => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
            <input
              type="search"
              value={search}
              placeholder="Globálne vyhľadávanie"
              onChange={(event) => setSearch(event.target.value)}
            />
            <Badge text="Local mode" />
            <Badge text="Manual input only" />
            <Badge text="No external integrations" />
          </div>
        </header>

        <section className="status-banner">{statusBanner}</section>

        <section className="content-header">
          <h2>{activeTitle}</h2>
          <div className="content-badges">
            <StatusBadge status={selectedProject?.status} />
            <PriorityBadge priority={selectedProject?.priority} />
          </div>
        </section>

        <section className="content">
          {activeRoute === 'overview' ? <OverviewContent /> : <GenericContent title={activeTitle} />}
        </section>
      </main>
    </div>
  );
}
