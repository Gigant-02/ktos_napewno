"use strict";
let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let desc = document.getElementById("description");
let button = document.getElementById("toggle-btn");

button.addEventListener("click", function(){
    let isHero = document.body.classList.contains("hero");
    if(isHero)
    {
        document.body.classList.replace("hero", "villain");
        name.textContent = "Shadow Villain"
        desc.textContent = "Tryb: Villain"
        avatar.src = "https://api.dicebear.com/11.x/cutouts/svg?browsProbability=0&cheeksProbability=0&seed=1oip2r3t";
    }
    else
    {
        document.body.classList.replace("villain", "hero");
        name.textContent = "Felix Hero"
        desc.textContent = "Tryb: Hero"
        avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix";
    }
});
let selector = document.getElementById("mode-select");
selector.addEventListener("change", function(){
    let option = selector.value;

    if(option == "hero")
    {
        document.body.classList.replace("villain", "hero");
        name.textContent = "Felix Hero";
        desc.textContent = "Tryb: Hero";
        avatar.src = "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix";
    }
    else if(option == "villain")
    {
        document.body.classList.replace("hero", "villain");
        name.textContent = "Shadow Villain";
        desc.textContent = "Tryb: Villain";
        avatar.src = "https://api.dicebear.com/11.x/cutouts/svg?browsProbability=0&cheeksProbability=0&seed=1oip2r3t";
    }
    else if(option == "civilian")
    {
        document.body.classList.replace("hero", "civilian");
        name.textContent = "Shadow Villain";
        desc.textContent = "Tryb: Villain";
        avatar.src = "https://api.dicebear.com/11.x/cutouts/svg?browsProbability=0&cheeksProbability=0&seed=1oip2r3t";
    }
    else if(option == "solider")
    {
        document.body.classList.replace("hero", "solider");
        name.textContent = "Shadow Villain";
        desc.textContent = "Tryb: Villain";
        avatar.src = "https://api.dicebear.com/11.x/cutouts/svg?browsProbability=0&cheeksProbability=0&seed=1oip2r3t";
    }
});