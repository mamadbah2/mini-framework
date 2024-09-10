import VirtualNode from "../core/node.js";
import TodoItem from "./item.js";
import todoState from '../app.js'

class TodoList extends VirtualNode {
    constructor() {
        super({
            tag: 'ul',
            attrs: {
                class: 'todo-list'
            }
        });
    }

    addTodo(input) {
        if (!input) {
            return
        };

        const newTodo = new TodoItem(input);
        todoState.state.todos.push(newTodo);

        this.display();
    }

    display() {
        this.elem.innerHTML = '';

        const hash = document.location.hash.slice(2) || 'all';
        console.log(hash);

        todoState.state.todos.forEach(todo => {
            if (!todo.state.completed) {
                this.elem.appendChild(todo.render())
            }
        });
    }
}

export default new TodoList();