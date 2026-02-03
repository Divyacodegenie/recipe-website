import axios from "axios";

const API_BASE_URL = "https://recipe-website-ap7d.onrender.com/api/recipes";

// get all recipes
export const getRecipes = () => {
  return axios.get(API_BASE_URL);
};

// get recipe by id
export const getRecipeById = (id) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

// add recipe
export const addRecipe = (recipeData) => {
  return axios.post(API_BASE_URL, recipeData);
};
