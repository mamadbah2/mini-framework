import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";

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
                                onchange: event => {
                                    event.target.checked
                                        ? this.state = 'completed'
                                        : this.state = 'active';

                                    console.log(event.target.checked);
                                    console.log(this.state);
                                    todoList.display()
                                }
                            }
                        },
                        {
                            tag: 'label',
                            content: input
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
        this.state = ''
    }
}
