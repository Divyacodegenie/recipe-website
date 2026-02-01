import { useEffect, useState } from "react"
import RecipeCard from "../components/RecipeCard"
import { getRecipes } from "../services/api"

function Recipes() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    fetchRecipes()
  }, [])

  const fetchRecipes = async () => {
    try {
      const res = await getRecipes()
      setRecipes(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="page">
  <h2 style={{ marginBottom: "20px" }}>All Recipes</h2>

  <div className="recipe-grid">
    {recipes.map((recipe) => (
      <RecipeCard key={recipe._id} recipe={recipe} />
    ))}
  </div>
</div>
   
  )
}

export default Recipes
