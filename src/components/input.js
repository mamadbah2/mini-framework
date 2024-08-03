import BaseComponent from "../core/base.js";

export default class Input extends BaseComponent {
    constructor(props) {
        super(props);
        this.attrs.type = this.attrs.type || 'text';
    }

    static define(tag = 'todo-input') {
        super.define(tag)
    }
}

Input.define();
