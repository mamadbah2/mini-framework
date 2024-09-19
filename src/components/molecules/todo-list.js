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

  //-----------------------------------------------------------------------
  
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
      },
    });
  }
  
  //-----------------------------------------------------------------------

  display(state) {
    this.replace(
      ...state.todos.filter((todo) => {
        return todo.state.filter === state.filter || state.filter === "all";
      })
    );
  }
}

export default new TodoList();
