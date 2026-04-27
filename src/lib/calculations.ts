import type { AppDataModel, BaseEntity } from '../types';

const toDate = (value?: string): Date | null => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const isDone = (status: string): boolean => status.toLowerCase() === 'done';

const projectCollections = (data: AppDataModel): BaseEntity[][] => [
  data.linkedSystems,
  data.confluenceSources,
  data.jiraItems,
  data.dataFlows,
  data.sqlQueries,
  data.sqlResults,
  data.asanaTasks,
  data.deadlines,
  data.requirements,
  data.decisions,
  data.openQuestions,
  data.risks,
  data.dependencies,
  data.communications,
  data.meetings,
  data.aiSummaries,
  data.exportDrafts,
  data.traceabilityItems,
  data.stakeholders,
  data.acceptanceCriteria,
  data.baQualityIssues
];

export const calculateProjectProgress = (projectId: string, data: AppDataModel): number => {
  const allItems = projectCollections(data)
    .flat()
    .filter((item) => item.projectId === projectId);

  if (allItems.length === 0) return 0;

  const doneCount = allItems.filter((item) => isDone(item.status)).length;
  return Math.round((doneCount / allItems.length) * 100);
};

export const calculateHealthScore = (projectId: string, data: AppDataModel): number => {
  const now = new Date();
  const allItems = projectCollections(data)
    .flat()
    .filter((item) => item.projectId === projectId);

  if (allItems.length === 0) return 100;

  const overdueCount = allItems.filter((item) => {
    const date = toDate(item.deadline ?? item.reviewDate);
    return !!date && date < now && !isDone(item.status);
  }).length;

  const blockedCount = allItems.filter((item) => item.status.toLowerCase() === 'blocked').length;
  const riskPenalty = Math.min(40, overdueCount * 5 + blockedCount * 3);
  return Math.max(0, 100 - riskPenalty);
};

export const getOverdueItems = (projectId: string, data: AppDataModel): BaseEntity[] => {
  const now = new Date();

  return projectCollections(data)
    .flat()
    .filter((item) => item.projectId === projectId)
    .filter((item) => {
      const date = toDate(item.deadline ?? item.reviewDate);
      return !!date && date < now && !isDone(item.status);
    })
    .sort((a, b) => {
      const aTime = toDate(a.deadline ?? a.reviewDate)?.getTime() ?? 0;
      const bTime = toDate(b.deadline ?? b.reviewDate)?.getTime() ?? 0;
      return aTime - bTime;
    });
};

export const getDeadlinesForProject = (projectId: string, data: AppDataModel): Array<{ id: string; title: string; date: string; status: string }> => {
  const withTitle = (item: BaseEntity): string => ('title' in item ? item.title : 'name' in item ? item.name : item.id);

  return projectCollections(data)
    .flat()
    .filter((item) => item.projectId === projectId)
    .map((item) => ({
      id: item.id,
      title: withTitle(item),
      date: item.deadline ?? item.reviewDate ?? '',
      status: item.status
    }))
    .filter((item) => item.date.length > 0)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};
