import React, { useEffect } from 'react';
import RecipeFormStepper from '../components/RecipeFormStepper';
import RecipeTable from '../components/RecipeTable';
import { useSelector, useDispatch } from 'react-redux';
import { setRecipes } from '../redux/recipeSlice';

const RECIPES_API_URL = 'http://localhost:5000/recipes';

function AdminDashboard() {
  const recipes = useSelector(state => state.recipes.list);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchRecipes = async () => {
      const response = await fetch(RECIPES_API_URL);
      const data = await response.json();
      dispatch(setRecipes(data));
    };
    fetchRecipes();
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <RecipeFormStepper />
      <div className="row mt-4">
        <RecipeTable recipes={recipes} isAdmin={true} />
      </div>
    </div>
  );
}

export default AdminDashboard;