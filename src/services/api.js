import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api"
})

export const getRecipes = () => API.get("/recipes")
export const addRecipe = (recipe) => API.post("/recipes", recipe)
