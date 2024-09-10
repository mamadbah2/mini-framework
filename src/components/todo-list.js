import VirtualNode from "../core/node.js";
import TodoItem from "./item.js";
import todoState from "../app.js";
import { router } from "../app.js";

class TodoList extends VirtualNode {
  constructor() {
    super({
      tag: "ul",
      attrs: {
        class: "todo-list",
      },
    });
  }

  addTodo(input) {
    if (!input) {
      return;
    }

    const newTodo = new TodoItem(input);
    todoState.state.todos.push(newTodo);

    this.refresh();
  }

  refresh() {
    router.add("/", () => {
      this.elem.innerHTML = "";
      todoState.state.todos.forEach((todo) => {
        this.elem.appendChild(todo.render());
      });
    });

    router.add("/active", () => {
      this.elem.innerHTML = "";
      todoState.state.todos.forEach((todo) => {
        if (!todo.state.completed) {
          this.elem.appendChild(todo.render());
        }
      });
    });

    router.add("/completed", () => {
      this.elem.innerHTML = "";
      todoState.state.todos.forEach((todo) => {
        if (todo.state.completed) {
          this.elem.appendChild(todo.render());
        }
      });
    });
  }
}

export default new TodoList();
