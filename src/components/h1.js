import BaseComponent from "../core/base.js";

export default class Heading extends BaseComponent {
    constructor(props) {
        super(props);
    }

    static define(tag = 'todo-heading') {
        super.define(tag)
    }
}

Heading.define();