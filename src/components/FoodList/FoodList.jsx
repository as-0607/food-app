import Styles from "./FoodList.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookOpen } from "@fortawesome/free-solid-svg-icons";

export default function FoodList({
  foodData,
  isTrue,
  setIsTrue,
  setItemRecipe,
}) {
  return (
    <div
      className={Styles.food_container}
      style={{
        justifyContent: isTrue ? "space-between" : "flex-start",
        gap: isTrue ? "20px " : "20px 60px",
      }}
    >
      {foodData.map((item) => (
        <div key={item.id} className={Styles.display_food}>
          <h3>{item.title}</h3>
          <img src={item.image} alt="food image" width="270px" height="300px" />
          <div className={Styles.display_recipe}>
            <p>See Complete Recipe</p>
            <button
              onClick={() => {
                setIsTrue(true);
                setItemRecipe(item);
                document.getElementById("recipe").scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <FontAwesomeIcon icon={faBookOpen} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
