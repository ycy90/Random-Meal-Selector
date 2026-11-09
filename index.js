import { meals} from "./meal.js";

const twoCourse = document.getElementById("twocourse");
// const threeCourse = document.getElementById("threecourse");
// const dessert = document.getElementById("dessert");
const mcTitle = document.getElementById("mc-title");
// const mcIng = document.getElementById("mc-ing");
// const mcIns = document.getElementById("mc-ins");
const scTitle = document.getElementById("sc-title");
// const scIng = document.getElementById("sc-ing");
// const scIns = document.getElementById("sc-ins");
// const tcTitle = document.getElementById("tc-title");
// const tcIng = document.getElementById("tc-ing");
// const tcIns = document.getElementById("tc-ins");
// const desTitle = document.getElementById("des-title");
// const desIng = document.getElementById("des-ing");
// const desIns = document.getElementById("des-ins");


const getRandomIndex = function (arr) {
  return Math.floor(Math.random() * arr.length);
};

twoCourse.addEventListener("click", () =>{
const randomIndexMain = getRandomIndex(meals);
const selectedMain = meals[randomIndexMain];
let randomIndexSec = getRandomIndex(meals);
let selectedSec = meals[randomIndexSec];


while (selectedMain.role === selectedSec.role){
randomIndexSec = getRandomIndex(meals);
    selectedSec = meals[randomIndexSec];
}

mcTitle.textContent = selectedMain.name;
scTitle.textContent = selectedSec.name;
})