import { Injectable, computed, signal } from '@angular/core';
import { Comment } from '../models/comment.model';

@Injectable({ providedIn: 'root' })
export class CommentService {
    private readonly _commentsByTask = signal<Record<string, Comment[]>>({});

    getComments(taskId: string) {
        return computed(() => this._commentsByTask()[taskId] ?? []);
    }

    addComment(taskId: string, author: string, text: string) {
        const comment: Comment = {
            id: this.generateId(),
            taskId,
            author,
            text,
            createdAt: new Date().toISOString(),
            replies: [],
        };
        this._commentsByTask.update((byTask) => ({
            ...byTask,
            [taskId]: [...(byTask[taskId] ?? []), comment],
        }));
    }

    /** Adds a reply anywhere in the tree by recursively searching for parentId. */
    addReply(taskId: string, parentId: string, author: string, text: string) {
        const reply: Comment = {
            id: this.generateId(),
            taskId,
            author,
            text,
            createdAt: new Date().toISOString(),
            replies: [],
        };

        const insertReply = (comments: Comment[]): Comment[] =>
            comments.map((c) => {
                if (c.id === parentId) {
                    return { ...c, replies: [...c.replies, reply] };
                }
                if (c.replies.length) {
                    return { ...c, replies: insertReply(c.replies) };
                }
                return c;
            });

        this._commentsByTask.update((byTask) => ({
            ...byTask,
            [taskId]: insertReply(byTask[taskId] ?? []),
        }));
    }

    private generateId(): string {
        return 'c' + Math.random().toString(36).slice(2, 10);
    }
}