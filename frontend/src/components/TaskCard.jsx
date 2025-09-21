export default function TaskCard({ task, onToggleComplete }) {
  return (
    <div className="card flex items-start gap-3">
      <input type="checkbox" checked={task.completed} onChange={() => onToggleComplete(task)} />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
          {task.deadline && (
            <span className="text-xs text-gray-500">Due: {new Date(task.deadline).toLocaleDateString()}</span>
          )}
        </div>
        {task.description && <p className="text-sm text-gray-700 mt-1">{task.description}</p>}
        {task.assignee && <p className="text-xs text-gray-500 mt-1">Assignee: {task.assignee.name || task.assignee.email}</p>}
      </div>
    </div>
  )
}

