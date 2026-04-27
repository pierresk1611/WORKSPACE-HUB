import type { AppDataModel, ItemStatus, Priority, Project } from '../types';

const DEMO_PROJECT_ID = 'project-driver-app';
const now = '2026-04-27T09:00:00.000Z';

const baseFields = {
  projectId: DEMO_PROJECT_ID,
  owner: 'Peter',
  status: 'Analysis' as ItemStatus,
  priority: 'High' as Priority,
  createdAt: now,
  updatedAt: now,
  reviewDate: '2026-05-15',
  sourceLink: 'https://local.demo/driver-app',
  manualText: 'Demo seed for local BA prototype.',
  notes: 'Generated demo record for prototype validation.'
};

export const demoProject: Project = {
  id: DEMO_PROJECT_ID,
  name: 'Driver App',
  status: 'Analýza',
  progress: 37,
  healthScore: 72,
  targetRelease: 'Q3 2026',
  ba: 'Peter',
  po: 'Katka',
  techLead: 'Marek',
  owner: 'Peter',
  priority: 'High',
  createdAt: now,
  updatedAt: now,
  reviewDate: '2026-05-15',
  sourceLink: 'https://local.demo/driver-app/project',
  manualText: 'Demo project for local-only modeling.',
  notes: 'No external APIs used.'
};

export const demoData: AppDataModel = {
  projects: [demoProject],
  linkedSystems: [
    { ...baseFields, id: 'ls-1', name: 'Dispatch Core', systemType: 'Internal API', deadline: '2026-06-15' }
  ],
  confluenceSources: [
    { ...baseFields, id: 'conf-1', title: 'Driver App Discovery Notes', pageId: 'CONF-101', deadline: '2026-05-30' }
  ],
  jiraItems: [
    { ...baseFields, id: 'jira-1', title: 'Trip lifecycle analysis', ticketKey: 'DRV-218', deadline: '2026-05-20' }
  ],
  dataFlows: [
    { ...baseFields, id: 'flow-1', name: 'Trip Status Sync', fromSystem: 'Driver App', toSystem: 'Dispatch Core', deadline: '2026-06-10' }
  ],
  sqlQueries: [
    { ...baseFields, id: 'sqlq-1', title: 'Trip completion KPI query', query: 'SELECT status, COUNT(*) FROM trips GROUP BY status;', deadline: '2026-05-25' }
  ],
  sqlResults: [
    { ...baseFields, id: 'sqlr-1', title: 'KPI Query Output', rowCount: 4, deadline: '2026-05-25' }
  ],
  asanaTasks: [
    { ...baseFields, id: 'asana-1', title: 'Prepare interview script', taskId: 'AS-41', deadline: '2026-05-05' }
  ],
  deadlines: [
    { ...baseFields, id: 'ddl-1', title: 'Approve analysis scope', dueAt: '2026-05-12', deadline: '2026-05-12' }
  ],
  requirements: [
    { ...baseFields, id: 'req-1', title: 'Offline mode for poor signal zones', requirementType: 'Functional', deadline: '2026-06-01' }
  ],
  decisions: [
    { ...baseFields, id: 'dec-1', title: 'Use event-driven sync for trip updates', decisionDate: '2026-04-22', deadline: '2026-05-18' }
  ],
  openQuestions: [
    { ...baseFields, id: 'oq-1', title: 'How to handle rejected trips?', askedTo: 'Katka', deadline: '2026-05-03' }
  ],
  risks: [
    { ...baseFields, id: 'risk-1', title: 'Legacy API throttling may delay updates', impact: 'High', deadline: '2026-05-08' }
  ],
  dependencies: [
    { ...baseFields, id: 'dep-1', title: 'Identity service role mapping', dependsOn: 'IAM Team', deadline: '2026-05-22' }
  ],
  communications: [
    { ...baseFields, id: 'comm-1', title: 'Weekly BA status digest', channel: 'Slack #driver-app', deadline: '2026-05-06' }
  ],
  meetings: [
    { ...baseFields, id: 'meet-1', title: 'Sprint analysis checkpoint', meetingAt: '2026-05-07T10:00:00.000Z', deadline: '2026-05-07' }
  ],
  aiSummaries: [
    { ...baseFields, id: 'ai-1', title: 'Interview synthesis summary', summaryType: 'Interview', deadline: '2026-05-09' }
  ],
  exportDrafts: [
    { ...baseFields, id: 'exp-1', title: 'Stakeholder pack v0', format: 'PDF', deadline: '2026-05-13' }
  ],
  traceabilityItems: [
    { ...baseFields, id: 'trace-1', title: 'REQ-1 -> JIRA DRV-218', mappedTo: 'DRV-218', deadline: '2026-05-24' }
  ],
  stakeholders: [
    { ...baseFields, id: 'stake-1', name: 'Operations Manager', role: 'Business Stakeholder', deadline: '2026-05-19' }
  ],
  acceptanceCriteria: [
    { ...baseFields, id: 'ac-1', title: 'Trip accepted within 2 taps', scenario: 'Given trip offer, when driver accepts, then status updates in <2s', deadline: '2026-06-05' }
  ],
  baQualityIssues: [
    { ...baseFields, id: 'qa-1', title: 'Ambiguous cancellation wording', severity: 'Medium', deadline: '2026-05-11' }
  ]
};

export const DEMO_PROJECT_KEY = DEMO_PROJECT_ID;
