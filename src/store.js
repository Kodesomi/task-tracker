import { configureStore, combineReducers } from '@reduxjs/toolkit';
import taskReducer from './features/taskSlice';
import { taskApi } from './features/api/taskApi';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
};

const rootReducer = combineReducers({
  tasks: taskReducer,
  [taskApi.reducerPath]: taskApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer, // ✅ Use persisted reducer here!
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(taskApi.middleware), // ✅ Add RTK Query middleware
});

export const persistor = persistStore(store);
