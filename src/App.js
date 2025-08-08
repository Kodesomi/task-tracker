import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Completed from './pages/Completed';
import Pending from './pages/Pending';
import InProgress from './pages/InProgress';
import Deferred from './pages/Deferred';
import Deployed from './pages/Deployed';
import TaskForm from './components/TaskForm';
import Sidebar from './components/Sidebar';

const App = () => {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100 text-gray-900">
        <Sidebar />
       <main className="flex-1 p-6 overflow-y-auto bg-slate-100">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/completed" element={<Completed />} />
            <Route path="/pending" element={<Pending />} />
            <Route path="/in-progress" element={<InProgress />} />
            <Route path="/deferred" element={<Deferred />} />
            <Route path="/deployed" element={<Deployed />} />
            <Route path="/add" element={<TaskForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
