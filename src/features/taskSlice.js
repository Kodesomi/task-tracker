import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  filters: {
    status: 'all',
    priority: 'all',
    sortBy: 'createdAt',
  },
};


const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.tasks.push(action.payload);
      },
      prepare(title, description, status, priority) {
        return {
          payload: {
            id: nanoid(),
            title,
            description,
            status,
            priority,
            completed: false,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    toggleTaskStatus(state, action) {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },

    deleteTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },

    editTask(state, action) {
      const { id, newTitle, newDescription } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.title = newTitle;
        if (newDescription !== undefined) {
          task.description = newDescription;
        }
      }
    },

    // ✅ Separate filter actions
    setStatusFilter(state, action) {
      state.filters.status = action.payload;
    },
    setPriorityFilter(state, action) {
      state.filters.priority = action.payload;
    },
    setSortBy(state, action) {
      state.filters.sortBy = action.payload;
    },

    // (optional: keep if you want bulk update)
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
});

export const {
  addTask,
  toggleTaskStatus,
  deleteTask,
  editTask,
  setStatusFilter,
  setPriorityFilter,
  setSortBy,
  setFilters, // optional
} = taskSlice.actions;

export default taskSlice.reducer;
