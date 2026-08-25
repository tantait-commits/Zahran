export interface Todo {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  async list(): Promise<Todo[]> {
    return json<Todo[]>(await fetch("/api/todos"));
  },
  async create(title: string): Promise<Todo> {
    return json<Todo>(
      await fetch("/api/todos", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title }),
      }),
    );
  },
  async setDone(id: string, done: boolean): Promise<Todo> {
    return json<Todo>(
      await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ done }),
      }),
    );
  },
  async remove(id: string): Promise<void> {
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`delete failed (${res.status})`);
  },
};
