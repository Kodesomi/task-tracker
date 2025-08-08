import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setStatusFilter,
  setPriorityFilter,
  setSortBy,
} from '../features/taskSlice';

const TaskFilter = () => {
  const dispatch = useDispatch();

  // ✅ Safe selector with fallback defaults
  const filters = useSelector((state) => state.tasks?.filters || {
    status: 'all',
    priority: 'all',
    sortBy: 'createdAt',
  });

  const { status, priority, sortBy } = filters;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Status Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Filter by Status</label>
        <select
          value={status}
          onChange={(e) => dispatch(setStatusFilter(e.target.value))}
          className="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="all">All</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Priority Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Filter by Priority</label>
        <select
          value={priority}
          onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
          className="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Sort By */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Sort by</label>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
          className="mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="createdAt">Date Created</option>
          <option value="priority">Priority</option>
          <option value="status">Status</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilter;
