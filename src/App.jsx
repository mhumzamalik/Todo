import { useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

// Storage keys used for local persistence.
const TASKS_STORAGE_KEY = 'todo.tasks';
const FILTERS = ['All', 'Active', 'Completed'];

function App() {
  // App state: tasks, current filter, validation/error text, and editing state.
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Load saved tasks from localStorage on first render.
  useEffect(() => {
    const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    document.documentElement.classList.add('dark');
  }, []);

  // Persist tasks whenever the list changes.
  useEffect(() => {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Compute which tasks should be visible based on the selected filter.
  const visibleTasks = useMemo(() => {
    if (filter === 'Active') {
      return tasks.filter((task) => !task.completed);
    }
    if (filter === 'Completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  // Create and add a new task to the list.
  const addTask = (text) => {
    const newTask = {
      id: uuidv4(),
      text,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((current) => [newTask, ...current]);
    setError('');
  };

  // Helper for updating a task by id with new values.
  const updateTask = (id, payload) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...payload } : task))
    );
  };

  // Toggle the completed state of a task.
  const toggleComplete = (id) => {
    updateTask(id, { completed: !tasks.find((task) => task.id === id)?.completed });
    setError('');
  };

  // Remove a task, and clear edit state if that task was being edited.
  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingText('');
    }
  };

  // Begin editing a task by storing its id and current text.
  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
    setError('');
  };

  // Save changes to the task text after validating the input.
  const saveEdit = (id) => {
    const trimmed = editingText.trim();
    if (!trimmed) {
      setError('A task title is required to save edits.');
      return;
    }

    updateTask(id, { text: trimmed });
    setEditingId(null);
    setEditingText('');
    setError('');
  };

  // Cancel the active edit and reset editing state.
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-glow shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-slate-950/40">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
                Todo Manager
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                Build better habits with a modern task tracker.
              </h1>
            </div>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Add new tasks, edit existing tasks, and filter your list between all, active, and completed items.
            Your tasks are saved locally so you can keep using the app anywhere.
          </p>
        </header>

        {/* Task entry form: the input component handles adding new tasks. */}
        <TaskInput onAdd={addTask} error={error} setError={setError} />

        <section className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-glow shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {tasks.length > 0
                ? `You have ${tasks.filter((task) => !task.completed).length} active task${tasks.filter((task) => !task.completed).length !== 1 ? 's' : ''}`
                : 'No tasks yet — add your first todo!'}
            </p>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${filter === item ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950' : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Task list renders the tasks that match the selected filter. */}
          <TaskList
            tasks={visibleTasks}
            editingId={editingId}
            editingText={editingText}
            onChangeEditText={setEditingText}
            onStartEdit={startEditing}
            onCancelEdit={cancelEdit}
            onSaveEdit={saveEdit}
            onToggle={toggleComplete}
            onDelete={deleteTask}
          />

          {/* Show a placeholder when there are no tasks. */}
          {tasks.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50/80 p-10 text-center text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-400">
              <p className="text-lg font-semibold">No tasks yet</p>
              <p className="mt-3 max-w-xl mx-auto text-sm leading-6">
                Your todo list is empty. Add a new task above to start organizing your day with a clean and responsive interface.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
