import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);

  private readonly _tasks = signal<Task[]>([]);
  private readonly _loaded = signal(false);

  readonly tasks = this._tasks.asReadonly();
  readonly loaded = this._loaded.asReadonly();

  readonly taskCount = computed(() => this._tasks().length);

  loadTasks() {
    if (this._loaded()) {
      return;
    }
    return this.http.get<Task[]>('assets/tasks.json').pipe(
      tap((tasks) => {
        this._tasks.set(tasks);
        this._loaded.set(true);
      })
    );
  }

  getTask(id: string): Task | undefined {
    return this._tasks().find((t) => t.id === id);
  }

  addTask(task: Omit<Task, 'id'>) {
    const newTask: Task = { ...task, id: this.generateId() };
    this._tasks.update((tasks) => [...tasks, newTask]);
    return newTask;
  }

  updateTask(id: string, changes: Omit<Task, 'id'>) {
    this._tasks.update((tasks) =>
      tasks.map((t) => (t.id === id ? { ...t, ...changes, id } : t))
    );
  }

  deleteTask(id: string) {
    this._tasks.update((tasks) => tasks.filter((t) => t.id !== id));
  }

  private generateId(): string {
    return 't' + Math.random().toString(36).slice(2, 10);
  }
}