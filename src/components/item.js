import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";
import todoState from '../app.js'

export default class TodoItem extends VirtualNode {
    constructor(input) {
        super({
            tag: 'li',
            attrs: {
                class: '',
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
                            listeners: {
                                ondblclick: event => this.edit(event)
                            },
                
                        },
                        {
                            tag: 'button',
                            attrs: {
                                class: 'destroy',
                            },
                            listeners: {
                                onclick: () => {
                                    this.elem.remove();
                                    todoState.state.todos = todoState.state.todos.filter(todo =>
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
        this.state.completed = event.target.checked;
        this.state.completed
            ? this.elem.classList.add('completed')
            : this.elem.classList.remove('completed');
    }

    edit(event) {
        this.elem.classList.add('editing');
    }
}
