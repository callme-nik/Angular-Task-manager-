import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { CommentsSection } from "../comments/comments-section/comments-section";

@Component({
  selector: 'app-task-details',
  imports: [CommonModule, RouterLink, CommentsSection],
  templateUrl: './task-details.html',
  styleUrl: './task-details.scss',
})
export class TaskDetails {
  private readonly taskService = inject(TaskService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly task = signal<Task | undefined>(undefined);
  readonly notFound = signal(false);
  taskId = '';

  ngOnInit() {
    this.taskId = this.route.snapshot.paramMap.get('id') ?? '';

    const existing = this.taskService.getTask(this.taskId);
    if (existing) {
      this.task.set(existing);
      return;
    }

    // Task not found in memory yet — this happens on a hard refresh of
    // /tasks/:id, since the in-memory signal store resets and tasks.json
    // hasn't been re-fetched yet. Load, then look up again.
    const load$ = this.taskService.loadTasks();
    if (load$) {
      load$.subscribe(() => {
        const loaded = this.taskService.getTask(this.taskId);
        this.task.set(loaded);
        this.notFound.set(!loaded);
      });
    } else {
      this.notFound.set(true);
    }
  }

  goBack() {
    this.router.navigate(['/tasks']);
  }
}