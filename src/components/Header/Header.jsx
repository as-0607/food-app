import Styles from "./Header.module.css";
import Search from "../Search/Search";

export default function Header({ setFoodData, setIsTrue }) {
  return (
    <header>
      <h1>
        Kitchen<span>Pal</span>
      </h1>
      <div className={Styles.navBar}>
        <nav>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Recipes</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
      <Search setFoodData={setFoodData} setIsTrue={setIsTrue}/>
    </header>
  );
}
