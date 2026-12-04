import { getData } from "./getdata.js";
import { planetsGallery } from "./solarscope.js";


getData("scripts/data/planets.json", (planets) => planetsGallery(planets, document.getElementById('planets-container')));


;