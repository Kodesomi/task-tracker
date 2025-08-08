import React, { useState } from 'react';
import { useAddTaskMutation } from '../features/api/taskApi';


const AddTask = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'pending',
    priority: 'medium'
  });

  const [addTask] = useAddTaskMutation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (!formData.title || !formData.status) return;
    await addTask(formData);
    setFormData({
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      status: 'pending',
      priority: 'medium'
    });
    setShowForm(false);
  };

  return (
    <div style={{ margin: '2rem auto', maxWidth: '600px' }}>
      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          backgroundColor: '#1976d2',
          color: '#fff',
          padding: '0.75rem 1.5rem',
          borderRadius: '6px',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        {showForm ? 'Close Form' : 'Add New Task'}
      </button>

      {showForm && (
        <div style={{
          marginTop: '1.5rem',
          backgroundColor: '#ffffff',
          padding: '2rem',
          borderRadius: '10px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea>
            <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
            <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="deferred">Deferred</option>
              <option value="deployed">Deployed</option>
            </select>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button onClick={handleAdd} style={{
              backgroundColor: '#4caf50',
              color: '#fff',
              padding: '0.75rem',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}>
              Add Task
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddTask;
