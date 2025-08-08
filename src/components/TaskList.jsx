import React from 'react';
import { useSelector } from 'react-redux';
import {
  useGetTasksQuery,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} from '../features/api/taskApi';
import TaskItem from './TaskItem';
import { useLocation } from 'react-router-dom';

const TaskList = () => {
  const location = useLocation();
  const routePath = location.pathname.replace('/', '');
  const validStatuses = ['todo', 'in-progress', 'completed', 'pending', 'deferred', 'deployed'];
  const routeStatus = validStatuses.includes(routePath) ? routePath : null;

  const filters = useSelector((state) => state.tasks?.filters) || {
    status: 'all',
    priority: 'all',
    sortBy: 'date',
  };

  const { data: tasks = [], isLoading, isError } = useGetTasksQuery();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const filteredTasks = tasks
    .filter((task) => {
      const statusMatch =
        (filters.status === 'all' || task.status === filters.status ||
         (filters.status === 'completed' && task.completed) ||
         (filters.status === 'to-do' && !task.completed && task.status === 'todo') ||
         (filters.status === 'in-progress' && !task.completed && task.status === 'in-progress'))
        &&
        (!routeStatus || task.status === routeStatus);

      const priorityMatch =
        filters.priority === 'all' || task.priority === filters.priority;

      return statusMatch && priorityMatch;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'priority') {
        const order = { high: 3, medium: 2, low: 1 };
        return (order[b.priority] || 0) - (order[a.priority] || 0);
      } else {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });

  const handleToggle = async (task) => {
    await updateTask({ ...task, completed: !task.completed });
  };

  const handleDelete = (id) => {
    deleteTask(id);
  };

  if (isLoading) return <p className="text-center text-gray-600">Loading tasks...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load tasks. Please try again later.</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks found with selected filters.</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={() => handleDelete(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
