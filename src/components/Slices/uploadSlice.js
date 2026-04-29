import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const uploadFile = createAsyncThunk('upload/file', async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post('http://localhost:5000/upload', formData);
  return response.data;
});

const uploadSlice = createSlice({
  name: 'upload',
  initialState: { loading: false, success: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadFile.pending, (state) => { state.loading = true; })
      .addCase(uploadFile.fulfilled, (state) => { 
        state.loading = false; 
        state.success = true; 
      });
  },
});

export default uploadSlice.reducer;