
import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("taskflow-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Work");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...task, title: input.trim(), category }
            : task
        )
      );
      setEditingId(null);
    } else {
      setTasks((prev) => [
        {
          id: Date.now(),
          title: input.trim(),
          completed: false,
          category,
        },
        ...prev,
      ]);
    }

    setInput("");
    setCategory("Work");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setInput("");
    }
  };

  const editTask = (task) => {
    setInput(task.title);
    setCategory(task.category);
    setEditingId(task.id);
  };

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Pending"
        ? !task.completed
        : task.completed;

    return (
      matchesFilter &&
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-slate-800 md:flex">

      {/* SIDEBAR */}
      <aside className="flex w-full flex-col border-b border-slate-200 bg-white p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r md:p-6">

        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
            T
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight">TaskFlow</h1>
            <p className="text-xs text-slate-400">Personal workspace</p>
          </div>
        </div>

        <p className="mb-3 text-xs font-bold tracking-widest text-slate-400">
          MENU
        </p>

        <nav className="flex flex-row gap-2 md:flex-col">
          <button className="flex flex-1 items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3 text-left text-sm font-semibold text-indigo-700">
            <span>▦</span>
            Dashboard
          </button>

          <button
            onClick={() => setFilter("All")}
            className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-slate-500 transition hover:bg-slate-50 hover:text-indigo-600"
          >
            <span>☑</span>
            My Tasks
            <span className="ml-auto rounded-lg bg-slate-100 px-2 py-1 text-xs">
              {total}
            </span>
          </button>
        </nav>

        <div className="mt-8 hidden md:block">
          <p className="mb-3 text-xs font-bold tracking-widest text-slate-400">
            CATEGORIES
          </p>

          <div className="flex items-center gap-3 px-3 py-3 text-sm text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
            Work
          </div>

          <div className="flex items-center gap-3 px-3 py-3 text-sm text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
            Personal
          </div>
        </div>

        <div className="mt-auto hidden md:block">
          <div className="mb-6 rounded-2xl bg-gradient-to-br from-[#252443] to-[#383260] p-5 text-white">
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-lg text-violet-300">
              ✦
            </div>
            <h3 className="mb-2 font-semibold">Stay focused</h3>
            <p className="text-xs leading-6 text-slate-300">
              Small steps every day lead to big results.
            </p>
          </div>

          <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 font-bold text-violet-600">
              S
            </div>
            <div>
              <h4 className="text-sm font-semibold">My Workspace</h4>
              <p className="text-xs text-slate-400">Personal account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1">

        {/* TOPBAR */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-10">
          <p className="text-xs text-slate-400">
            Workspace <span className="mx-2 text-slate-300">/</span> Dashboard
          </p>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600">
              Today
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              {today}
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-10">

          {/* WELCOME */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-100 via-indigo-50 to-purple-100 p-6 md:p-9">
            <div className="relative z-10">
              <p className="text-xs font-bold tracking-[2px] text-indigo-500">
                YOUR PRODUCTIVITY SPACE
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
                Good day! <span className="text-indigo-500">✦</span>
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Let's make today productive. One task at a time.
              </p>
            </div>

            <div className="absolute -right-5 -top-10 text-[150px] text-indigo-300/20">
              ✳
            </div>
          </section>

          {/* STAT CARDS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-lg text-violet-600">
                  ▤
                </div>
                <span className="text-[10px] font-bold tracking-wider text-slate-400">
                  OVERVIEW
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">Total Tasks</p>
              <h3 className="mt-1 text-3xl font-extrabold">{total}</h3>
              <p className="mt-2 text-xs text-slate-400">All tasks in workspace</p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100 text-lg text-orange-500">
                  ◷
                </div>
                <span className="text-[10px] font-bold tracking-wider text-slate-400">
                  IN PROGRESS
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">Pending</p>
              <h3 className="mt-1 text-3xl font-extrabold">{pending}</h3>
              <p className="mt-2 text-xs text-slate-400">Tasks waiting for you</p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-lg text-emerald-600">
                  ✓
                </div>
                <span className="text-[10px] font-bold tracking-wider text-slate-400">
                  ACCOMPLISHED
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-500">Completed</p>
              <h3 className="mt-1 text-3xl font-extrabold">{completed}</h3>
              <p className="mt-2 text-xs text-slate-400">Tasks you've finished</p>
            </div>
          </section>

          {/* PROGRESS */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Daily Progress</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Keep going, you're making progress!
                </p>
              </div>

              <span className="text-2xl font-extrabold text-indigo-600">
                {progress}%
              </span>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>{completed} of {total} completed</span>
              <span>{pending} remaining</span>
            </div>
          </section>

          {/* ADD TASK */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">
                  {editingId ? "Edit Task" : "Create a new task"}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Capture what needs to get done.
                </p>
              </div>

              <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                +
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                placeholder="What do you need to get done?"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-400"
              >
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
              </select>

              <button
                onClick={addTask}
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
              >
                {editingId ? "Update Task" : "+ Add Task"}
              </button>

              {editingId && (
                <button
                  onClick={() => {
                    setInput("");
                    setEditingId(null);
                    setCategory("Work");
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </section>

          {/* TASK LIST */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold">
                  My Tasks
                  <span className="ml-2 rounded-lg bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                    {total}
                  </span>
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Manage your activities and stay on track.
                </p>
              </div>

              <button
                onClick={() => setTasks((prev) => prev.filter((t) => !t.completed))}
                className="text-xs text-slate-400 transition hover:text-red-500"
              >
                Clear completed
              </button>
            </div>

            {/* FILTER + SEARCH */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                {["All", "Pending", "Completed"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                      filter === item
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs outline-none focus:border-indigo-400 sm:w-56"
              />
            </div>

            {/* TASK ITEMS */}
            <div className="mt-5 space-y-3">
              {filteredTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
                  <div className="text-3xl text-indigo-300">✦</div>
                  <h4 className="mt-3 font-semibold text-slate-700">
                    No tasks found
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Add a task or try another filter.
                  </p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-slate-50"
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs transition ${
                        task.completed
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 bg-white hover:border-indigo-500"
                      }`}
                    >
                      {task.completed && "✓"}
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`break-words text-sm font-medium ${
                          task.completed
                            ? "text-slate-400 line-through"
                            : "text-slate-700"
                        }`}
                      >
                        {task.title}
                      </p>

                      <span
                        className={`mt-2 inline-block rounded-md px-2 py-1 text-[10px] font-semibold ${
                          task.category === "Personal"
                            ? "bg-orange-50 text-orange-500"
                            : "bg-indigo-50 text-indigo-500"
                        }`}
                      >
                        {task.category}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => {
                          setInput(task.title);
                          setCategory(task.category);
                          setEditingId(task.id);
                        }}
                        className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                        title="Edit"
                      >
                        ✎
                      </button>

                      <button
                        onClick={() => deleteTask(task.id)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        title="Delete"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">
              Showing {filteredTasks.length} of {total} tasks
            </div>
          </section>

          {/* FOOTER */}
          <footer className="pb-5 text-center text-xs text-slate-400">
            Made for better focus.{" "}
            <span className="font-medium text-indigo-500">
              Built with React & Tailwind CSS.
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
