export type ItemStatus = 'Planned' | 'Analysis' | 'InProgress' | 'Blocked' | 'Done';

export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface BaseEntity {
  id: string;
  projectId: string;
  owner: string;
  status: ItemStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  deadline?: string;
  reviewDate?: string;
  sourceLink?: string;
  manualText?: string;
  notes?: string;
}

export interface NamedEntity extends BaseEntity {
  name: string;
}

export interface TitledEntity extends BaseEntity {
  title: string;
}

export interface Project {
  id: string;
  name: string;
  status: string;
  progress: number;
  healthScore: number;
  targetRelease: string;
  ba: string;
  po: string;
  techLead: string;
  owner: string;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  reviewDate?: string;
  sourceLink?: string;
  manualText?: string;
  notes?: string;
}

export interface LinkedSystem extends NamedEntity {
  systemType: string;
}

export interface ConfluenceSource extends TitledEntity {
  pageId: string;
}

export interface JiraItem extends TitledEntity {
  ticketKey: string;
}

export interface DataFlow extends NamedEntity {
  fromSystem: string;
  toSystem: string;
}

export interface SqlQuery extends TitledEntity {
  query: string;
}

export interface SqlResult extends TitledEntity {
  rowCount: number;
}

export interface AsanaTask extends TitledEntity {
  taskId: string;
}

export interface Deadline extends TitledEntity {
  dueAt: string;
}

export interface Requirement extends TitledEntity {
  requirementType: string;
}

export interface Decision extends TitledEntity {
  decisionDate: string;
}

export interface OpenQuestion extends TitledEntity {
  askedTo: string;
}

export interface Risk extends TitledEntity {
  impact: string;
}

export interface Dependency extends TitledEntity {
  dependsOn: string;
}

export interface Communication extends TitledEntity {
  channel: string;
}

export interface Meeting extends TitledEntity {
  meetingAt: string;
}

export interface AiSummary extends TitledEntity {
  summaryType: string;
}

export interface ExportDraft extends TitledEntity {
  format: string;
}

export interface TraceabilityItem extends TitledEntity {
  mappedTo: string;
}

export interface Stakeholder extends NamedEntity {
  role: string;
}

export interface AcceptanceCriteria extends TitledEntity {
  scenario: string;
}

export interface BaQualityIssue extends TitledEntity {
  severity: string;
}

export interface AppDataModel {
  projects: Project[];
  linkedSystems: LinkedSystem[];
  confluenceSources: ConfluenceSource[];
  jiraItems: JiraItem[];
  dataFlows: DataFlow[];
  sqlQueries: SqlQuery[];
  sqlResults: SqlResult[];
  asanaTasks: AsanaTask[];
  deadlines: Deadline[];
  requirements: Requirement[];
  decisions: Decision[];
  openQuestions: OpenQuestion[];
  risks: Risk[];
  dependencies: Dependency[];
  communications: Communication[];
  meetings: Meeting[];
  aiSummaries: AiSummary[];
  exportDrafts: ExportDraft[];
  traceabilityItems: TraceabilityItem[];
  stakeholders: Stakeholder[];
  acceptanceCriteria: AcceptanceCriteria[];
  baQualityIssues: BaQualityIssue[];
}

export interface StoredAppData {
  data: AppDataModel;
  lastSavedAt: string;
}
