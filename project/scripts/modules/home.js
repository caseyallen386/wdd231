import { getData } from "./getdata.js";
import { planetSpotlight } from "./solarscope.js";


const welcomeDiv = document.getElementById('welcome');


getData("scripts/data/planets.json", (planets) => planetSpotlight(planets, document.getElementById('spotlight')));



if (localStorage.getItem('ns-signup')) {

    date.setDate(date.getDate() + 7);


    welcomeDiv.innerHTML = `
    <h3>Welcome Back, ${localStorage.getItem('name')}!</h3>

    <p>The next Newsletter is set to arrive on ${date.toDateString()}. Look forward to it!</p>
    `
    document.getElementById('newsletter-section').remove();
} else {
    const newsLetter =document.getElementById('newsletter-signup');

    welcomeDiv.classList.add('hidden');

    newsLetter.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const formData = new FormData(newsLetter);

        let name = formData.get('full-name'), 
            email = formData.get('email');

        localStorage.setItem('name', name);
        localStorage.setItem('ns-signup', 'true')


        document.getElementById('newsletter-section').innerHTML = `
        <h3>Thanks for Signing up, ${name}!</h3>

        <p>Check your ${email} inbox and please confirm your email!</p>
        `
    });
}