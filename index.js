const search = document.querySelector("#search");
const btn = document.querySelector("#btn");
const container = document.querySelector("#menu");

const sideModal = document.querySelector("#sideModal");
const recipeDetails = document.querySelector("#recipeDetails");
const closeBtn = document.querySelector("#closeBtn");


// Get all recipes
function getData(foodName) {

    fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${foodName}`)
        .then(response => response.json())
        .then(data => {

            container.innerHTML = "";

            const recipes = data.data.recipes;

            recipes.forEach(item => {

                container.innerHTML += `
                
                    <div class="card">

                        <img
                            src="${item.image_url}"
                            alt="${item.title}"
                        >

                        <div class="card-content">

                            <h2>
                                ${item.title}
                            </h2>

                            <p>
                                ${item.publisher}
                            </p>

                            <button
                                class="mbtn"
                                data-id="${item.id}"
                            >
                                View Recipe
                            </button>

                        </div>

                    </div>
                `;
            });

        })
        .catch(error => {
            console.log(error);
        });

}


// Single recipe
container.addEventListener("click", (e) => {

    if (e.target.classList.contains("mbtn")) {

        const recipeId = e.target.dataset.id;

        fetch(`https://forkify-api.jonas.io/api/v2/recipes/${recipeId}`)
            .then(response => response.json())
            .then(data => {

                const recipe = data.data.recipe;

                let ingredientsHTML = "";

                recipe.ingredients.forEach(item => {

                    ingredientsHTML += `
                    
                    <li>
                        ${item.quantity || ""}
                        ${item.unit || ""}
                        ${item.description}
                    </li>
                    `;
                });

                recipeDetails.innerHTML = `
                
                    <img
                        src="${recipe.image_url}"
                        class="modal-image"
                    >

                    <h2>${recipe.title}</h2>

                    <div class="info">
                        <p><strong>Publisher:</strong> ${recipe.publisher}</p>
                        <p><strong>Cooking Time:</strong> ${recipe.cooking_time} mins</p>
                        <p><strong>Servings:</strong> ${recipe.servings}</p>
                    </div>

                    <h3>Ingredients</h3>

                    <ul class="ingredients">
                        ${ingredientsHTML}
                    </ul>

                    <a
                        href="${recipe.source_url}"
                        target="_blank"
                        class="recipe-link"
                    >
                        Full Recipe
                    </a>
                `;

                sideModal.classList.add("show");

            })
            .catch(error => {
                console.log(error);
            });

    }

});


// Close Modal
closeBtn.addEventListener("click", () => {
    sideModal.classList.remove("show");
});


// Search
btn.addEventListener("click", () => {

    const value = search.value.trim();

    if (value !== "") {
        getData(value);
    }

});