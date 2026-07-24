import Styles from "./Hero.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookOpen } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  return (
    <div className={Styles.hero_container}>
      <div>
        <h2>
          Adventure <br />
          <span>of Delicacies</span>
        </h2>
        <p>
          Unlock a world of variety culinary recipes and unleash <br /> your
          inner chef the easy way with KitchenPal.
        </p>
      </div>
      <div className={Styles.display_recipe}>
        <p>Explore Recipes</p>
        <button>
          <FontAwesomeIcon icon={faBookOpen} />
        </button>
      </div>
    </div>
  );
}
