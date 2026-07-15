import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Comment } from '../../../models/comment.model';

@Component({
  selector: 'app-comment-item',
  imports: [FormsModule, DatePipe, CommentItem], // self-import — this is what enables recursion
  templateUrl: './comment-item.html',
  styleUrl: './comment-item.scss',
})
export class CommentItem {
  @Input({ required: true }) comment!: Comment;
  @Output() reply = new EventEmitter<{ parentId: string; text: string }>();

  readonly replyOpen = signal(false);
  readonly replyText = signal('');

  toggleReply() {
    this.replyOpen.update((v) => !v);
  }

  submitReply() {
    const text = this.replyText().trim();
    if (!text) {
      return;
    }
    this.reply.emit({ parentId: this.comment.id, text });
    this.replyText.set('');
    this.replyOpen.set(false);
  }

  onNestedReply(event: { parentId: string; text: string }) {
    // A reply typed several levels deep bubbles up through each parent
    // CommentItem until it reaches CommentsSection, which is the only
    // place that actually calls CommentService to mutate state.
    this.reply.emit(event);
  }
}