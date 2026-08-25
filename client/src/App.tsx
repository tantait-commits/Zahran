import { useEffect, useMemo, useState } from "react";
import { api, type Todo } from "./api.js";

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .list()
      .then(setTodos)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const remaining = useMemo(() => todos.filter((t) => !t.done).length, [todos]);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    try {
      const created = await api.create(value);
      setTodos((prev) => [...prev, created]);
      setTitle("");
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function toggle(todo: Todo) {
    try {
      const updated = await api.setDone(todo.id, !todo.done);
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function remove(todo: Todo) {
    try {
      await api.remove(todo.id);
      setTodos((prev) => prev.filter((t) => t.id !== todo.id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Zahran</h1>
        <p className="app__subtitle">A tiny full-stack task board</p>
      </header>

      <form className="composer" onSubmit={addTodo}>
        <input
          className="composer__input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task title"
        />
        <button className="composer__button" type="submit">
          Add
        </button>
      </form>

      {error && <p className="banner banner--error">{error}</p>}

      <section className="list" aria-live="polite">
        {loading ? (
          <p className="list__empty">Loading…</p>
        ) : todos.length === 0 ? (
          <p className="list__empty">No tasks yet. Add your first one above.</p>
        ) : (
          <ul className="list__items">
            {todos.map((todo) => (
              <li key={todo.id} className={`item ${todo.done ? "item--done" : ""}`}>
                <label className="item__label">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggle(todo)}
                  />
                  <span className="item__title">{todo.title}</span>
                </label>
                <button
                  className="item__delete"
                  onClick={() => remove(todo)}
                  aria-label={`Delete ${todo.title}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="app__footer">
        {remaining} {remaining === 1 ? "task" : "tasks"} remaining
      </footer>
    </main>
  );
}
