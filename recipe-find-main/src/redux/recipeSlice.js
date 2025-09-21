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
      updateRecipe: (state, action) => { 
      const { id, updatedRecipe } = action.payload;
      const index = state.list.findIndex(r => r.id === id);
      if (index !== -1) {
        state.list[index] = updatedRecipe;
      }
    }
  },
});

export const { setRecipes, addRecipe, deleteRecipe, updateRecipe  } = recipeSlice.actions;
export default recipeSlice.reducer;