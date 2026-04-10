import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: JSON.parse(localStorage.getItem('user')) || null },
  reducers: {
    setUser: (state, action) => { 
      state.user = action.payload; 
      localStorage.setItem('user', JSON.stringify(action.payload)); 
    },
    removeUser: (state) => { 
      state.user = null; 
      localStorage.removeItem('user'); 
    }
  }
});

export const { setUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
