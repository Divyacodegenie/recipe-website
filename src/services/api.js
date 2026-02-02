import axios from "axios"

const API = axios.create({
  baseURL: "https://recipe-website-ap7d.onrender.com/api"
})


export const getRecipes = () => API.get("/recipes")
export const addRecipe = (recipe) => API.post("/recipes", recipe)
