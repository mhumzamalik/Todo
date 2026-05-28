import TaskItem from './TaskItem';

// TaskList renders the list of task items or nothing when the list is empty.
function TaskList({
  tasks,
  editingId,
  editingText,
  onChangeEditText,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onToggle,
  onDelete,
}) {
  if (!tasks.length) {
    return null;
  }

  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={editingId === task.id}
          editingText={editingText}
          onChangeEditText={onChangeEditText}
          onStartEdit={onStartEdit}
          onCancelEdit={onCancelEdit}
          onSaveEdit={onSaveEdit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
