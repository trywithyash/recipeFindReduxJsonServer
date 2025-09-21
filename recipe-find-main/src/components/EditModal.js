import React, { useState, useEffect } from 'react';
import { Modal, Box, TextField, Button, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { updateRecipe } from '../redux/recipeSlice';
import { toast } from 'react-toastify';

const RECIPES_API_URL = 'http://localhost:5000/recipes';

function EditModal({ open, handleClose, recipe }) {
  const [formData, setFormData] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (recipe) {
      setFormData({
        ...recipe,
        instructions: Array.isArray(recipe.instructions) ? recipe.instructions.join('. ') : '',
        secondaryIngredients: Array.isArray(recipe.secondaryIngredients) ? recipe.secondaryIngredients.join(', ') : ''
      });
    }
  }, [recipe]);

  useEffect(() => {
    const { recipeName, dishType, mainIngredient, secondaryIngredients, cookingTime, instructions } = formData;
    const isValid = recipeName && dishType && mainIngredient && secondaryIngredients && cookingTime && instructions;
    setIsFormValid(!!isValid);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!isFormValid) {
      toast.warn('Please fill out all fields before saving.');
      return;
    }
    
    const finalRecipe = {
      ...formData,
      instructions: typeof formData.instructions === 'string'
        ? formData.instructions.split('. ').map(i => i.trim()).filter(Boolean)
        : formData.instructions,
      secondaryIngredients: typeof formData.secondaryIngredients === 'string'
        ? formData.secondaryIngredients.split(',').map(i => i.trim()).filter(Boolean)
        : formData.secondaryIngredients
    };

    try {
      const response = await fetch(`${RECIPES_API_URL}/${finalRecipe.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalRecipe),
      });

      if (!response.ok) {
        throw new Error('Failed to update recipe on the server.');
      }
      
      const savedRecipe = await response.json();
      dispatch(updateRecipe({ id: savedRecipe.id, updatedRecipe: savedRecipe }));
      toast.success('Recipe updated successfully!');
      handleClose();
    } catch (error) {
      console.error("Error saving changes:", error);
      toast.error('Failed to update recipe. Please try again.');
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={{
        backgroundColor: '#fff',
        borderRadius: 2,
        p: 4,
        mx: 'auto',
        mt: '10%',
        width: 400,
        boxShadow: 24,
        maxHeight: '80vh', // Allows modal to be smaller than viewport
        overflowY: 'auto', // Adds vertical scrollbar
      }}>
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>Edit Recipe</Typography>
        
        <TextField fullWidth label="Recipe Name" name="recipeName" value={formData.recipeName || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Dish Type" name="dishType" value={formData.dishType || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Main Ingredient" name="mainIngredient" value={formData.mainIngredient || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Secondary Ingredients" name="secondaryIngredients" value={formData.secondaryIngredients || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Cooking Time" name="cookingTime" value={formData.cookingTime || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth multiline rows={3} label="Instructions" name="instructions" value={formData.instructions || ''} onChange={handleChange} sx={{ mb: 2 }} />
        <Button variant="contained" onClick={handleSave} disabled={!isFormValid}>Save Changes</Button>
      </Box>
    </Modal>
  );
}

export default EditModal;