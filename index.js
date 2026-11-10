const mainPageSection = document.getElementById("main-page");
const weeklyListSection = document.getElementById("weekly-list");
const ingredientsSection = document.getElementById("ing-list");
const shoppingSection = document.getElementById("shop-list");
const settingsSection = document.getElementById("settings");

const dayElements = document.querySelectorAll(".day");
const courseOptions = document.querySelectorAll(".course-radio");
const weeklyMealContainers = document.querySelectorAll(".weekly-meals");
const weeklyMealTemplate = document.getElementById("weekly-meal-template");
const ingredientCheckboxes = document.querySelectorAll(".ingredient-checkbox");

const generateButton = document.getElementById("generate");
const resetButton = document.getElementById("reset");
const dessertButton = document.getElementById("dessert");
const shoppingItemsList = document.querySelector("#shop-list .shopping-box ul");
const navigationBar = document.getElementById("navbar");
