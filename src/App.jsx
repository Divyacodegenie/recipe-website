import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Recipes from "./pages/Recipes"
import AddRecipe from "./pages/AddRecipe"
import RecipeDetails from "./pages/RecipeDetails"

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2 className="logo">🍽 RecipeBook</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/add">Add Recipe</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/add" element={<AddRecipe />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App






