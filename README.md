# Task Manager (Angular Developer Machine Test)

A small task management module built with Angular: task CRUD, a reactive
task form, task details with rich text, and recursive nested comments.

## Setup Instructions

\```bash
npm install
npm start        # http://localhost:4200
\```

## Angular Version

Angular **21.2.19** (Standalone Components, no NgModules).

## Packages Used

| Package | Purpose |
|---|---|
| `@angular/core`, `@angular/router`, `@angular/forms`, `@angular/common` | Core framework, routing, Reactive Forms |
| `ngx-quill` + `quill` | Rich text editor for task descriptions (Bold, Italic, Underline, Bullet List) |

## Assumptions Made

- No backend/API. Tasks load once from `public/assets/tasks.json` via
  `HttpClient`; CRUD then mutates an in-memory signal store for the session.
- Comments are in-memory only, per the brief: *"Comments may be stored
  locally (JSON or in-memory). Backend persistence is not required."*
  Tasks and comments both reset on refresh — expected, not a bug.
- No auth system, so comment authorship is a free-text field; replies
  default to "Anonymous."
- Deadline validation compares at the day level (time-of-day ignored),
  since the form uses `<input type="date">`.
- Calendar View bonus was not implemented, to keep focus on the mandatory
  requirements.

## Application Architecture

\```
src/app/
├── models/            # Task and Comment interfaces
├── services/
│   ├── task.service.ts     # Signal-based task store + HttpClient load + CRUD
│   └── comment.service.ts  # Signal-based comment store, recursive add-reply
├── components/
│   ├── task-list/          # List page: view/add/edit/delete
│   ├── task-form/          # Reactive Form shared by create + edit
│   ├── task-details/       # Rich text description + comments
│   └── comments/
│       ├── comments-section/   # Top-level list + "new comment" form
│       └── comment-item/       # Recursive component: renders itself for replies
├── app.routes.ts       # Lazy-loaded standalone routes
├── app.config.ts       # Router, HttpClient, Quill toolbar providers
└── app.ts / app.html   # Root shell
\```

| Path | Component |
|---|---|
| `/tasks` | Task List |
| `/tasks/new` | Task Form (create) |
| `/tasks/:id` | Task Details |
| `/tasks/:id/edit` | Task Form (edit) |

**State Management:** Angular Signals (`signal()`, `computed()`,
`.asReadonly()`) instead of NgRx. Private writable signals are only
exposed read-only; components can read state freely but can only mutate
it through the service's own methods — the same discipline NgRx enforces
via actions/reducers, with far less boilerplate for a state graph this small.

**Recursive Comments:** `CommentItem` imports itself
(`imports: [CommentItem]`) — the standard Angular pattern for recursive
standalone components — so it can render `<app-comment-item>` again for
each reply, at any depth. Reply events bubble up to `CommentsSection`,
the only place that mutates state via `CommentService.addReply`, which
recursively walks the tree to find the right parent.

**Validation:** `Validators.required` on all fields, `maxLength(120)` on
title, and a custom `notInPastValidator()` on deadline. Errors show only
after a field is touched.# Task Manager (Angular Developer Machine Test)

A small task management module built with Angular: task CRUD, a reactive
task form, task details with rich text, and recursive nested comments.

## Setup Instructions

\```bash
npm install
npm start        # http://localhost:4200
\```

## Angular Version

Angular **21.2.19** (Standalone Components, no NgModules).

## Packages Used

| Package | Purpose |
|---|---|
| `@angular/core`, `@angular/router`, `@angular/forms`, `@angular/common` | Core framework, routing, Reactive Forms |
| `ngx-quill` + `quill` | Rich text editor for task descriptions (Bold, Italic, Underline, Bullet List) |

## Assumptions Made

- No backend/API. Tasks load once from `public/assets/tasks.json` via
  `HttpClient`; CRUD then mutates an in-memory signal store for the session.
- Comments are in-memory only, per the brief: *"Comments may be stored
  locally (JSON or in-memory). Backend persistence is not required."*
  Tasks and comments both reset on refresh — expected, not a bug.
- No auth system, so comment authorship is a free-text field; replies
  default to "Anonymous."
- Deadline validation compares at the day level (time-of-day ignored),
  since the form uses `<input type="date">`.
- Calendar View bonus was not implemented, to keep focus on the mandatory
  requirements.

## Application Architecture

\```
src/app/
├── models/            # Task and Comment interfaces
├── services/
│   ├── task.service.ts     # Signal-based task store + HttpClient load + CRUD
│   └── comment.service.ts  # Signal-based comment store, recursive add-reply
├── components/
│   ├── task-list/          # List page: view/add/edit/delete
│   ├── task-form/          # Reactive Form shared by create + edit
│   ├── task-details/       # Rich text description + comments
│   └── comments/
│       ├── comments-section/   # Top-level list + "new comment" form
│       └── comment-item/       # Recursive component: renders itself for replies
├── app.routes.ts       # Lazy-loaded standalone routes
├── app.config.ts       # Router, HttpClient, Quill toolbar providers
└── app.ts / app.html   # Root shell
\```

| Path | Component |
|---|---|
| `/tasks` | Task List |
| `/tasks/new` | Task Form (create) |
| `/tasks/:id` | Task Details |
| `/tasks/:id/edit` | Task Form (edit) |

**State Management:** Angular Signals (`signal()`, `computed()`,
`.asReadonly()`) instead of NgRx. Private writable signals are only
exposed read-only; components can read state freely but can only mutate
it through the service's own methods — the same discipline NgRx enforces
via actions/reducers, with far less boilerplate for a state graph this small.

**Recursive Comments:** `CommentItem` imports itself
(`imports: [CommentItem]`) — the standard Angular pattern for recursive
standalone components — so it can render `<app-comment-item>` again for
each reply, at any depth. Reply events bubble up to `CommentsSection`,
the only place that mutates state via `CommentService.addReply`, which
recursively walks the tree to find the right parent.

**Validation:** `Validators.required` on all fields, `maxLength(120)` on
title, and a custom `notInPastValidator()` on deadline. Errors show only
after a field is touched.