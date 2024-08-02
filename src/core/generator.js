export default class Generator {
    constructor(node) {
        this.element = this.generateElement(node)
    }

    generateElement(node) {
        const element = document.createElement(node.tag);

        // Set attributes
        if (node.attrs) {
            for (const [key, value] of Object.entries(node.attrs)) {
                element.setAttribute(key, value);
            }
        }

        if (node.content){
            element.textContent = node.content
        }

        // Recursively create and append children
        if (node.children) {
            node.children.forEach(child => {
                element.appendChild(this.generateElement(child));
            });
        }

        return element;
    }
};