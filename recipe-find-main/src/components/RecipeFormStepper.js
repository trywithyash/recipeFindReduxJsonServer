import React, { useState } from 'react';
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  Typography,
  Box
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { addRecipe } from '../redux/recipeSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const steps = ['Recipe Name', 'Ingredients', 'Instructions', 'Image Upload'];

function RecipeFormStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    id: Date.now(),
    name: '',
    ingredients: '',
    instructions: '',
    image: ''
  });

  const dispatch = useDispatch();

  const handleNext = () => {
    const { name, ingredients, instructions } = formData;

    // Basic validation
    if (
      (activeStep === 0 && !name.trim()) ||
      (activeStep === 1 && !ingredients.trim()) ||
      (activeStep === 2 && !instructions.trim())
    ) {
      toast.warn('Please fill out this step before proceeding.');
      return;
    }

    if (activeStep === steps.length - 1) {
      const newRecipe = {
        ...formData,
        ingredients: ingredients.split(',').map(i => i.trim())
      };
      dispatch(addRecipe(newRecipe));
      toast.success('Recipe added successfully!');
      setFormData({ id: Date.now(), name: '', ingredients: '', instructions: '', image: '' });
      setActiveStep(0);
    } else {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      if (files && files[0]) {
        reader.readAsDataURL(files[0]);
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <TextField
            fullWidth
            label="Recipe Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        );
      case 1:
        return (
          <TextField
            fullWidth
            label="Ingredients (comma-separated)"
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
          />
        );
      case 2:
        return (
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Instructions"
            name="instructions"
            value={formData.instructions}
            onChange={handleChange}
          />
        );
      case 3:
        return (
          <>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              style={{ marginBottom: '10px' }}
            />
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                }}
              />
            )}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: '100%', my: 4 }}>
      <Typography variant="h5" gutterBottom>
        ➕ Add New Recipe
      </Typography>
      <Box className="stepper-container">
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map(label => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      <Box sx={{ mt: 3 }}>{renderStepContent()}</Box>
      <Box sx={{ mt: 2 }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back
        </Button>
        <Button variant="contained" onClick={handleNext}>
          {activeStep === steps.length - 1 ? 'Submit' : 'Next'}
        </Button>
      </Box>
      <ToastContainer position="top-center" autoClose={3000} />
    </Box>
  );
}

export default RecipeFormStepper;