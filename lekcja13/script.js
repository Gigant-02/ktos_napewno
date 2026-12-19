"use strict";

let stickers = ["Lew", "Niedźwiedź", "Wąż", "Leniwiec", "Kot", "Gepard"]
let stickerImages = {
    "Lew": "obrazy/lew.webp",
    "Niedźwiedź": "obrazy/niedźwiedź.jpg",
    "Wąż": "obrazy/wąż.jpg",
    "Leniwiec": "obrazy/leniwiec.jpg",
    "Kot": "obrazy/kot.webp",
    "Gepard": "obrazy/gepard.jpg"
};
let rarities = [
    { name: "Pospolity", weight: 60 },
    { name: "Rzadki", weight: 25 },
    { name: "Mityczny", weight: 10 },
    { name: "Legendarny", weight: 5 }
];
let counter = 0;
let table = document.getElementById("album");

//console.log(stickers[3]);
//console.log(stickers.length);


function drawSticker(){
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

function drawRarity(){
    let totalWeight = rarities.reduce((sum, rarity) => sum + rarity.weight, 0);
    let draw = Math.random() * totalWeight;

    for (let rarity of rarities){
        draw -= rarity.weight;
        if (draw < 0){
            return rarity.name;
        }
    }
}

function addToAlbum(){
    let sticker = drawSticker();
    let rarity = drawRarity();
    counter += 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    let stickerCell = row.insertCell();
    let stickerBadge = document.createElement("span");
    stickerBadge.className = `sticker-badge rarity-${rarity.toLowerCase()}`;
    let stickerImage = document.createElement("img");
    stickerImage.className = "sticker-image";
    stickerImage.src = stickerImages[sticker];
    stickerImage.alt = sticker;
    stickerBadge.appendChild(stickerImage);
    stickerBadge.appendChild(document.createTextNode(`${rarity} ${sticker}`));
    stickerCell.appendChild(stickerBadge);
    row.insertCell().textContent = rarity;
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);