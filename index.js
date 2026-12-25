// MEAL DATA

import { meals, desserts as dessert } from "./meal.js";

// APP NAVIGATION AGENTS AND COMPONENTS

const mainPageSection = document.getElementById("main-page");
const weeklyListSection = document.getElementById("weekly-list");
const weeklyListTitle = document.getElementById("weekly-list-title");
const ingredientsSection = document.getElementById("ing-list-container");
const shoppingSection = document.getElementById("shop-list-container");
const settingsSection = document.getElementById("settings");
const dailyResultSection = document.getElementById("daily-result-section");
const resultSections = [dailyResultSection, weeklyListSection];
const navigationBar = document.getElementById("navbar");
const pageSections = [
  mainPageSection,
  ingredientsSection,
  shoppingSection,
  settingsSection,
];

function setActiveNavigation(section) {
  for (const link of navigationBar.querySelectorAll("a[href^='#']")) {
    if (link.getAttribute("href") === `#${section.id}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function showSection(sectionToShow) {
  setActiveNavigation(sectionToShow);
  document.body.classList.remove(
    "has-weekly-results",
    "has-daily-results",
    "has-dessert-results",
  );
  for (const section of pageSections) {
    section.classList.toggle("hidden", section !== sectionToShow);
  }
  resultSections.forEach((section) => section.classList.add("hidden"));
}

function showMainWithResults(resultSection, layoutClass) {
  setActiveNavigation(mainPageSection);
  for (const section of pageSections) {
    section.classList.toggle("hidden", section !== mainPageSection);
  }

  resultSections.forEach((section) => {
    section.classList.toggle("hidden", section !== resultSection);
  });

  document.body.classList.remove(
    "has-weekly-results",
    "has-daily-results",
    "has-dessert-results",
  );
  document.body.classList.add(layoutClass);
  window.scrollTo(0, 0);
}

navigationBar.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[href^='#']");
  if (!link) return;

  const targetSection = document.getElementById(
    link.getAttribute("href").slice(1),
  );
  if (pageSections.includes(targetSection)) {
    showSection(targetSection);
  }
});

window.addEventListener("hashchange", () => {
  const targetSection = window.location.hash
    ? document.getElementById(window.location.hash.slice(1))
    : mainPageSection;

  if (pageSections.includes(targetSection)) {
    showSection(targetSection);
  }
});

// CHOOSING ALGORITHM FUNCTIONS

const dayElements = document.querySelectorAll(".day");
const weeklyDayCards = document.querySelectorAll(".weekly-day");
const weeklyDessertSection = document.querySelector(".weekly-des");
const courseOptions = document.querySelectorAll(".course-radio");
const weeklyMealContainers = document.querySelectorAll(
  "#weekly-list .weekly-day .weekly-meals",
);

function generateRandom(options) {
  return Math.floor(Math.random() * options.length);
}

function twoCourse(mainOptions, helperOptions) {
  if (mainOptions.length === 0) return null;

  const selectedMain = mainOptions[generateRandom(mainOptions)];

  if (selectedMain.canSA) {
    return [selectedMain];
  }

  const eligibleHelpers = helperOptions.filter(
    (meal) => meal.id !== selectedMain.id,
  );

  if (eligibleHelpers.length === 0) return null;

  const selectedHelper = eligibleHelpers[generateRandom(eligibleHelpers)];

  return [selectedMain, selectedHelper];
}

function threeCourse(mainOptions, helperOptions, sideOptions) {
  if (mainOptions.length === 0) return null;

  const selectedMain = mainOptions[generateRandom(mainOptions)];

  if (selectedMain.canSA) {
    return [selectedMain];
  }

  if (!selectedMain.canHaveSide) return null;

  const eligibleHelpers = helperOptions.filter(
    (meal) => meal.id !== selectedMain.id,
  );

  if (eligibleHelpers.length === 0 || sideOptions.length === 0) return null;

  const selectedHelper = eligibleHelpers[generateRandom(eligibleHelpers)];
  const selectedSide = sideOptions[generateRandom(sideOptions)];

  return [selectedMain, selectedHelper, selectedSide];
}

function noSelection() {
  return [];
}

function setMealImage(mealElement, meal) {
  const image = mealElement.querySelector(".weekly-meal-image");
  if (!meal.image) return;

  image.src = meal.image;
  image.alt = meal.name;
  image.hidden = false;
}

// MANUEL CHOICE AGENTS

const manuelSelection = document.getElementById("manuel-selection-button");
const manuelSelectionOptions = document.getElementById(
  "manuel-selection-options",
);
const weeklyMealTemplate = document.getElementById("weekly-meal-template");
const manuelChoice = document.getElementById("manuel-choice");
const weeklyResetButton = document.getElementById("weekly-reset");

function managingAgent(mealList = meals, days = dayElements) {
  const weeklyPlan = {};
  const usageCounts = new Map();

  function getWeeklyLimit(meal) {
    if (meal.role.includes("main")) return 1;
    if (meal.role.includes("helper")) return 2;
    return Infinity;
  }

  function isAvailable(meal) {
    const usedCount = usageCounts.get(meal.id) ?? 0;
    return usedCount < getWeeklyLimit(meal);
  }

  for (const day of days) {
    const selectedOption = day.querySelector(".course-radio:checked");

    if (!selectedOption) return null;

    const choice = selectedOption.value;

    if (choice === "none") {
      weeklyPlan[day.id] = noSelection();
      continue;
    }

    const availableMeals = mealList.filter(isAvailable);
    const mainOptions = availableMeals.filter((meal) =>
      meal.role.includes("main"),
    );
    const helperOptions = availableMeals.filter((meal) =>
      meal.role.includes("helper"),
    );
    const sideOptions = availableMeals.filter((meal) =>
      meal.role.includes("side"),
    );

    let dayMenu;

    if (choice === "2") {
      const eligibleMains = mainOptions.filter(
        (meal) =>
          meal.canSA || helperOptions.some((helper) => helper.id !== meal.id),
      );
      dayMenu = twoCourse(eligibleMains, helperOptions);
    } else if (choice === "3") {
      const eligibleMains = mainOptions.filter(
        (meal) =>
          meal.canSA ||
          (meal.canHaveSide &&
            sideOptions.length > 0 &&
            helperOptions.some((helper) => helper.id !== meal.id)),
      );
      dayMenu = threeCourse(eligibleMains, helperOptions, sideOptions);
    } else {
      return null;
    }

    if (dayMenu === null) return null;

    weeklyPlan[day.id] = dayMenu;

    for (const meal of dayMenu) {
      const usedCount = usageCounts.get(meal.id) ?? 0;
      usageCounts.set(meal.id, usedCount + 1);
    }
  }

  return weeklyPlan;
}

function renderWeeklyPlan(weeklyPlan) {
  for (const container of weeklyMealContainers) {
    container.replaceChildren();
    const accordion = container
      .closest(".weekly-day")
      ?.querySelector("details");
    if (accordion) accordion.open = false;
  }

  for (const [dayId, dayMenu] of Object.entries(weeklyPlan)) {
    const container = document.getElementById(`${dayId}-meals`);
    if (!container) continue;

    if (dayMenu.length === 0) {
      const message = document.createElement("p");
      message.textContent = "Bugün için seçim yapmadınız";
      container.append(message);
      continue;
    }

    for (const meal of dayMenu) {
      const mealElement = weeklyMealTemplate.content.cloneNode(true);
      setMealImage(mealElement, meal);
      const mealArticle = mealElement.querySelector(".weekly-meal");
      const ingredientsDetails = mealElement.querySelector(
        ".weekly-meal-ingredients-details",
      );
      const ingredientsList = mealElement.querySelector(
        ".weekly-meal-ingredients",
      );
      const instructionsDetails = mealElement.querySelector(
        ".weekly-meal-instructions-details",
      );
      const instructionsText = mealElement.querySelector(
        ".weekly-meal-instructions",
      );

      mealArticle.querySelector(".weekly-meal-title").textContent = meal.name;

      const ingredients = Array.isArray(meal.ingredient) ? meal.ingredient : [];

      if (ingredients.length === 0) {
        ingredientsDetails.remove();
      } else {
        for (const ingredient of ingredients) {
          const listItem = document.createElement("li");
          listItem.textContent = `${ingredient.quantity} g ${ingredient.name}`;
          ingredientsList.append(listItem);
        }
      }

      if (meal.instructions) {
        instructionsText.textContent = meal.instructions;
      } else {
        instructionsDetails.remove();
      }

      container.append(mealElement);
    }
  }
}

manuelSelection.addEventListener("click", () => {
  const isHidden = manuelSelectionOptions.classList.toggle("hidden");

  if (!isHidden) {
    manuelSelectionOptions.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }
});

manuelChoice.addEventListener("click", () => {
  const weeklyPlan = managingAgent();

  if (weeklyPlan === null) {
    window.alert(
      "Seçimlere uygun haftalık plan oluşturulamadı. Her gün için seçim yaptığını ve yeterli yemek adayı olduğunu kontrol et.",
    );
    return;
  }

  renderWeeklyPlan(weeklyPlan);
  weeklyDayCards.forEach((dayCard) => dayCard.classList.remove("hidden"));
  weeklyDessertSection.classList.add("hidden");
  weeklyListTitle.classList.remove("hidden");
  weeklyDessertButton.classList.add("hidden");
  weeklyResetButton.classList.remove("hidden");
  showMainWithResults(weeklyListSection, "has-weekly-results");
  const selectedMeals = Object.values(weeklyPlan).flat();
  renderIngredients(sumIngredients(selectedMeals));
});

weeklyResetButton.addEventListener("click", () => {
  courseOptions.forEach((option) => {
    option.checked = false;
  });

  weeklyDayCards.forEach((dayCard) => dayCard.classList.add("hidden"));
  weeklyDessertSection.classList.add("hidden");
  weeklyListTitle.classList.add("hidden");
  weeklyDessertButton.classList.add("hidden");
  weeklyResetButton.classList.add("hidden");
  showSection(mainPageSection);
  mainPageSection.scrollIntoView({ behavior: "smooth" });
});

// DAILY CHOICE AGENTS

const selectionCards = document.querySelectorAll(".selection");

selectionCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    card.querySelector(".selection-button").click();
  });
});

const dailyResultContainer = document.getElementById("daily-result");
const dailyChoice = document.getElementById("daily-choice");
const resetDailyChoice = document.getElementById("reset-daily-choice");

function renderDaily() {
  const mainOptions = meals.filter((meal) => meal.role.includes("main"));
  const helperOptions = meals.filter((meal) => meal.role.includes("helper"));
  const sideOptions = meals.filter((meal) => meal.role.includes("side"));
  const selectedMeals = threeCourse(mainOptions, helperOptions, sideOptions);

  dailyResultContainer.replaceChildren();
  if (selectedMeals === null) return;

  for (const meal of selectedMeals) {
    const mealElement = weeklyMealTemplate.content.cloneNode(true);
    setMealImage(mealElement, meal);
    const mealArticle = mealElement.querySelector(".weekly-meal");
    const ingredientsDetails = mealElement.querySelector(
      ".weekly-meal-ingredients-details",
    );
    const ingredientsList = mealElement.querySelector(
      ".weekly-meal-ingredients",
    );
    const instructionsDetails = mealElement.querySelector(
      ".weekly-meal-instructions-details",
    );
    const instructionsText = mealElement.querySelector(
      ".weekly-meal-instructions",
    );

    mealArticle.querySelector(".weekly-meal-title").textContent = meal.name;

    const ingredients = Array.isArray(meal.ingredient) ? meal.ingredient : [];
    if (ingredients.length === 0) {
      ingredientsDetails.remove();
    } else {
      for (const ingredient of ingredients) {
        const listItem = document.createElement("li");
        listItem.textContent = `${ingredient.quantity} g ${ingredient.name}`;
        ingredientsList.append(listItem);
      }
    }

    if (meal.instructions) {
      instructionsText.textContent = meal.instructions;
    } else {
      instructionsDetails.remove();
    }

    dailyResultContainer.append(mealElement);
  }

  const ingredientTotals = sumIngredients(selectedMeals);
  renderIngredients(ingredientTotals);
}

dailyChoice.addEventListener("click", () => {
  renderDaily();
  manuelSelectionOptions.classList.add("hidden");
  showMainWithResults(dailyResultSection, "has-daily-results");
});

resetDailyChoice.addEventListener("click", () => {
  dailyResultContainer.replaceChildren();
  showSection(mainPageSection);
});

// DESSERT CHOICE AGENTS

const dessertButton = document.getElementById("dessert");
const weeklyDessertButton = document.getElementById("weekly-dessert");
const dessertContainer = document.getElementById("weekly-des");

function renderDessert() {
  if (dessert.length === 0) return;

  const selectedDes = dessert[generateRandom(dessert)];
  const dessertElement = weeklyMealTemplate.content.cloneNode(true);
  setMealImage(dessertElement, selectedDes);
  dessertElement.querySelector(".weekly-meal-title").textContent =
    selectedDes.name;

  const ingredientsList = dessertElement.querySelector(
    ".weekly-meal-ingredients",
  );
  if (selectedDes.ingredient.length === 0) {
    dessertElement.querySelector(".weekly-meal-ingredients-details").remove();
  } else {
    for (const ingredient of selectedDes.ingredient) {
      const item = document.createElement("li");
      item.textContent = `${ingredient.quantity} g ${ingredient.name}`;
      ingredientsList.append(item);
    }
  }

  const instructionsDetails = dessertElement.querySelector(
    ".weekly-meal-instructions-details",
  );
  if (selectedDes.instructions) {
    dessertElement.querySelector(".weekly-meal-instructions").textContent =
      selectedDes.instructions;
  } else {
    instructionsDetails.remove();
  }

  dessertContainer.replaceChildren(dessertElement);
  weeklyDessertSection.classList.remove("hidden");
  renderIngredients(sumIngredients([selectedDes]));
}

dessertButton.addEventListener("click", () => {
  weeklyDayCards.forEach((dayCard) => dayCard.classList.add("hidden"));
  renderDessert();
  weeklyListTitle.classList.remove("hidden");
  weeklyDessertButton.classList.add("hidden");
  weeklyResetButton.classList.remove("hidden");
  manuelSelectionOptions.classList.add("hidden");
  showMainWithResults(weeklyListSection, "has-dessert-results");
});

weeklyDessertButton.addEventListener("click", renderDessert);

// INGREDIENT LIST PAGE

const ingList = document.getElementById("ing-list");

function sumIngredients(selectedMeals) {
  const ingredientTotals = {};

  for (const meal of selectedMeals) {
    for (const ingredient of meal.ingredient) {
      ingredientTotals[ingredient.name] =
        (ingredientTotals[ingredient.name] ?? 0) + ingredient.quantity;
    }
  }

  return ingredientTotals;
}

function renderIngredients(ingredientTotals) {
  ingList.replaceChildren();

  for (const [name, quantity] of Object.entries(ingredientTotals)) {
    const listItem = document.createElement("li");
    const ingredientButton = document.createElement("button");
    ingredientButton.setAttribute("type", "button");
    ingredientButton.className = "ingredient-option";
    ingredientButton.dataset.name = name;
    ingredientButton.dataset.quantity = quantity;
    const isSelected = shoppingItems.some(([itemName]) => itemName === name);
    ingredientButton.classList.toggle("is-selected", isSelected);
    ingredientButton.setAttribute("aria-pressed", String(isSelected));
    ingredientButton.textContent = `${quantity} g ${name}`;
    listItem.append(ingredientButton);
    ingList.append(listItem);
  }
}

// SHOPPING LIST PAGE

const shopList = document.getElementById("shop-list");
const shoppingItems =
  JSON.parse(localStorage.getItem("shoppingItems")) ?? [];

function renderShoppingList() {
  shopList.replaceChildren();
  for (const [name, quantity] of shoppingItems) {
    const listItem = document.createElement("li");
    const ingredientButton = document.createElement("button");
    ingredientButton.setAttribute("type", "button");
    ingredientButton.className = "ingredient-option";
    ingredientButton.dataset.name = name;
    ingredientButton.dataset.quantity = quantity;
    ingredientButton.textContent = `${quantity} g ${name}`;
    listItem.append(ingredientButton);
    shopList.append(listItem);
  }
}

renderShoppingList();

ingList.addEventListener("click", (event) => {
  const button = event.target.closest(".ingredient-option");
  if (!button) return;

  const name = button.dataset.name;
  const quantity = button.dataset.quantity;
  const existingIndex = shoppingItems.findIndex(
    ([itemName]) => itemName === name,
  );

  if (existingIndex === -1) {
    shoppingItems.push([name, quantity]);
  } else {
    shoppingItems.splice(existingIndex, 1);
  }

  localStorage.setItem("shoppingItems", JSON.stringify(shoppingItems));
  const isSelected = existingIndex === -1;
  button.classList.toggle("is-selected", isSelected);
  button.setAttribute("aria-pressed", String(isSelected));
  renderShoppingList();
});

// SETTINGS PAGE

// MEAL SUGGESTION

const addIngredient = document.getElementById("add-ingredient");
const mealSuggestionForm = document.getElementById("recipe-suggestion-form");
const ingredientRows = document.getElementById("ingredient-rows");
const firstIngredientRow = ingredientRows.querySelector(".ingredient-row");
const recipeJson = document.getElementById("recipe-json");

addIngredient.addEventListener("click", () => {
  const extraRow = firstIngredientRow.cloneNode(true);
  for (const input of extraRow.querySelectorAll("input")) {
    input.value = "";
  }
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Malzemeyi Kaldır";

  removeButton.addEventListener("click", () => {
    extraRow.remove();
  });

  extraRow.append(removeButton);
  ingredientRows.append(extraRow);
});

mealSuggestionForm.addEventListener("submit", () => {
  const ingredients = [];

  for (const row of ingredientRows.querySelectorAll(".ingredient-row")) {
    const ingredientName = row.querySelector(".ingredient-name").value.trim();
    const quantity = Number(row.querySelector(".ingredient-quantity").value);

    ingredients.push({
      name:
        ingredientName[0].toLocaleUpperCase("tr-TR") + ingredientName.slice(1),
      quantity,
    });
  }

  const recipe = {
    name: document.getElementById("name-recipe").value.trim(),
    ingredient: ingredients,
    instructions: document.getElementById("instruction-recipe").value.trim(),
    role: [
      mealSuggestionForm.querySelector('input[name="recipe-role"]:checked')
        .value,
    ],
    category: [
      mealSuggestionForm.querySelector('input[name="recipe-category"]:checked')
        .value,
    ],
    canHaveSide:
      mealSuggestionForm.querySelector(
        'input[name="recipe-can-have-side"]:checked',
      ).value === "true",
    canSA:
      mealSuggestionForm.querySelector(
        'input[name="recipe-can-stand-alone"]:checked',
      ).value === "true",
    image: "",
  };

  recipeJson.value = JSON.stringify(recipe);

  for (const radio of mealSuggestionForm.querySelectorAll(
    'input[type="radio"]',
  )) {
    radio.disabled = true;
  }
});
