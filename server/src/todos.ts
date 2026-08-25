import { randomUUID } from "node:crypto";

export interface Todo {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}

export class TodoStore {
  private todos = new Map<string, Todo>();

  constructor(seed: string[] = []) {
    for (const title of seed) {
      this.create(title);
    }
  }

  list(): Todo[] {
    return [...this.todos.values()].sort((a, b) =>
      a.createdAt.localeCompare(b.createdAt),
    );
  }

  create(title: string): Todo {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new ValidationError("title is required");
    }
    const todo: Todo = {
      id: randomUUID(),
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };
    this.todos.set(todo.id, todo);
    return todo;
  }

  update(id: string, patch: Partial<Pick<Todo, "title" | "done">>): Todo {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new NotFoundError(`todo ${id} not found`);
    }
    if (patch.title !== undefined) {
      const trimmed = patch.title.trim();
      if (!trimmed) {
        throw new ValidationError("title cannot be empty");
      }
      todo.title = trimmed;
    }
    if (patch.done !== undefined) {
      todo.done = Boolean(patch.done);
    }
    this.todos.set(id, todo);
    return todo;
  }

  remove(id: string): void {
    if (!this.todos.delete(id)) {
      throw new NotFoundError(`todo ${id} not found`);
    }
  }
}

export class ValidationError extends Error {}
export class NotFoundError extends Error {}
