import VirtualNode from "../core/node.js";
import { todoList } from "./list.js";

export const todoInput = new VirtualNode({
    attrs: {
        id: 'input'
    },
    childrenProps: [
        {
            tag: 'input',
            attrs: {
                id: 'todo',
                type: 'text',
                placeholder: 'New Todo Item'
            },
            listeners: {
                onkeydown: event => { // OPTIMIZE: Fix Repetition...
                    if (event.key === 'Enter') {
                        const todo = document.querySelector('#todo');
                        if (todo.value !== '') {
                            todoList.addTodo(todo.value);
                            todo.value = '';
                        }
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
                onclick: () => { // OPTIMIZE: Fix Repetition...
                    const todo = document.querySelector('#todo');
                    if (todo.value !== '') {
                        todoList.addTodo(todo.value);
                        todo.value = '';
                    }
                }
            }
        }
    ]
})
