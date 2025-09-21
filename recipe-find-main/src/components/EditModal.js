import React, { useState, useEffect } from 'react';
import { Modal, Box, TextField, Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { deleteRecipe, addRecipe } from '../redux/recipeSlice';

function EditModal({ open, handleClose, recipe }) {
  const [formData, setFormData] = useState(recipe);
  const dispatch = useDispatch();

  useEffect(() => {
    if (recipe) {
      setFormData({
        ...recipe,
        // ensure ingredients is a string for the text field
        ingredients: Array.isArray(recipe.ingredients)
          ? recipe.ingredients.join(', ')
          : recipe.ingredients || ''
      });
    }
  }, [recipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const ingredients =
      typeof formData.ingredients === 'string'
        ? formData.ingredients.split(',').map(i => i.trim()).filter(Boolean)
        : formData.ingredients;

    dispatch(deleteRecipe(recipe.id));
    dispatch(addRecipe({
      ...formData,
      ingredients
    }));

    handleClose();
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
        boxShadow: 24
      }}>
        <TextField
          fullWidth
          label="Recipe Name"
          name="name"
          value={formData.name || ''}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Ingredients (comma-separated)"
          name="ingredients"
          value={formData.ingredients || ''}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          multiline
          rows={3}
          label="Instructions"
          name="instructions"
          value={formData.instructions || ''}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />
        <Button variant="contained" onClick={handleSave}>Save Changes</Button>
      </Box>
    </Modal>
  );
}

export default EditModal;
