import { Link } from "react-router-dom"

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <h3>{recipe.title}</h3>
      <p className="category">{recipe.category}</p>
      <p className="desc">{recipe.description}</p>

      <Link to={`/recipes/${recipe._id}`} className="view-btn">
        View Recipe →
      </Link>
    </div>
  )
}

export default RecipeCard


