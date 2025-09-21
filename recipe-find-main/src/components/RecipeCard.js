import React, { useState } from 'react';
import EditModal from './EditModal';
import sampleImage from '../assets/sample.jpg';
import { useDispatch, useSelector } from 'react-redux';
import { deleteRecipe } from '../redux/recipeSlice';
import { toggleFavourite } from '../redux/userSlice';

function RecipeCard({ recipe, isAdmin }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const favourites = useSelector(state => state.user.favourites);
  const isFavourite = favourites.includes(recipe.id);

  const handleDelete = () => {
    dispatch(deleteRecipe(recipe.id));
  };

  const handleFavourite = () => {
    dispatch(toggleFavourite(recipe.id));
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm">
        <img
          src={recipe.image || sampleImage}
          className="card-img-top"
          alt={recipe.name}
        />
        <div className="card-body">
          <h5 className="card-title">{recipe.name}</h5>
          <p className="card-text">
            <strong>Ingredients:</strong> {recipe.ingredients.join(', ')}
          </p>
          <p className="card-text">
            <strong>Instructions:</strong> {recipe.instructions}
          </p>

          {isAdmin ? (
            <>
              <button
                className="btn btn-warning btn-sm mx-1"
                onClick={() => setOpen(true)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm mx-1"
                onClick={handleDelete}
              >
                Delete
              </button>
              <EditModal
                open={open}
                handleClose={() => setOpen(false)}
                recipe={recipe}
              />
            </>
          ) : (
            <button
              className={`btn btn-sm ${
                isFavourite ? 'btn-danger' : 'btn-outline-primary'
              }`}
              onClick={handleFavourite}
            >
              {isFavourite ? '💔 Unfavourite' : '❤️ Favourite'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;