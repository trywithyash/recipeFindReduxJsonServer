import { createSlice } from '@reduxjs/toolkit';

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    list: [], 
  },
  reducers: {
    setRecipes: (state, action) => {
      state.list = action.payload;
    },
    addRecipe: (state, action) => {
      state.list.push(action.payload);
    },
    deleteRecipe: (state, action) => {
      state.list = state.list.filter(r => r.id !== action.payload);
    },
  },
});

export const { setRecipes, addRecipe, deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;