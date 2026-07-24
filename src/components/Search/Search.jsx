import Styles from "./Search.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;
export default function Search({ setFoodData, setIsTrue }) {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("pizza");

  useEffect(() => {
    if (!searchTerm) return;
    async function getRecipes() {
      try {
        const response = await fetch(
          `${URL}?query=${searchTerm}&apiKey=${API_KEY}`,
        );
        const data = await response.json();

        setFoodData(data.results);
      } catch (error) {
        console.error(error);
      }
    }
    getRecipes();
  }, [searchTerm]);

  return (
    <div className={Styles.search}>
      <input
        onChange={(e) => setQuery(e.target.value.toLowerCase())}
        type="text"
        placeholder="Search for recipes..."
        value={query}
      />
      <button
        onClick={() => {
          setSearchTerm(query);
          setQuery("");
          document.getElementById("recipe").scrollIntoView({
            behavior: "smooth",
          });
          setIsTrue(false);
        }}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>
    </div>
  );
}
