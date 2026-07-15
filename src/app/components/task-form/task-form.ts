import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TASK_STATUSES, TaskStatus } from '../../models/task.model';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, ReactiveFormsModule, QuillModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TaskService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statuses: TaskStatus[] = TASK_STATUSES;
  readonly isEditMode = signal(false);
  private editingId: string | null = null;

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: ['', [Validators.required]],
    deadline: ['', [Validators.required, notInPastValidator()]],
    status: ['Pending' as TaskStatus, [Validators.required]],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return; // create mode — nothing to pre-fill
    }
    this.isEditMode.set(true);
    this.editingId = id;

    const existing = this.taskService.getTask(id);
    if (existing) {
      this.form.patchValue(existing);
    }
  }

  get f() {
    return this.form.controls;
  }


  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();

    if (this.isEditMode() && this.editingId) {
      this.taskService.updateTask(this.editingId, value);
      this.router.navigate(['/tasks', this.editingId]);
    } else {
      const created = this.taskService.addTask(value);
      this.router.navigate(['/tasks', created.id]);
    }
  }

  cancel() {
    this.router.navigate(['/tasks']);
  }
}
/** Deadline cannot be in the past (date-only comparison, time-of-day ignored). */
export function notInPastValidator(): ValidatorFn {
  return (control): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const value = new Date(control.value);
    return value < today ? { pastDate: true } : null;
  };
}