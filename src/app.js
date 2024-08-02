import GEDOM from './core/generator.js';


const nodeT = new GEDOM("div", {"class": "nameSubm"}, "", [
   ["p", {"class": "nameSubm"}, "", [["p", {"class": "nameSubm"}, "", []]]], 
]);


document.body.appendChild(nodeT.element)