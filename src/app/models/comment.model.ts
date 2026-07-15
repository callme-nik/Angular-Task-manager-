export interface Comment {
    id: string;
    taskId: string;
    author: string;
    text: string;
    createdAt: string; // ISO date string
    replies: Comment[];
}