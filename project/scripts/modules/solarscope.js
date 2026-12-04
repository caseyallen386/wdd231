
/**
 * this function is used to randomly pick a planet from the given array and display it inside the specified container
 * @param {object[]} planetsArray
 * @param {string} planetsArray.name
 * @param {string} planetsArray.excerpt
 * @param {object} planetsArray.img
 * 
 * @param {Element} container
 * @return {none}
 * 
 * 
 */

function planetSpotlight(planetsArray, container) {
    const planet = planetsArray[Math.floor( Math.random() * planetsArray.length)];

    container.innerHTML = 

    `<div class="planet-img">
        <img src="${planet.img.src}" alt="${planet.img.alt}" loading="lazy">
    </div>
    

    <div class="spotlight-text">
        <h3>${planet.name}</h3>

        <p dir="ltr">${planet.excerpt}</p>
    </div>`;

    // adding dir=ltr here fixes an issue because I am using grid dir rtl in css for the desktop layout
    // I don't understand why it does it but I found the answer on stackoverflow
    // It seems to be something in the browsers that is getting confused between the conflicting 
    // directional declairations.   
    
}

/**
 * this function is used to randomly pick a planet from the given array and display it inside the specified container
 * @param {object[]} planetsArray
 * @param {string} planetsArray.name
 * @param {string} planetsArray.excerpt
 * @param {object} planetsArray.img
 * 
 * @param {Element} container
 * @return {none}
 * 
 * 
 */
function planetsGallery(planetsArray, container){
    planetsArray.forEach(planet => {

        let figure =  document.createElement('figure'); 
    
        figure.classList.add('card');

        figure.innerHTML = `
            <h3 class="card-heading">${planet.name}</h3>
            <img src="${planet.img.src}" alt="${planet.img.alt}" loading="lazy">
            <figcaption class="card-excerpt">
                <p>${planet.excerpt}</p>
            </figcaption>
        `

        container.appendChild(figure);
    })
    
    
}




export {planetsGallery, planetSpotlight}


