import VirtualNode from "../core/node.js";
import todoList from "./molecules/list.js";

export default new VirtualNode({
    attrs: {
        id: 'input-container',
    },
    children: [
        {
            tag: 'input',
            attrs: {
                id: 'todo-input',
                className: 'new-todo',
                type: 'text',
                placeholder: 'What needs to be done?',
                value: ''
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
