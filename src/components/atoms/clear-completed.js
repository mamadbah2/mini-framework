import VirtualNode from "../../core/node.js";
import todoState from "../../app.js";

class ClearCompleted extends VirtualNode {
  constructor() {
    super({
      tag: "button",
      attrs: {
        class: "clear-completed",
        style: "display: none",
      },
      listeners: {
        onclick: () => this.clearCompleted(),
      },
      children: ["Clear completed"],
    });
  }

  toggleDisplay(state) {
    state.counter.completed > 0
      ? (this.elem.style.display = "block")
      : (this.elem.style.display = "none");
  }

  clearCompleted() {
    todoState.set({
      todos: todoState.current.todos.filter((todo) => !todo.state.completed),
      counter: {
        ...todoState.current.counter,
        completed: 0,
      },
    });
    
    // DEBUG:
    console.log('After Clear Completed', todoState.current.counter);
  }
}

export default new ClearCompleted();
