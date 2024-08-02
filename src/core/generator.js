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
                let newElement = new GEDOM(
                    child[0] ? child[0] : "",
                    child[1] ? child[1] : {},
                    child[2] ? child[2] : "",
                    child[3] ? child[3] : []
                );
                elem.appendChild(newElement.element);
            });
        }

        return elem;
    }
}
