import { meals, desserts as dessert } from "./meal.js";

const mainPageSection = document.getElementById("main-page");
const weeklyListSection = document.getElementById("weekly-list");
const ingredientsSection = document.getElementById("ing-list");
const shoppingSection = document.getElementById("shop-list");
const settingsSection = document.getElementById("settings");

const dayElements = document.querySelectorAll(".day");
const weeklyDayCards = document.querySelectorAll(".weekly-day");
const weeklyDessertSection = document.querySelector(".weekly-des");
const courseOptions = document.querySelectorAll(".course-radio");
const weeklyMealContainers = document.querySelectorAll(
  "#weekly-list .weekly-day .weekly-meals"
);

const manuelSelection = document.getElementById("manuel-selection-button");
const manuelSelectionOptions = document.getElementById("manuel-selection-options");
const weeklyMealTemplate = document.getElementById("weekly-meal-template");
const ingredientCheckboxes = document.querySelectorAll(".ingredient-checkbox");

const generateButton = document.getElementById("generate");
const resetButton = document.getElementById("reset");
const weeklyResetButton = document.getElementById("weekly-reset");
const dessertButton = document.getElementById("dessert");
const weeklyDessertButton = document.getElementById("weekly-dessert");
const shoppingItemsList = document.querySelector("#shop-list .shopping-box ul");
const dessertContainer = document.getElementById("weekly-des");
const navigationBar = document.getElementById("navbar");
const pageSections = [
  mainPageSection,
  weeklyListSection,
  ingredientsSection,
  shoppingSection,
  settingsSection
];

function showSection(sectionToShow) {
  for (const section of pageSections) {
    section.classList.toggle("hidden", section !== sectionToShow);
  }
}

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
    meal => meal.id !== selectedMain.id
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
    meal => meal.id !== selectedMain.id
  );

  if (eligibleHelpers.length === 0 || sideOptions.length === 0) return null;

  const selectedHelper = eligibleHelpers[generateRandom(eligibleHelpers)];
  const selectedSide = sideOptions[generateRandom(sideOptions)];

  return [selectedMain, selectedHelper, selectedSide];
}

function noSelection() {
  return [];
}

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
    const mainOptions = availableMeals.filter(meal =>
      meal.role.includes("main")
    );
    const helperOptions = availableMeals.filter(meal =>
      meal.role.includes("helper")
    );
    const sideOptions = availableMeals.filter(meal =>
      meal.role.includes("side")
    );

    let dayMenu;

    if (choice === "2") {
      const eligibleMains = mainOptions.filter(
        meal =>
          meal.canSA || helperOptions.some(helper => helper.id !== meal.id)
      );
      dayMenu = twoCourse(eligibleMains, helperOptions);
    } else if (choice === "3") {
      const eligibleMains = mainOptions.filter(
        meal =>
          meal.canSA ||
          (meal.canHaveSide &&
            sideOptions.length > 0 &&
            helperOptions.some(helper => helper.id !== meal.id))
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
      const mealArticle = mealElement.querySelector(".weekly-meal");
      const ingredientsDetails = mealElement.querySelector(
        ".weekly-meal-ingredients-details"
      );
      const ingredientsList = mealElement.querySelector(
        ".weekly-meal-ingredients"
      );
      const instructionsDetails = mealElement.querySelector(
        ".weekly-meal-instructions-details"
      );
      const instructionsText = mealElement.querySelector(
        ".weekly-meal-instructions"
      );

      mealArticle.querySelector(".weekly-meal-title").textContent = meal.name;

      const ingredients = Array.isArray(meal.ingredient) ? meal.ingredient : [];

      if (ingredients.length === 0) {
        ingredientsDetails.remove();
      } else {
        for (const ingredient of ingredients) {
          const listItem = document.createElement("li");
          listItem.textContent = ingredient;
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


manuelSelection.addEventListener("click", ()=> {
manuelSelectionOptions.classList.toggle("hidden");
})

generateButton.addEventListener("click", () => {
  const weeklyPlan = managingAgent();

  if (weeklyPlan === null) {
    window.alert(
      "Seçimlere uygun haftalık plan oluşturulamadı. Her gün için seçim yaptığını ve yeterli yemek adayı olduğunu kontrol et."
    );
    return;
  }

  renderWeeklyPlan(weeklyPlan);
  weeklyDayCards.forEach(dayCard => dayCard.classList.remove("hidden"));
  weeklyDessertSection.classList.add("hidden");
  weeklyDessertButton.classList.remove("hidden");
  showSection(weeklyListSection);
  weeklyListSection.scrollIntoView({ behavior: "smooth" });
});

weeklyResetButton.addEventListener("click", () => {
  courseOptions.forEach(option => {
    option.checked = false;
  });

  weeklyDayCards.forEach(dayCard => dayCard.classList.add("hidden"));
  weeklyDessertSection.classList.add("hidden");
  weeklyDessertButton.classList.add("hidden");
  showSection(mainPageSection);
  mainPageSection.scrollIntoView({ behavior: "smooth" });
});

navigationBar.addEventListener("click", event => {
  const link = event.target.closest?.("a[href^='#']");
  if (!link) return;

  const targetSection = document.getElementById(link.getAttribute("href").slice(1));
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


// TATLI SEÇİMİ

function renderDessert() {
  if (dessert.length === 0) return;

  const selectedDes = dessert[generateRandom(dessert)];
  const dessertElement = weeklyMealTemplate.content.cloneNode(true);

  dessertElement.querySelector(".weekly-meal-title").textContent =
    selectedDes.name;

  const ingredientsList = dessertElement.querySelector(
    ".weekly-meal-ingredients"
  );

  if (selectedDes.ingredient.length === 0) {
    dessertElement
      .querySelector(".weekly-meal-ingredients-details")
      .remove();
  } else {
    for (const ingredient of selectedDes.ingredient) {
      const item = document.createElement("li");
      item.textContent = ingredient;
      ingredientsList.append(item);
    }
  }

  const instructionsDetails = dessertElement.querySelector(
    ".weekly-meal-instructions-details"
  );

  if (selectedDes.instructions) {
    dessertElement.querySelector(".weekly-meal-instructions").textContent =
      selectedDes.instructions;
  } else {
    instructionsDetails.remove();
  }

  dessertContainer.replaceChildren(dessertElement);
  weeklyDessertSection.classList.remove("hidden");
}

dessertButton.addEventListener("click", () => {
  weeklyDayCards.forEach(dayCard => dayCard.classList.add("hidden"));
  renderDessert();
  weeklyDessertButton.classList.remove("hidden");
  showSection(weeklyListSection);
  weeklyListSection.scrollIntoView({ behavior: "smooth" });
});

weeklyDessertButton.addEventListener("click", renderDessert);
