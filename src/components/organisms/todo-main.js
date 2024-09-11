import VirtualNode from "../../core/node.js";
import todoState from "../../app.js";
import todoList from "../molecules/todo-list.js";

class TodoMain extends VirtualNode {
  constructor() {
    super({
      tag: "main",
      attrs: {
        class: "main",
        style: "display: none;",
      },
      children: [
        {
          attrs: {
            class: "toggle-all-container",
          },
          children: [
            {
              tag: "input",
              attrs: {
                class: "toggle-all",
                type: "checkbox",
              },
            },
            {
              tag: "label",
              attrs: {
                class: "toggle-all-label",
                for: "toggle-all",
              },
              listeners: {
                onclick: () => this.toggleCompleteAll()
              },
              children: ["Mark all as complete"],
            },
          ],
        },
        todoList,
      ],
    });
  }

  toggleDisplay(state) {
    state.todos.length > 0
      ? (this.elem.style.display = "block")
      : (this.elem.style.display = "none");
  }

  toggleCompleteAll() {

    //DEBUG:
    console.log("toggleCompleteAll");

    if (todoState.current.counter.active != 0) {
      todoState.set({
        todos: todoState.current.todos.map((todo) => {
          return {...todo, state: {...todo.state, completed: true } };
        }),
        counter: {
          active: 0,
          completed: todoState.current.todos.length,
        },
      });
    }
  }
}

export default new TodoMain();
