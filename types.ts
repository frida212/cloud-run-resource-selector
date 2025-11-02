
export enum ResourceType {
  SERVICE = 'Service',
  JOB = 'Job',
  WORKER_POOL = 'Worker pool',
}

export interface RecommendationResult {
  recommendation: ResourceType;
  explanation: string;
}
