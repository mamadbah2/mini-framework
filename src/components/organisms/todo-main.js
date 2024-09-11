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
            },
            {
              tag: "label",
              attrs: {
                class: "toggle-all-label",
                for: "toggle-all",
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
}

export default new TodoMain();
