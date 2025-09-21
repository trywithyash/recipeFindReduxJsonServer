import React, { useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { addRecipe } from "../redux/recipeSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const steps = ["General Info", "Ingredients & Time", "Instructions"];
const RECIPES_API_URL = "http://localhost:5000/recipes";

function RecipeFormStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    recipeName: "",
    dishType: "",
    image: "",
    mainIngredient: "",
    secondaryIngredients: "",
    cookingTime: "",
    procedureStep1: "",
    procedureStep2: "",
    procedureStep3: "",
  });

  const dispatch = useDispatch();

  const handleNext = async () => {
    // Validation for each step to ensure no empty fields
    switch (activeStep) {
      case 0:
        if (
          !formData.recipeName.trim() ||
          !formData.dishType.trim() ||
          !formData.image
        ) {
          toast.warn("Please fill out all fields in this step.");
          return;
        }
        break;
      case 1:
        if (!formData.mainIngredient.trim() || !formData.cookingTime.trim()) {
          toast.warn("Please fill out all fields in this step.");
          return;
        }
        break;
      case 2:
        if (
          !formData.procedureStep1.trim() ||
          !formData.procedureStep2.trim() ||
          !formData.procedureStep3.trim()
        ) {
          toast.warn("Please fill out all fields in this step.");
          return;
        }
        break;
      default:
        break;
    }

    if (activeStep === steps.length - 1) {
      const newRecipe = {
        recipeName: formData.recipeName,
        dishType: formData.dishType,
        image: formData.image,
        mainIngredient: formData.mainIngredient,
        secondaryIngredients: formData.secondaryIngredients
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        cookingTime: formData.cookingTime,
        instructions: [
          formData.procedureStep1,
          formData.procedureStep2,
          formData.procedureStep3,
        ].filter(Boolean),
      };

      try {
        const response = await fetch(RECIPES_API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newRecipe),
        });

        if (!response.ok) {
          throw new Error("Failed to save recipe to the database.");
        }

        const savedRecipe = await response.json();
        dispatch(addRecipe(savedRecipe));
        toast.success("Recipe added successfully!");

        setFormData({
          recipeName: "",
          dishType: "",
          image: "",
          mainIngredient: "",
          secondaryIngredients: "",
          cookingTime: "",
          procedureStep1: "",
          procedureStep2: "",
          procedureStep3: "",
        });
        setActiveStep(0);
      } catch (error) {
        console.error("Error adding recipe:", error);
        toast.error("Failed to add recipe. Please try again.");
      }
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      if (files && files[0]) {
        reader.readAsDataURL(files[0]);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <TextField
              fullWidth
              label="Recipe Name"
              name="recipeName"
              value={formData.recipeName}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Dish Type</InputLabel>
              <Select
                name="dishType"
                value={formData.dishType}
                onChange={handleChange}
                label="Dish Type"
              >
                <MenuItem value="Punjabi">Punjabi</MenuItem>
                <MenuItem value="Maharashtrian">Maharashtrian</MenuItem>
                <MenuItem value="Bihari">Bihari</MenuItem>
                <MenuItem value="Hyderabadi">Hyderabadi</MenuItem>
              </Select>
            </FormControl>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              style={{ marginBottom: "10px" }}
            />
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                }}
              />
            )}
          </>
        );
      case 1:
        return (
          <>
            <TextField
              fullWidth
              label="Main Ingredient"
              name="mainIngredient"
              value={formData.mainIngredient}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Secondary Ingredients (comma-separated)"
              name="secondaryIngredients"
              value={formData.secondaryIngredients}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Cooking Time (e.g., 30 mins)"
              name="cookingTime"
              value={formData.cookingTime}
              onChange={handleChange}
            />
          </>
        );
      case 2:
        return (
          <>
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Procedure Step 1"
              name="procedureStep1"
              value={formData.procedureStep1}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Procedure Step 2"
              name="procedureStep2"
              value={formData.procedureStep2}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Procedure Step 3"
              name="procedureStep3"
              value={formData.procedureStep3}
              onChange={handleChange}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: "100%", my: 4 }}>
      <Box className="stepper-container">
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      <Box sx={{ mt: 3 }}>{renderStepContent()}</Box>
      <Box sx={{ mt: 2 }}>
        <Button disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
          Back
        </Button>
        <Button variant="contained" onClick={handleNext}>
          {activeStep === steps.length - 1 ? "Submit" : "Next"}
        </Button>
      </Box>
      <ToastContainer position="top-center" autoClose={3000} />
    </Box>
  );
}

export default RecipeFormStepper;
