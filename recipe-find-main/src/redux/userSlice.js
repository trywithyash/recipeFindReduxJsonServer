import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    isLoggedIn: false,
    role: null, 
    username: null,
    favourites: [],
  },
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.role = action.payload.role;
      state.username = action.payload.username;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.role = null;
      state.favourites = [];
      state.username = null;
    },
    toggleFavourite: (state, action) => {
      const recipeId = action.payload;
      if (state.favourites.includes(recipeId)) {
        state.favourites = state.favourites.filter(id => id !== recipeId);
      } else {
        state.favourites.push(recipeId);
      }
    },
    setRole: (state, action) => {
      if (state.role === 'admin') {
        state.role = action.payload;
      }
    },
  },
});

export const { login, logout, setRole, toggleFavourite } = userSlice.actions;
export default userSlice.reducer;