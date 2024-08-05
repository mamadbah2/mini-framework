import VirtualNode from "../core/node.js";
import TodoItem from "./item.js";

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

        this.elem.appendChild(new TodoItem(todo.value).render())
        todo.value = '';
    }
}

export const todoList = new TodoList();