import React from 'react';
import RecipeCard from '../components/RecipeCard';
import { useSelector } from 'react-redux';

function UserDashboard() {
  const recipes = useSelector(state => state.recipes.list);

  return (
    <div className="container">
      <div className="row mt-4">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} isAdmin={false} />
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;