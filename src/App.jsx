import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [meals, setMeals] = useState([]);

  async function getMeal() {
    const url = "https://api.freeapi.app/api/v1/public/meals";
    // ?page=1&limit=10&query=rice

    const params = new URLSearchParams({
      page: 1,
      query: "rice",
    });

    const fullURL = `${url}?${params}`;

    const res = await fetch(fullURL);
    const data = await res.json();

    const mealData = data.data.data;

    console.log("data", mealData);

    setMeals(mealData);
  }

  useEffect(() => {
    getMeal();
  }, []);

  return (
    <>
      <h2>Listing meals</h2>
          <div className="container">
      {meals.map((meal) => (
        <div className="card" key={meal.idMeal}>
          <img src={meal.strMealThumb} />

          <div className="card-content">
            <h3>{meal.strMeal}</h3>

            <span className="category">{meal.strCategory}</span>

            <p className="instructions">
              {meal.strInstructions.slice(0, 120)}...
            </p>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}

export default App;
