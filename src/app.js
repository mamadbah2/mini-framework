import GEDOM from './core/generator.js';


// const node = new GEDOM({
//     "tag": "html",
//     "attrs": {},
//     "content": "",
//     "children": [
//         {
//             "tag": "div",
//             "attrs": {
//                 "class": "nameSubm"
//             },
//            "content": "Hello",
//             "children": [
//                 {
//                     "tag": "input",
//                     "attrs": {
//                         "type": "text",
//                         "placeholder": "Insert Name"
//                     },
//                     "content": "",
                    
//                 },
//                 {
//                     "tag": "input",
//                     "attrs": {
//                         "type": "submit",
//                         "placeholder": "Submit"
//                     },
                   

//                 }
//             ]
//         }
//     ]
// })
const nodeT = new GEDOM("div", {"class": "nameSubm"}, "hello", [
   ("p", {"class": "nameSubm"}, "hello", [])
]);


document.body.appendChild(nodeT.element)