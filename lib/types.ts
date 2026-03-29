export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  scheduledAt?: string; // ISO date-time string
  createdAt: string;
  updatedAt: string;
}
