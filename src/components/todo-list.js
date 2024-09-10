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

    addTodo(input) {
        // let todo = document.querySelector('#todo-input');

        // if (todo.value === '') {
        if (input === '') {
            return
        }

        const newTodo = new TodoItem(input)
        newTodo.state = 'active'
        // this.todos.push({ content: todo.value, category: type })

        this.todos.push(newTodo)
        // todo.value = '';
        // todo.parentElement.appendChild(this.showTodos('active').slice(-1)[0].render())
        this.filter()
    }

    // toggleTodo(content, type) {
    //     this.todos.forEach(todo => {
    //         if (todo.content === content) {
    //             todo.category = type
    //         }
    //     })
    // }

    // showAll() {
    //     const tableComponent = []
    //     this.todos.forEach(todo => {
    //         if (todo.category == "completed") {
    //             tableComponent.push(new CheckedItem(todo.content))
    //         } else {
    //             tableComponent.push(new TodoItem(todo.content))
    //         }
    //     })
    //     return tableComponent
    // }

    // showTodos(type) {
    //     const tableComponent = []
    //     this.todos.forEach(todo => {
    //         if (todo.category == type) {
    //             if (type == "completed") {
    //                 tableComponent.push(new CheckedItem(todo.content))
    //             } else {
    //                 tableComponent.push(new TodoItem(todo.content))
    //             }
    //         }
    //     })
    //     return tableComponent
    // }

    filter() {
        this.elem.innerHTML = '';
        this.children = [];

        const state = document.location.hash.split('/')[1];
        this.todos.forEach(todo => {
            if (todo.state === state || state === '') {
                console.log(todo);
                // this.children.push(todo)
                this.elem.appendChild(todo.render())
            }
        })

        // this.render();
    }
}

export default new TodoList();