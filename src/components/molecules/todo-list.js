import VirtualNode from "../../core/node.js";
import TodoItem from "./item.js";
import todoState from "../../app.js";
import router from "../../app.js";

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
    
    // DEBUG:
    console.log('After New Todo: ', todoState.current.counter)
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
