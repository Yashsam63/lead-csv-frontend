import { configureStore } from '@reduxjs/toolkit';
import uploadReducer from './components/Slices/uploadSlice';

export const store = configureStore({
  reducer: {
    upload: uploadReducer,
  },
});