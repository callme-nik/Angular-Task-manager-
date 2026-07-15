import { CommonModule } from '@angular/common';
import { Component, Input, Signal, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Comment } from '../../../models/comment.model';
import { CommentService } from '../../../services/comment.service';
import { CommentItem } from '../comment-item/comment-item';


@Component({
  selector: 'app-comments-section',
  imports: [CommonModule, FormsModule, CommentItem],
  templateUrl: './comments-section.html',
  styleUrl: './comments-section.scss',
})
export class CommentsSection {
  private readonly commentService = inject(CommentService);

  @Input({ required: true }) taskId!: string;

  readonly newAuthor = signal('');
  readonly newText = signal('');

  comments!: Signal<Comment[]>;

  ngOnInit() {
    this.comments = this.commentService.getComments(this.taskId);
  }

  addComment() {
    const text = this.newText().trim();
    const author = this.newAuthor().trim() || 'Anonymous';
    if (!text) {
      return;
    }
    this.commentService.addComment(this.taskId, author, text);
    this.newText.set('');
  }

  onReply(event: { parentId: string; text: string }) {
    this.commentService.addReply(this.taskId, event.parentId, 'Anonymous', event.text);
  }
}