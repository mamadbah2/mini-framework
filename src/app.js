import { generateComponent } from './core/factory.js';
import GEDOM from './core/generator.js';

const nodeT = new GEDOM("div", { "class": "nameSubm" }, "", [
   ["p", { "class": "nameSubm" }, "", [["p", { "class": "nameSubm" }, "", []]]],
]);

document.body.appendChild(nodeT.element)
//________________________________________________________________
//
const input = generateComponent('input', {
   attrs: {
      style: 'height: 200vh; width: 200vw: background-color: #000; color: #fff',
      placeholder: 'Enter your Task'
   }
})

document.body.appendChild(input);