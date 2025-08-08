import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Completed from './pages/Completed';
import Pending from './pages/Pending';
import InProgress from './pages/InProgress';
import Deployed from './pages/Deployed';
import Deferred from './pages/Deferred';
import AddTask from './pages/AddTask';
import TaskStats from './pages/TaskStats';

const AppRoutes = () => {
  return (
    <div className="app-container" style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/in-progress" element={<InProgress />} />
          <Route path="/deployed" element={<Deployed />} />
          <Route path="/deferred" element={<Deferred />} />
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/stats" element={<TaskStats />} />
        </Routes>
      </div>
    </div>
  );
};

export default AppRoutes;
