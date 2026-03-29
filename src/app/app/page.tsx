"use client";
import { useState, useEffect } from "react";

interface Task {
  id: string;
  description: string;
  isCompleted: boolean;
}

export default function TaskApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() !== "") {
      setTasks([...tasks, { id: Date.now().toString(), description: newTask, isCompleted: false }]);
      setNewTask("");
    }
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, isCompleted: !task.isCompleted } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="bg-gray-950 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-white mb-6">Your Tasks</h1>
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task"
          className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
        />
        <button onClick={addTask} className="bg-teal-500 hover:bg-teal-400 text-gray-950 font-medium px-5 py-3 rounded-xl transition">
          Add
        </button>
      </div>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 hover:border-teal-500/30 transition group flex justify-between items-center">
            <div onClick={() => toggleTaskCompletion(task.id)} className={`flex-1 cursor-pointer ${task.isCompleted ? "line-through text-gray-500" : "text-white"}`}>
              {task.description}
            </div>
            <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}