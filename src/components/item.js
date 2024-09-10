import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";

export default class TodoItem extends VirtualNode {
    constructor(input) {
        super({
            tag: 'li',
            attrs: {
                class: '',
            },
            listeners: {
                ondblclick: () => {
                    this.attrs.class = 'editing'
                }
            },
            children: [
                {
                    attrs: {
                        class: 'view'
                    },
                    children: [
                        {
                            tag: 'input',
                            attrs: {
                                class: 'toggle',
                                type: 'checkbox',
                            },
                            listeners: {
                                onchange: event => this.toggle(event)
                            }
                        },
                        {
                            tag: 'label',
                            content: input,
                        },
                        {
                            tag: 'button',
                            attrs: {
                                class: 'destroy',
                            },
                            listeners: {
                                onclick: () => {
                                    this.elem.remove();
                                    todoList.todos = todoList.todos.filter(todo =>
                                        todo.elem !== this.elem)
                                }
                            }
                        }
                    ]
                }
            ]
        });
        this.state = {
            completed: false,
        }
    }

    toggle(event) {
        this.state.completed = event.target.checked
        console.log(this.state.completed)
    }
}
