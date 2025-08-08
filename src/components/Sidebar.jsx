import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaChartBar,
  FaPlus,
  FaSpinner,
  FaLayerGroup,
  FaAngleDoubleRight,
} from 'react-icons/fa';

const Sidebar = () => {
  const links = [
    { to: '/', icon: <FaLayerGroup />, label: 'Dashboard' },
    { to: '/completed', icon: <FaCheckCircle />, label: 'Completed Tasks' },
    { to: '/pending', icon: <FaClock />, label: 'Pending Tasks' },
    { to: '/in-progress', icon: <FaSpinner />, label: 'In Progress Tasks' },
    { to: '/deployed', icon: <FaAngleDoubleRight />, label: 'Deployed Tasks' },
    { to: '/deferred', icon: <FaClock />, label: 'Deferred Tasks' },
    { to: '/stats', icon: <FaChartBar />, label: 'Task Stats' },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 text-white flex flex-col p-6">
      {/* Logo / Title */}
      <div className="text-2xl font-bold flex items-center mb-10 space-x-3">
        <FaTasks className="text-white" />
        <span>Task Manager</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2 flex-grow">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-md transition ${
                isActive
                  ? 'bg-blue-600 font-semibold'
                  : 'hover:bg-blue-600 hover:text-white'
              }`
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Add Task Button */}
      <NavLink
        to="/add"
        className="mt-6 bg-green-500 hover:bg-green-600 text-white font-bold flex items-center justify-center py-3 px-4 rounded-md transition"
      >
        <FaPlus className="mr-2" />
        Add Task
      </NavLink>
    </aside>
  );
};

export default Sidebar;
