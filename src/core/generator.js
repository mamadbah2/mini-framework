export default class Generator {
    constructor(node) {
        this.element = this.generateElement(node)
    }

    generateElement(node) {
        const element = document.createElement(node.tag);

        element.innerHTML = node.content

        if (node.content) {
            tag.innerHTML = node.content
        }

        // Set attributes
        if (node.attrs) {
            for (const [key, value] of Object.entries(node.attrs)) {
                element.setAttribute(key, value);
            }
        }

        // Recursively create and append children
        if (node.children) {
            node.children.forEach(child => {
                element.appendChild(this.generateElement(node.tag, child));
            });
        }

        return element;
    }
};