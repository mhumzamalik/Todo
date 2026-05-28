import { useState } from 'react';

// TaskInput renders the form for creating new tasks.
// It validates the task name before calling the add handler.
function TaskInput({ onAdd, error, setError }) {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value.trim();

    // Prevent empty tasks and show an error message.
    if (!trimmed) {
      setError('Please enter a task name before adding.');
      return;
    }

    onAdd(trimmed);
    setValue('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white/90 p-5 shadow-glow shadow-slate-200/50 ring-1 ring-slate-200 dark:bg-slate-900/85 dark:ring-slate-800">
      <label htmlFor="task-input" className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
        Create a new task
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="task-input"
          className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-500 dark:focus:ring-sky-500/20"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type your task here..."
          autoComplete="off"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Add task
        </button>
      </div>
      {error && <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">{error}</p>}
    </form>
  );
}

export default TaskInput;
