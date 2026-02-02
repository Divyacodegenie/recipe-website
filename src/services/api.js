import axios from "axios"

const API = axios.create({
  baseURL: "https://recipe-website-ap7d.onrender.com/api"
})

export const getRecipes = () => API.get("/recipes")
export const getRecipeById = (id) => API.get(`/recipes/${id}`)
