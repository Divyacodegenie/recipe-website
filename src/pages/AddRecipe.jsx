import { useState } from "react"
import { addRecipe } from "../services/api"



function AddRecipe() {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [ingredients, setIngredients] = useState("")
  const [steps, setSteps] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newRecipe = {
      title,
      category,
      description,
      ingredients: ingredients.split(","),
      steps: steps.split(",")
    }

    try {
      await addRecipe(newRecipe)
      alert("Recipe added successfully")

      setTitle("")
      setCategory("")
      setDescription("")
      setIngredients("")
      setSteps("")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Add New Recipe</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Recipe Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        /><br /><br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        /><br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        /><br /><br />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        /><br /><br />

        <textarea
          placeholder="Steps (comma separated)"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Add Recipe</button>
      </form>
    </div>
  )
}

export default AddRecipe
