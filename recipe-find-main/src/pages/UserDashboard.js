import React, { useEffect } from 'react';
import RecipeTable from '../components/RecipeTable';
import { useSelector, useDispatch } from 'react-redux';
import { setRecipes } from '../redux/recipeSlice';

const RECIPES_API_URL = 'http://localhost:5000/recipes';

function UserDashboard() {
  const recipes = useSelector(state => state.recipes.list);
  const dispatch = useDispatch();

  // Fetch recipes on component mount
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
      <div className="row mt-4">
        <RecipeTable recipes={recipes} isAdmin={false} />
      </div>
    </div>
  );
}

export default UserDashboard;