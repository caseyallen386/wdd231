import { pointsOfInterest } from "../data/poi.mjs";

const poiContainer = document.querySelector("#listing-container");
const cards = []

pointsOfInterest.forEach(point => {
    cards.push(`
        <div class="card">
            <div class="heading">
                <h2>${point.name}</h2>
            </div>
            <div class="details">
                <img src="${point.image}" alt="${point.name} image" width="300" height="200" loading="lazy">
                <p class="description">${point.description}</p>
                <p class="address">${point.address}</p>
                <a href="#" class="button" data-id="${point.index}">Learn More</a>
            </div>
        </div>
        `);
});


poiContainer.innerHTML = cards.join("");

