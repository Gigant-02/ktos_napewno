
let container = document.getElementById("game-container")
let button =  document.getElementById("run-btn")

function move(){
    let maxX = container.clientWidth - button.offsetWidth;
    let maxY = container.clientHeight - button.offsetHeight;

    let newX = Math.floor(Math.random() * maxX)
    let newY = Math.floor(Math.random() * maxY)

    button.style.left = newX + "px";
    button.style.top = newY + "px";
}
function win(){
    alert("Wygrałeś")
}
button.addEventListener("mouseover", move);
button.addEventListener("click", win);