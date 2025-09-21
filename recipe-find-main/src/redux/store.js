import { configureStore } from '@reduxjs/toolkit';
import recipeReducer from './recipeSlice';
import userReducer from './userSlice';

export default configureStore({
  reducer: {
    recipes: recipeReducer,
    user: userReducer,
  },
});