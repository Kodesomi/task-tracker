import React from 'react';
import { useSelector } from 'react-redux';
import { FaCheckCircle, FaClock, FaSpinner, FaHourglassEnd, FaTasks } from 'react-icons/fa';

const statusIcons = {
  completed: <FaCheckCircle style={{ color: '#4caf50' }} />,
  pending: <FaClock style={{ color: '#ff9800' }} />,
  'in-progress': <FaSpinner style={{ color: '#2196f3' }} />,
  deferred: <FaHourglassEnd style={{ color: '#9c27b0' }} />,
  deployed: <FaTasks style={{ color: '#607d8b' }} />
};

const statusLabels = {
  completed: 'Completed',
  pending: 'Pending',
  'in-progress': 'In Progress',
  deferred: 'Deferred',
  deployed: 'Deployed'
};

const TaskStats = () => {
  const tasks = useSelector((state) => state.tasks?.tasks || []);

  const countByStatus = (status) => {
    return tasks.filter((task) => task.status === status).length;
  };

  const allStatuses = Object.keys(statusLabels);

  return (
    <div className="task-stats-container" style={{
      backgroundColor: '#f9f9f9',
      padding: '2rem',
      borderRadius: '10px',
      maxWidth: '500px',
      margin: '0 auto',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Task Statistics</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {allStatuses.map((status) => (
          <div key={status} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#ffffff',
            padding: '1rem',
            borderRadius: '8px',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {statusIcons[status]}
              <span style={{ fontWeight: 600 }}>{statusLabels[status]}</span>
            </div>
            <span style={{ fontWeight: 700 }}>{countByStatus(status)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskStats;
