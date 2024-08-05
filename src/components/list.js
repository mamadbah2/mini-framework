import VirtualNode from "../core/node.js";

class TodoList extends VirtualNode {
    constructor() {
        super({
            attrs: {
                id: 'list'
            }
        });
    }

    addTodo() {
        let todo = document.querySelector('#todo-input');

        if (todo.value === '') {
            return
        }

        const item = new VirtualNode({
            attrs: {
                id: 'item'
            },
            childrenProps: [
                {
                    tag: 'input',
                    attrs: {
                        type: 'checkbox',
                    }
                },
                {
                    tag: 'p',
                    content: todo.value
                },
                {
                    tag: 'button',
                    attrs: {
                        type: 'button',
                    },
                    content: 'X',
                    listeners: {
                        onclick: () => item.elem.remove()
                    }
                }
            ]
        });

        todo.value = '';
        this.elem.appendChild(item.render())
    }
}

export const todoList = new TodoList();