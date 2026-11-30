import { pointsOfInterest } from "../data/poi.mjs";

const poiContainer = document.querySelector("#listing-container");

poiContainer.innerHTML = '';

pointsOfInterest.forEach(point => {
    const div = document.createElement("div");
    div.classList.add('card')
    div.innerHTML = `
    <div class="heading">
           <h2>${point.name}</h2>
            </div>
            <div class="details">
               <img src="${point.image.url}" alt="${point.image.description} image" width="300" height="200" loading="lazy">
               <p class="description">${point.description}</p>
               <p class="address">${point.address}</p>
               <a href="#" class="button" data-id="${point.index}">Learn More</a>
           </div>
    `;

    poiContainer.appendChild(div);
});





