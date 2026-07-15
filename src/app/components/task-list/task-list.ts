import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  private readonly taskService = inject(TaskService);

  readonly tasks = this.taskService.tasks;
  readonly confirmingDeleteId = signal<string | null>(null);

  ngOnInit() {
    const load$ = this.taskService.loadTasks();
    load$?.subscribe();
  }

  preview(html: string): string {
    const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > 90 ? text.slice(0, 90) + '…' : text;
  }

  askDelete(id: string) {
    this.confirmingDeleteId.set(id);
  }

  cancelDelete() {
    this.confirmingDeleteId.set(null);
  }

  confirmDelete(id: string) {
    this.taskService.deleteTask(id);
    this.confirmingDeleteId.set(null);
  }

  statusClass(status: Task['status']): string {
    return 'status status--' + status.toLowerCase().replace(/\s+/g, '-');
  }
}