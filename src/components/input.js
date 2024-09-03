import VirtualNode from "../core/node.js";
import { todoList } from "./list.js";

export const todoInput = new VirtualNode({
    attrs: {
        id: 'input'
    },
    children: [
        {
            tag: 'input',
            attrs: {
                id: 'todo-input',
                type: 'text',
                placeholder: 'New Todo Item'
            },
            listeners: {
                onkeydown: event => {
                    if (event.key === 'Enter') {
                        todoList.addTodo("active")
                    }
                }
            }
        },
        {
            tag: 'button',
            attrs: {
                type: 'button',
            },
            content: '+',
            listeners: {
                onclick: () => todoList.addTodo("active")
            }
        }
    ]
})
