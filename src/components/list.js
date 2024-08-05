import VirtualNode from "../core/node.js";

class TodoList extends VirtualNode {
    constructor() {
        super({
            attrs: {
                id: 'list'
            }
        });
    }

    addTodo(todo) {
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
                    content: todo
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

        this.elem.appendChild(item.render())
    }
}

export const todoList = new TodoList();