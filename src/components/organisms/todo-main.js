import VirtualNode from "../../core/node.js";
import todoState from "../../core/state.js";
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
              listeners: {
                onchange: (event) => this.toggleCompleteAll()
              },
            },
            {
              tag: "label",
              attrs: {
                class: "toggle-all-label",
                for: "toggle-all",
              },
              listeners: {
                onclick: () => document.querySelector('.toggle-all').click()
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
    if (todoState.current.counter.active != 0) {
      todoState.set({
        todos: [...todoState.current.todos.map((todo) => {
          if (!todo.state.completed) {
            (todo.elem || todo.render()).querySelector('.toggle').click()
          }
          return todo
        })]
      });
    } else {
      todoState.set({
        todos: [...todoState.current.todos.map((todo) => {
          if (todo.state.completed) {
            todo.elem.querySelector('.toggle').click()
          }
          return todo
        })]
      });
    }
  }
}

export default new TodoMain();
