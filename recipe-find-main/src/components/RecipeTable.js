import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteRecipe } from '../redux/recipeSlice';
import { toggleFavourite } from '../redux/userSlice';
import EditModal from './EditModal';
import ImageModal from './ImageModal'; 
import { toast } from 'react-toastify';

const RECIPES_API_URL = 'http://localhost:5000/recipes';

function RecipeTable({ recipes, isAdmin }) {
  const dispatch = useDispatch();
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openImageModal, setOpenImageModal] = useState(false); 
  const [currentRecipe, setCurrentRecipe] = useState(null);

  const favourites = useSelector(state => state.user.favourites);

  const handleEdit = (recipe) => {
    setCurrentRecipe(recipe);
    setOpenEditModal(true);
  };

  const handleShowImage = (recipe) => {
    setCurrentRecipe(recipe);
    setOpenImageModal(true);
  };

  const handleDelete = async (recipeId) => {
    try {
      const response = await fetch(`${RECIPES_API_URL}/${recipeId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete recipe from the database.');
      }
      dispatch(deleteRecipe(recipeId));
      toast.success('Recipe deleted successfully!');
    } catch (error) {
      console.error("Error deleting recipe:", error);
      toast.error('Failed to delete recipe. Please try again.');
    }
  };

  const handleFavourite = (recipeId) => {
    dispatch(toggleFavourite(recipeId));
  };

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Dish Type</th>
            <th>Ingredients</th>
            <th>Cooking Time</th>
            <th>Instructions</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map(recipe => (
            <tr key={recipe.id} className="table-row-hover">
              <td>
                <button className="btn btn-primary" onClick={() => handleShowImage(recipe)}>
                  👁️
                </button>
              </td>
              <td>{recipe.recipeName}</td>
              <td>{recipe.dishType}</td>
              <td>{Array.isArray(recipe.secondaryIngredients) ? recipe.secondaryIngredients.join(', ') : 'N/A'}</td>
              <td>{recipe.cookingTime}</td>
              <td>{Array.isArray(recipe.instructions) ? recipe.instructions.join('. ') : 'N/A'}</td>
              <td>
                {isAdmin ? (
                  <>
                    <button className="btn btn-warning btn-sm me-2 shadow-sm" onClick={() => handleEdit(recipe)}>
                      <i className="bi bi-pencil-square"></i> Edit
                    </button>
                    <button className="btn btn-danger btn-sm shadow-sm" onClick={() => handleDelete(recipe.id)}>
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </>
                ) : (
                  <button
                    className={`btn btn-sm shadow-sm ${favourites.includes(recipe.id) ? 'btn-danger' : 'btn-outline-primary'}`}
                    onClick={() => handleFavourite(recipe.id)}
                  >
                    {favourites.includes(recipe.id) ? '💔 Unfavourite' : '❤️ Favourite'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {openEditModal && <EditModal open={openEditModal} handleClose={() => setOpenEditModal(false)} recipe={currentRecipe} />}
      {openImageModal && <ImageModal open={openImageModal} handleClose={() => setOpenImageModal(false)} image={currentRecipe.image} />}
    </div>
  );
}

export default RecipeTable;