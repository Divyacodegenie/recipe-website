import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

function RecipeDetails() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecipe()
  }, [id])

  const fetchRecipe = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recipes")
      const foundRecipe = res.data.find(r => r._id === id)
      setRecipe(foundRecipe)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <h2>Loading...</h2>
  if (!recipe) return <h2>Recipe not found</h2>

  return (
    <div style={{ padding: "20px" }}>
      <h2>{recipe.title}</h2>
      <p><b>Category:</b> {recipe.category}</p>
      <p>{recipe.description}</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Steps</h3>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  )
}
getRecipeById(id)

export default RecipeDetails
