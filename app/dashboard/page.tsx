"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "taskflow-tasks";
const defaultTasks = ["Finish assignment", "Study for exam"];

export default function Dashboard() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Load saved tasks when the page opens
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setTasks(saved ? JSON.parse(saved) : defaultTasks);
    } catch {
      setTasks(defaultTasks);
    }
    setLoaded(true);
  }, []);

  // Save tasks every time they change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  function addTask() {
    const title = newTask.trim();
    if (!title) return;
    setTasks([...tasks, title]);
    setNewTask("");
  }

  function deleteTask(index: number) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="flex h-20 items-center justify-between bg-gray-200 px-10">
        <Link href="/" className="text-2xl font-bold">
          TaskFlow
        </Link>
        <Link href="/" className="font-semibold">
          Login
        </Link>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="min-h-[calc(100vh-5rem)] w-60 bg-gray-200 p-6">
          <nav className="space-y-5 text-sm font-semibold">
            <p>Dashboard</p>
            <p>My Tasks</p>
          </nav>
        </aside>

        {/* Main area */}
        <main className="flex-1 p-10">
          <h1 className="text-3xl font-bold">My Tasks</h1>

          {/* To Do column */}
          <section className="mt-8 w-full max-w-sm rounded-xl bg-gray-100 p-6">
            <h2 className="text-xl font-semibold">To Do</h2>

            {/* Add task */}
            <div className="mt-5 flex gap-2">
              <input
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                placeholder="Add a new task"
                className="h-11 flex-1 rounded-lg bg-white px-4 outline-none placeholder:text-gray-400"
              />
              <button
                onClick={addTask}
                className="rounded-lg bg-violet-700 px-4 font-semibold text-white hover:bg-violet-800"
              >
                Add
              </button>
            </div>

            {/* Task list */}
            <div className="mt-5 space-y-4">
              {tasks.map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg bg-white p-5 font-semibold"
                >
                  <span>{task}</span>
                  <button
                    onClick={() => deleteTask(index)}
                    className="text-sm font-normal text-gray-400 hover:text-red-500"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}