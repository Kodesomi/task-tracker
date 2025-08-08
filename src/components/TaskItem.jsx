import React, { useState } from 'react';
import { Pencil, Trash2, Save } from 'lucide-react';
import { useUpdateTaskMutation } from '../features/api/taskApi';

const priorityColors = {
  low: 'bg-blue-100 text-blue-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

const TaskItem = ({ task, onToggle, onDelete }) => {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState(task.title);
  const [updateTask] = useUpdateTaskMutation();

  const handleEditSubmit = async () => {
    if (editTitle.trim() === '') return;
    await updateTask({ ...task, title: editTitle });
    setEditId(null);
  };

  return (
    <div className="bg-white hover:shadow-lg transition-shadow rounded-lg p-5 border border-gray-200">
      <div className="flex items-start justify-between gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="accent-green-600 mt-1"
        />
        <div className="flex-1">
          {editId === task.id ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 w-full text-sm"
            />
          ) : (
            <h3
              className={`text-md font-semibold ${
                task.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {task.title}
            </h3>
          )}
          {task.description && (
            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
        {task.status && (
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
            {task.status}
          </span>
        )}
      </div>

      <div className="flex justify-end items-center gap-3 mt-4">
        {editId === task.id ? (
          <button
            onClick={handleEditSubmit}
            className="text-green-600 hover:text-green-800"
            title="Save"
          >
            <Save size={18} />
          </button>
        ) : (
          <button
            onClick={() => setEditId(task.id)}
            className="text-blue-600 hover:text-blue-800"
            title="Edit"
          >
            <Pencil size={18} />
          </button>
        )}
        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-800"
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
