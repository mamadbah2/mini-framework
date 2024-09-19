import VirtualNode from "../../core/node.js";
import todoState from "../../core/state.js";
import TodoItem from "./item.js";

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
    todoState.set({
      todos: [...todoState.current.todos.reverse(), newTodo].reverse(),
      counter: {
        ...todoState.current.counter,
        active: todoState.current.counter.active + 1,
      }
    });
  }

  display(state) {
    this.elem.innerHTML = "";
    state.todos.forEach((todo) => {
      if (state.filter === "all" || todo.state.filter === state.filter) {
        this.elem.appendChild(todo.elem || todo.render());
      }
    });
  }
}

export default new TodoList();
