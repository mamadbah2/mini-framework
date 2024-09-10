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
        if (input === '') {
            return
        };

        const newTodo = new TodoItem(input);
        newTodo.state = 'active';

        this.todos.push(newTodo);

        this.display();
    }

    display() {
        this.elem.innerHTML = '';
        // this.children = [];

        const state = document.location.hash.split('/')[1] || '';
        console.log(state);

        this.todos.forEach(todo => {
            if (todo.state === state || state === '') {
                this.elem.appendChild(todo.render())
            }
        });
    }
}

export default new TodoList();