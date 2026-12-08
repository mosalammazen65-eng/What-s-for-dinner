var recipes = [
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "./images/Lasagna Bolognese.png",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 478,
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Preheat the oven to 180°C (350°F).",
      "Brown the beef with the onion and carrots, then add the tomatoes and simmer for 30 minutes.",
      "Spread a thin layer of meat sauce in a baking dish and cover it with lasagna sheets.",
      "Add meat sauce, béchamel, and mozzarella. Repeat the layers until everything is used.",
      "Top with parmesan and bake for 45 minutes until golden and bubbling.",
      "Let it rest for 15 minutes, then garnish with fresh basil.",
    ],
    nutrition: { calories: 610, protein: 34, carbs: 52, fat: 29, fiber: 4, sodium: 840 },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "./images/Mediterranean Quinoa Bowl.png",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse the quinoa well under cold water.",
      "Cook the quinoa in 2 cups of water for about 15 minutes, then let it cool.",
      "Chop the tomatoes, cucumber, and red onion.",
      "Combine the quinoa and vegetables in a large bowl.",
      "Top with olives, feta, and parsley, then drizzle with tahini dressing.",
    ],
    nutrition: { calories: 410, protein: 14, carbs: 52, fat: 17, fiber: 8, sodium: 520 },
    tips: [
      "Rinse quinoa to remove its natural bitterness",
      "Toast the quinoa in a dry pan before boiling for a nuttier flavor",
      "Add a squeeze of lemon to the tahini dressing",
      "Keeps well in the fridge for up to 3 days",
    ],
  },
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "./images/Caesar Salad.png",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.4,
    reviews: 198,
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    ingredients: [
      "1 head romaine lettuce",
      "1/2 cup Caesar dressing",
      "1 cup croutons",
      "1/2 cup parmesan cheese",
      "Anchovies (optional)",
      "1 lemon wedge",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
    ],
    nutrition: { calories: 280, protein: 9, carbs: 14, fat: 22, fiber: 3, sodium: 560 },
    tips: [
      "Make sure the lettuce is completely dry so the dressing sticks",
      "Use freshly grated parmesan, not pre-packaged",
      "Toast your own croutons for extra crunch",
      "Add grilled chicken to make it a full meal",
    ],
  },
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./images/Chicken Stir-Fry.png",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "400g chicken breast, sliced",
      "2 tbsp soy sauce",
      "1 tbsp oyster sauce",
      "1 tsp sesame oil",
      "2 cloves garlic, minced",
      "1 tbsp fresh ginger, grated",
      "2 carrots, sliced",
      "1 cup broccoli florets",
      "1 bell pepper, sliced",
      "2 tbsp vegetable oil",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
    ],
    nutrition: { calories: 380, protein: 34, carbs: 22, fat: 16, fiber: 5, sodium: 890 },
    tips: [
      "Keep the heat high for that classic wok flavor",
      "Cut all vegetables to a similar size so they cook evenly",
      "Don't overcrowd the pan - cook in batches if needed",
      "Serve right away over steamed rice",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "./images/Creamy Spaghetti Carbonara.png",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "150g pancetta, diced",
      "3 large eggs",
      "100g pecorino or parmesan, grated",
      "Freshly ground black pepper",
      "Salt for the pasta water",
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente. Save a cup of pasta water.",
      "Fry the pancetta until crispy, then turn off the heat.",
      "Whisk the eggs with the grated cheese and plenty of black pepper.",
      "Toss the hot pasta with the pancetta, then quickly stir in the egg mixture.",
      "Add a splash of pasta water to make it creamy. Serve immediately.",
    ],
    nutrition: { calories: 520, protein: 28, carbs: 62, fat: 18, fiber: 3, sodium: 680 },
    tips: [
      "Take the pan off the heat before adding eggs to avoid scrambling",
      "Pasta water is the secret to a silky sauce",
      "Use guanciale if you can find it for a more authentic taste",
      "Never add cream - the eggs and cheese make it creamy",
    ],
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "./images/margherita-pizza.png",
    difficulty: "Beginner",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "1 cup mozzarella cheese",
      "Fresh basil leaves",
      "1 tbsp olive oil",
      "1/2 tsp salt",
      "1/2 tsp black pepper",
      "1/4 cup Parmesan cheese",
    ],
    instructions: [
      "Preheat oven to 475°F (245°C).",
      "Roll out the pizza dough on a floured surface.",
      "Spread tomato sauce evenly over the dough.",
      "Add mozzarella cheese and Parmesan cheese.",
      "Drizzle with olive oil.",
      "Bake for 12-15 minutes until crust is golden.",
      "Top with fresh basil leaves.",
      "Slice and serve hot.",
    ],
    nutrition: { calories: 580, protein: 24, carbs: 68, fat: 22, fiber: 4, sodium: 920 },
    tips: [
      "Use fresh mozzarella for better flavor.",
      "Preheat the oven well before baking.",
      "Don't add too much sauce.",
      "Add basil after baking.",
      "Use a pizza stone if available.",
    ],
  },
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "./images/Shrimp Scampi.png",
    difficulty: "Easy",
    cuisine: "Seafood",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "300g large shrimp, peeled",
      "3 tbsp butter",
      "4 cloves garlic, minced",
      "1/2 cup dry white wine",
      "1 lemon, juiced",
      "200g linguine",
      "Fresh parsley, chopped",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook the linguine in salted water until al dente, then drain.",
      "Melt the butter in a large pan and sauté the garlic for 30 seconds.",
      "Add the shrimp and cook 2 minutes per side until pink.",
      "Pour in the white wine and lemon juice and simmer for 2 minutes.",
      "Toss in the pasta, parsley, and red pepper flakes. Serve hot.",
    ],
    nutrition: { calories: 450, protein: 30, carbs: 48, fat: 14, fiber: 2, sodium: 780 },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "./images/French Onion Soup.png",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 large onions, thinly sliced",
      "3 tbsp butter",
      "1 liter beef broth",
      "1/2 cup dry white wine",
      "2 sprigs fresh thyme",
      "4 slices baguette",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt the butter in a large pot and add the sliced onions.",
      "Cook on low heat for 40 minutes, stirring often, until deep golden brown.",
      "Add the wine and let it reduce, then pour in the broth and thyme.",
      "Simmer for 20 minutes, then season with salt and pepper.",
      "Ladle into oven-safe bowls, top with baguette and Gruyère, and broil until melted.",
    ],
    nutrition: { calories: 390, protein: 18, carbs: 34, fat: 20, fiber: 3, sodium: 1100 },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "./images/BBQ Pulled Pork.png",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    ingredients: [
      "1.5kg pork shoulder",
      "1 cup BBQ sauce",
      "2 tbsp brown sugar",
      "1 tbsp smoked paprika",
      "1 tsp garlic powder",
      "1 onion, sliced",
      "1/2 cup apple cider vinegar",
      "Burger buns",
    ],
    instructions: [
      "Mix the brown sugar, paprika, and garlic powder, then rub it all over the pork.",
      "Place the sliced onion in a slow cooker and set the pork on top.",
      "Pour in the vinegar and cook on low for 8 hours (or in the oven at 150°C for 4 hours).",
      "Shred the meat with two forks and mix it with the BBQ sauce.",
      "Serve on buns.",
    ],
    nutrition: { calories: 540, protein: 38, carbs: 32, fat: 28, fiber: 1, sodium: 960 },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "./images/Vegetable Curry.png",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 289,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Let it rest for 15 minutes, then garnish with fresh basil.",
    ],
    nutrition: { calories: 380, protein: 14, carbs: 48, fat: 16, fiber: 12, sodium: 480 },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
];
console.log(recipes.length);
console.log(recipes);

var LONG_TIME_LIMIT = 100;

var nutritionConfig = [
  { key: "calories", label: "Calories", icon: "fa-fire", bg: "bg-warning", unit: "kcal" },
  { key: "protein", label: "Protein", icon: "fa-dumbbell", bg: "bg-primary", unit: "g" },
  { key: "carbs", label: "Carbohydrates", icon: "fa-wheat-awn", bg: "bg-info", unit: "g" },
  { key: "fat", label: "Fat", icon: "fa-droplet", bg: "bg-danger", unit: "g" },
  { key: "fiber", label: "Fiber", icon: "fa-leaf", bg: "bg-success", unit: "g" },
  { key: "sodium", label: "Sodium", icon: "fa-cube", bg: "bg-secondary", unit: "mg" },
];

var imgSection = document.getElementById("imgSection");
var infoSection = document.getElementById("infoSection");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var nutritionGrid = document.getElementById("nutritionGrid");
var tipsList = document.getElementById("tipsList");
var tryAnotherBtn = document.querySelector(".btn-gradient");

var currentIndex = -1;

function renderImageSection(recipe) {
  imgSection.innerHTML =
    '<img src="' +
    recipe.image +
    '" alt="' +
    recipe.name +
    '" class="recipe-image" />' +
    '<div class="recipe-rating">' +
    '<i class="fa-solid fa-star text-warning"></i>' +
    "<span>" +
    recipe.rating +
    ' <small class="text-muted">(' +
    recipe.reviews +
    " reviews)</small></span>" +
    "</div>" +
    '<div class="stats-overlay">' +
    '<div class="stat-item">' +
    '<i class="fa-solid fa-clock"></i>' +
    '<span class="stat-label">Prep Time</span>' +
    '<span class="stat-value">' +
    recipe.prepTime +
    " min</span>" +
    "</div>" +
    '<div class="stat-item">' +
    '<i class="fa-solid fa-fire"></i>' +
    '<span class="stat-label">Cook Time</span>' +
    '<span class="stat-value">' +
    recipe.cookTime +
    " min</span>" +
    "</div>" +
    '<div class="stat-item">' +
    '<i class="fa-solid fa-users"></i>' +
    '<span class="stat-label">Servings</span>' +
    '<span class="stat-value">' +
    recipe.servings +
    " people</span>" +
    "</div>" +
    "</div>";
}

function renderInfoSection(recipe) {
  // The alert is added only when the recipe takes too long.
  // (In the demo video the alert follows prep + cook time.
  //  If your teacher wants prepTime only, use: recipe.prepTime > LONG_TIME_LIMIT)
  var totalTime = recipe.prepTime + recipe.cookTime;
  var alertHTML = "";

  if (totalTime > LONG_TIME_LIMIT) {
    alertHTML =
      '<div class="custom-alert d-flex align-items-center">' +
      '<i class="fa-solid fa-triangle-exclamation fs-4"></i>' +
      "<div>" +
      '<span class="alert-title">Extended Preparation Time</span>' +
      '<span class="alert-text">This recipe requires more than ' +
      LONG_TIME_LIMIT +
      " minutes to prepare. Plan accordingly!</span>" +
      "</div>" +
      "</div>";
  }

  infoSection.innerHTML =
    '<div class="d-flex justify-content-between align-items-start mb-3">' +
    '<div class="recipe-badges d-flex gap-2">' +
    '<span class="badge-custom badge-difficulty">' +
    recipe.difficulty +
    "</span>" +
    '<span class="badge-custom badge-cuisine">' +
    recipe.cuisine +
    "</span>" +
    "</div>" +
    '<div class="action-buttons d-flex gap-2">' +
    '<button class="btn rounded-2 shadow-sm" type="button">' +
    '<i class="fa-regular fa-bookmark"></i>' +
    "</button>" +
    '<button class="btn rounded-2 shadow-sm" type="button">' +
    '<i class="fa-solid fa-share-nodes"></i>' +
    "</button>" +
    "</div>" +
    "</div>" +
    '<h2 class="display-6 fw-bold mb-2">' +
    recipe.name +
    "</h2>" +
    '<p class="text-muted mb-4">' +
    recipe.description +
    "</p>" +
    alertHTML;
}

function renderIngredients(recipe) {
  var html = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    html +=
      '<li class="ingredient-item">' +
      '<div class="number-circle">' +
      (i + 1) +
      "</div>" +
      recipe.ingredients[i] +
      "</li>";
  }
  ingredientsList.innerHTML = html;
}

function renderInstructions(recipe) {
  var html = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    html +=
      '<li class="instruction-item">' +
      '<div class="number-circle">' +
      (i + 1) +
      "</div>" +
      recipe.instructions[i] +
      "</li>";
  }
  instructionsList.innerHTML = html;
}

function renderNutrition(recipe) {
  var html = "";
  for (var i = 0; i < nutritionConfig.length; i++) {
    var n = nutritionConfig[i];
    html +=
      '<div class="nutrition-card">' +
      '<div class="nutrition-info">' +
      '<div class="nutrition-icon ' +
      n.bg +
      '">' +
      '<i class="fa-solid ' +
      n.icon +
      '"></i>' +
      "</div>" +
      '<span class="text-muted">' +
      n.label +
      "</span>" +
      "</div>" +
      '<span class="fw-bold">' +
      recipe.nutrition[n.key] +
      " " +
      n.unit +
      "</span>" +
      "</div>";
  }
  nutritionGrid.innerHTML = html;
}

function renderTips(recipe) {
  var html = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    html +=
      '<div class="tip-item">' +
      '<i class="fa-solid fa-circle-check tip-icon"></i>' +
      "<span>" +
      recipe.tips[i] +
      "</span>" +
      "</div>";
  }
  tipsList.innerHTML = html;
}

function displayRecipe(recipe) {
  renderImageSection(recipe);
  renderInfoSection(recipe);
  renderIngredients(recipe);
  renderInstructions(recipe);
  renderNutrition(recipe);
  renderTips(recipe);
}

function generateRecipe() {
  var newIndex;
  do {
    newIndex = Math.floor(Math.random() * recipes.length);
  } while (newIndex === currentIndex && recipes.length > 1);

  currentIndex = newIndex;
  displayRecipe(recipes[currentIndex]);
}

tryAnotherBtn.addEventListener("click", generateRecipe);

generateRecipe();
