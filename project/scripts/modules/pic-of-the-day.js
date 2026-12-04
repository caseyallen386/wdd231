import { getData } from "./getdata.js";
/**
 * API Data 
 */

const api_key = "hddqpQW9WMhrg9fKCR8F9bJ7qNCMPffDkwtmjqNG";
const pictureOfTheDayURL = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${api_key}`;


const potdKey = "potd";
const lastFetch = localStorage.getItem("potd-last-fetch");
const potdIsCached = localStorage.key(potdKey);
let pics = null;

const pictureDates = []

const picContainer = document.getElementById('pic-of-the-day');


function getDateOfPicToDisplay(){
    const queryString = new URLSearchParams(window.location.search);
    return queryString.get('picture-date') ? queryString.get('picture-date') : new Date().toISOString().split('T')[0];
}


function needsRefreshed(){
    return (new Date().getDay() - new Date(lastFetch).getDay()) > 1
}
// console.log(needsRefreshed());

if (!potdIsCached || needsRefreshed()){
    console.log("pulling data");
    getData(pictureOfTheDayURL, (picsData)=> {
        pics = picsData;
        localStorage.setItem(potdKey, JSON.stringify(picsData))
    });

    localStorage.setItem("potd-last-fetch", new Date().toUTCString());
} else {
    pics = JSON.parse(localStorage.getItem(potdKey));
}

const picToDisplay = getDateOfPicToDisplay();

for (let i = 0; i < pics.length; i++){
    let picture = pics[i];
    
    if (picture.media_type == "video") continue;
    
    

    if (picture.date == picToDisplay){

        pictureDates.push(`<option selected value="${picture.date}">${picture.date}</option>`);

        // console.log(picture);
        const figure =  document.createElement('figure'); 

        figure.classList.add('card');

        figure.innerHTML = `
            <h3 class="card-heading">${picture.title}</h3>
            <img src="${picture.hdurl}" alt="${picture.alt}">
            <figcaption class="card-excerpt">

                <p>${picture.explanation}</p>

                <span>&copy;:${picture.copyright}</span>
                <span>Credit: ${picture.credit}</span>
            </figcaption>
        `

        picContainer.appendChild(figure);
    } else {
        pictureDates.push(`<option value="${picture.date}">${picture.date}</option>`);
    }

    document.getElementById('pic-dates').innerHTML = pictureDates.join("");
}



