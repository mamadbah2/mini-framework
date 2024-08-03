import BaseComponent from "../core/base.js";

export default class Button extends BaseComponent {
    constructor(props) {
        super(props);
        this.attrs.type = this.attrs.type || 'button';
    }

    static define(tag = 'todo-button') {
        super.define(tag);
    }
}

Button.define();