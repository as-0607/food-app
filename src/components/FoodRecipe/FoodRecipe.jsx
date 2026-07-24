import Styles from "./FoodRecipe.module.css";
import { useEffect, useState } from "react";

export default function FoodRecipe({ itemRecipe }) {
  const [recipeIngrediants, setRecipeIngrediants] = useState({});
  const [recipeSteps, setRecipeSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;
  useEffect(() => {
    if (!itemRecipe) return;
    async function getRecipesDetails() {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${itemRecipe.id}/information?includeNutrition=false&apiKey=${API_KEY}`,
        );
        const data = await response.json();
        setRecipeIngrediants(data);
        const response1 = await fetch(
          `https://api.spoonacular.com/recipes/${itemRecipe.id}/analyzedInstructions?apiKey=${API_KEY}`,
        );
        const data1 = await response1.json();
        setRecipeSteps(data1);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    getRecipesDetails();
  }, [itemRecipe]);
  return (
    <div className={Styles.recipe_container}>
      <h2>{recipeIngrediants.title}</h2>
      <img
        src={itemRecipe.image}
        alt="food image"
        width="400px"
        height="220px"
      />
      <div className={Styles.details}>
        <h3>⌚ {recipeIngrediants.readyInMinutes} Minutes</h3>
        <h3>👨‍👩‍👧‍👦 Serves {recipeIngrediants.servings} </h3>
        <h3>
          🥕 {recipeIngrediants.vegetarian ? "Vegetarian" : "Non-Vegetarian"}
        </h3>
      </div>
      <h2>Ingredients</h2>

      {loading ? (
        <p>Loading ingredients...</p>
      ) : (
        <ul className={Styles.list}>
          {recipeIngrediants.extendedIngredients?.map((ingredient) => (
            <li key={ingredient.id}>{ingredient.original}</li>
          ))}
        </ul>
      )}
      <h2>Steps</h2>
      {loading ? (
        <p>Loading steps...</p>
      ) : (
        <ul className={Styles.list}>
          {recipeSteps[0]?.steps?.map((item) => (
            <li key={item.number}>
              {item.number}. {item.step}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
