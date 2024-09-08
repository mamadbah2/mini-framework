import VirtualNode from "../core/node.js";

export default class Link extends VirtualNode {
    constructor(text, href, router) {
        super({
            tag: 'a',
            content: text,
            listeners: {
                onclick: (event) => router.navigate(event, href)
            }
        });
    }

    render() {
        const linkElement = document.createElement('a');
        linkElement.textContent = this.content;
        linkElement.addEventListener('click', this.listeners.onclick);
        return linkElement;
    }
}
