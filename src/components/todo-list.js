import VirtualNode from "../core/node.js";
import TodoItem from "./item.js";

class TodoList extends VirtualNode {
    constructor() {
        super({
            tag: 'ul',
            attrs: {
                class: 'todo-list'
            }
        });
        this.todos = [];
    }

    addTodo(type) {
        let todo = document.querySelector('#todo-input');

        if (todo.value === '') {
            return
        }

        this.todos.push({ content: todo.value, category: type })
        todo.value = '';
        todo.parentElement.appendChild(this.showTodos('active').slice(-1)[0].render())
    }

    toggleTodo(content, type) {
        this.todos.forEach(todo => {
            if (todo.content === content) {
                todo.category = type
            }
        })
    }

    showAll() {
        const tableComponent = []
        this.todos.forEach(todo => {
            if (todo.category == "completed") {
                tableComponent.push(new CheckedItem(todo.content))
            } else {
                tableComponent.push(new TodoItem(todo.content))
            }
        })
        return tableComponent
    }

    showTodos(type) {
        const tableComponent = []
        this.todos.forEach(todo => {
            if (todo.category == type) {
                if (type == "completed") {
                    tableComponent.push(new CheckedItem(todo.content))
                } else {
                    tableComponent.push(new TodoItem(todo.content))
                }
            }
        })
        return tableComponent
    }
}

export default new TodoList();