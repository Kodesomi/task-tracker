import React, { useState, useEffect } from 'react';
import TaskItem from '../components/TaskItem';
import {
  useGetTasksQuery,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} from '../features/api/taskApi';

const Dashboard = () => {
  const { data: allTasks = [], isLoading, isError } = useGetTasksQuery();
  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    sortBy: '',
  });

  const [filteredTasks, setFilteredTasks] = useState([]);

  useEffect(() => {
    setFilteredTasks(allTasks);
  }, [allTasks]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    let filtered = [...allTasks];

    if (filters.startDate) {
      filtered = filtered.filter(
        (task) => new Date(task.startDate) >= new Date(filters.startDate)
      );
    }

    if (filters.endDate) {
      filtered = filtered.filter(
        (task) => new Date(task.endDate) <= new Date(filters.endDate)
      );
    }

    if (filters.sortBy === 'priority') {
      filtered.sort((a, b) => a.priority.localeCompare(b.priority));
    } else if (filters.sortBy === 'status') {
      filtered.sort((a, b) => a.status.localeCompare(b.status));
    }

    setFilteredTasks(filtered);
  };

  const handleToggle = async (task) => {
    await updateTask({ ...task, completed: !task.completed });
  };

  const handleDelete = async (taskId) => {
    await deleteTask(taskId);
  };

  if (isLoading) return <p className="text-center text-gray-600">Loading tasks...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load tasks.</p>;

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h2>

      {/* Filter Section */}
      <div className="bg-white border p-6 rounded-lg shadow max-w-2xl mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">Filter Options</h3>
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex flex-col w-full">
            <label className="text-sm text-gray-600 mb-1">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              className="border rounded px-3 py-2"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="text-sm text-gray-600 mb-1">End Date</label>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              className="border rounded px-3 py-2"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="text-sm text-gray-600 mb-1">Sort By</label>
            <select
              name="sortBy"
              value={filters.sortBy}
              onChange={handleFilterChange}
              className="border rounded px-3 py-2"
            >
              <option value="">Select</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
            </select>
          </div>

          <button
            onClick={applyFilters}
            className="bg-blue-600 text-white px-5 py-2 rounded mt-4 md:mt-0 hover:bg-blue-700"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Task List Section */}
      <div className="flex flex-col gap-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={() => handleDelete(task.id)}
            />
          ))
        ) : (
          <p className="text-gray-500">No tasks match the filters.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
