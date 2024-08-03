export default class BaseComponent extends HTMLElement {
    constructor(props) {
        super();
        this.attrs = props.attrs || {};
        this.styles = props.styles || {};
        this.content = props.content || '';
        this.listeners = props.listeners || {};
        this.childs = props.childs || [];
    }

    connectedCallback() {
        this.#applyAttributes();
        this.#applyStyles();
        this.#setContent();
        this.#addEventListeners();
        this.#addChildren();
    }

    #applyAttributes() {
        Object.entries(this.attrs).forEach(([name, value]) => {
            this.setAttribute(name, value);
        });
    }

    #applyStyles() {
        Object.entries(this.styles).forEach(([rule, value]) => {
            // TODO: Apply styles one rule after another...
        })
    }

    #setContent() {
        if (this.content !== '') {
            this.innerHTML = this.content;
        };
    }

    #addEventListeners() {
        Object.entries(this.listeners).forEach(([event, callback]) => {
            this.addEventListener(event, callback);
        });
    }

    #addChildren() {
        this.childs.forEach(child => {
            this.appendChild(child);
        })
    }

    static define(tag) {
        if (!tag) {
            throw new Error('ERROR -> Tag Name Required for Definition')
        }
        customElements.define(tag, this)
    }
}
