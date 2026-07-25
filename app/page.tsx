"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Filter = "all" | "active" | "done";
type Todo = { id: number; text: string; done: boolean; category: string };

const starterTodos: Todo[] = [
  { id: 1, text: "完成项目方案初稿", done: false, category: "工作" },
  { id: 2, text: "给妈妈打个电话", done: true, category: "生活" },
  { id: 3, text: "读完《设计中的设计》", done: false, category: "学习" },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(starterTodos);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("clarity-todos");
    if (saved) setTodos(JSON.parse(saved));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("clarity-todos", JSON.stringify(todos));
  }, [todos, hydrated]);

  const visibleTodos = useMemo(
    () => todos.filter((todo) => filter === "all" || (filter === "done" ? todo.done : !todo.done)),
    [filter, todos],
  );
  const remaining = todos.filter((todo) => !todo.done).length;
  const progress = todos.length ? Math.round(((todos.length - remaining) / todos.length) * 100) : 0;

  function addTodo(event: FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos((items) => [{ id: Date.now(), text, done: false, category: "待分类" }, ...items]);
    setInput("");
  }

  function toggleTodo(id: number) {
    setTodos((items) => items.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  }

  function removeTodo(id: number) {
    setTodos((items) => items.filter((todo) => todo.id !== id));
  }

  const today = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(new Date());

  return (
    <main className="page-shell">
      <section className="app-card" aria-label="待办清单">
        <header className="hero">
          <div className="brand-row">
            <span className="brand-mark" aria-hidden="true">✓</span>
            <span className="brand-name">clarity</span>
            <button className="more-button" aria-label="更多选项">•••</button>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">{today}</p>
            <h1>今天，想完成什么？</h1>
            <p>{remaining ? `还剩 ${remaining} 件事，慢慢来，也会抵达。` : "今天的事项都完成啦，去享受一点空白吧。"}</p>
          </div>
          <div className="progress-card" aria-label={`完成进度 ${progress}%`}>
            <div>
              <span>今日进度</span>
              <strong>{progress}%</strong>
            </div>
            <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
          </div>
        </header>

        <section className="content">
          <form className="add-form" onSubmit={addTodo}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="写下你要完成的事…" aria-label="新的待办事项" />
            <button type="submit" aria-label="添加待办事项">+</button>
          </form>

          <nav className="filters" aria-label="待办事项筛选">
            {([ ["all", "全部"], ["active", "进行中"], ["done", "已完成"] ] as [Filter, string][]).map(([value, label]) => (
              <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)} type="button">
                {label}<span>{value === "all" ? todos.length : value === "active" ? remaining : todos.length - remaining}</span>
              </button>
            ))}
          </nav>

          <div className="todo-list" aria-live="polite">
            {visibleTodos.length ? visibleTodos.map((todo) => (
              <article className={`todo ${todo.done ? "is-done" : ""}`} key={todo.id}>
                <button className="check" onClick={() => toggleTodo(todo.id)} aria-label={todo.done ? `标记“${todo.text}”为未完成` : `完成“${todo.text}”`}>
                  {todo.done && "✓"}
                </button>
                <div className="todo-copy">
                  <p>{todo.text}</p>
                  <span>{todo.category}</span>
                </div>
                <button className="delete" onClick={() => removeTodo(todo.id)} aria-label={`删除“${todo.text}”`}>×</button>
              </article>
            )) : <div className="empty-state">这里暂时没有事项。</div>}
          </div>
        </section>

        <footer><span>小步向前，也值得庆祝。</span><span>{todos.length - remaining} / {todos.length} 已完成</span></footer>
      </section>
    </main>
  );
}
