export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
    id: string;
    title: string;
    description: string;
    deadline: string; // ISO date string, e.g. "2026-07-25"
    status: TaskStatus;
}

export const TASK_STATUSES: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];