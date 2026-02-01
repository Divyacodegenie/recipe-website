const express = require("express")
const Recipe = require("../models/Recipe")

const router = express.Router()

// POST: Add a new recipe
router.post("/", async (req, res) => {
  try {
    const recipe = new Recipe(req.body)
    const savedRecipe = await recipe.save()
    res.status(201).json(savedRecipe)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET: Fetch all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find()
    res.json(recipes)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
