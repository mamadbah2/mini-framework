import Generator from './core/generator.js';

const node = new Generator({
    "tag": "html",
    "attrs": {},
    
    "children": [
        {
            "tag": "div",
            "attrs": {
                "class": "nameSubm"
            },
           "content": "Hello",
            "children": [
                {
                    "tag": "input",
                    "attrs": {
                        "type": "text",
                        "placeholder": "Insert Name"
                    }
                },
                {
                    "tag": "input",
                    "attrs": {
                        "type": "submit",
                        "placeholder": "Submit"
                    }
                }
            ]
        }
    ]
})

document.body.appendChild(node.element)