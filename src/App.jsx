import { useState } from "react";
import Header from "./components/Header/Header";
import FoodList from "./components/FoodList/FoodList";
import Hero from "./components/Hero/Hero";
import FoodRecipe from "./components/FoodRecipe/FoodRecipe";
import "./app.css";

function App() {
  const [foodData, setFoodData] = useState([]);
  const [isTrue, setIsTrue] = useState(false);
  const [itemRecipe, setItemRecipe] = useState({});
  
  return (
    <>
      <Header setFoodData={setFoodData} setIsTrue={setIsTrue}/>
      <Hero />
      <div className="container" id="recipe">
        <FoodList foodData={foodData} isTrue={isTrue} setIsTrue={setIsTrue} setItemRecipe={setItemRecipe}/>
        {isTrue && <FoodRecipe itemRecipe={itemRecipe}/>}
      </div>
    </>
  );
}

export default App;
