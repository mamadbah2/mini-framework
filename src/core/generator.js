
export default class GEDOM {
    constructor(tag, attrs = {}, content = '', children = []) {
        this.element = {
            tag: tag,
            attrs: attrs,
            content: content,
            children: children
        };
        this.element = this.generateElement(this.element);
    }

    generateElement(element) {
        const elem = document.createElement(element.tag);

       
        if (element.attrs) {
            for (const [key, value] of Object.entries(element.attrs)) {
                elem.setAttribute(key, value);
            }
        }

     
        if (element.content) {
            elem.textContent = element.content;
        }

        
        if (element.children) {
            element.children.forEach(child => {
                console.log(child);
                // const childElement = child.split(",")
                // console.log(childElement);
            });
        }

        return elem;
    }

   
}
