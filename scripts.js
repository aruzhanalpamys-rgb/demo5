const inputSearch = document.querySelector(".searchInput");
const searchButton = document.querySelector(".searchButton");
const one = document.querySelector(".one");
const rec = document.querySelector(".rec");

async function getMeal() {
  const mealName = inputSearch.value.trim();

  if (!mealName) return;

  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s=" + mealName,
  );

  const data = await res.json();

  one.innerHTML = "";

  const meal = data.meals[0];

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
      <img src="${meal.strMealThumb}" />
      <h1>${meal.strMeal}</h1>
      <p>${meal.strArea}</p>
  `;c
  one.appendChild(card);

  const ingredients = document.querySelector(".ingredients");
  const ing = document.createElement("div");
  ing.classList.add("ingredients");

  ing.innerHTML = `
        <p>${meal.strMeasure1}</p>
        <p>${meal.strMeasure2}</p>
        <p>${meal.strMeasure3}</p>
        <p>${meal.strMeasure4}</p>
        <p>${meal.strMeasure5}</p>
        <p>${meal.strMeasure6}</p>
        <p>${meal.strMeasure7}</p>
        <p>${meal.strMeasure8}</p>
        <p>${meal.strMeasure9}</p>
        <p>${meal.strMeasure10}</p>
        <p>${meal.strMeasure11}</p>
        <p>${meal.strMeasure12}</p>
        <p>${meal.strMeasure13}</p>
        <p>${meal.strMeasure14}</p>
        <p>${meal.strMeasure15}</p>
    
  `;
  ingredients.appendChild(ing);

  const viewRecipe = document.querySelector(".viewRecipe");
  viewRecipe.addEventListener("click", function () {
    one.style.display = "none";
    const row = document.querySelector(".ingredients");
    row.style.display = "none";
    const recipe = document.createElement("div");
    recipe.classList.add("recipe");

    recipe.innerHTML = `
     
      <p>${meal.strInstructions}</p>
  `;
    rec.appendChild(recipe);
    const x = document.querySelector(".x");
    x.addEventListener("click", function () {
      recipe.style.display = "none";
      one.style.display = "block";
      one.style.marginLeft = "120px";
      ingredients.style.display = "block";
    });
  });
}

searchButton.addEventListener("click", getMeal);
