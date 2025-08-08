// src/pages/StatusTasksPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import TaskItem from '../components/TaskItem';

const StatusTasksPage = ({ status, title }) => {
  const tasks = useSelector((state) => state.tasks?.tasks || []);

  const statusKey = status.toLowerCase().replace(/\s+/g, '-'); // normalize (e.g., "In Progress" => "in-progress")

  const filteredTasks = tasks.filter(task => task.status === statusKey);

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => <TaskItem key={task.id} task={task} />)
        ) : (
          <p>No {status.toLowerCase()} tasks.</p>
        )}
      </div>
    </div>
  );
};

export default StatusTasksPage;
