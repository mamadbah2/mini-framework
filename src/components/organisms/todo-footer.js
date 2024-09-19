import VirtualNode from "../../core/node.js";
import todoState from "../../core/state.js";
import Link from "../atoms/link.js";
import clearCompleted from '../atoms/clear-completed.js';
import todoCount from '../atoms/todo-count.js';

class TodoFooter extends VirtualNode {
  constructor() {
    super({
      tag: "footer",
      attrs: {
        class: "footer",
        style: "display: none;",
      },
      children: [
        todoCount,
        {
          tag: "ul",
          attrs: {
            class: "filters",
          },
          children: [
            {
              tag: "li",
              children: [new Link("#/", "All")],
            },
            {
              tag: "li",
              children: [new Link("#/active", "Active")],
            },
            {
              tag: "li",
              children: [new Link("#/completed", "Completed")],
            },
          ],
        },
        clearCompleted
      ],
    });
  }

  toggleDisplay(state) {
    state.todos.length > 0
      ? (this.elem.style.display = "block")
      : (this.elem.style.display = "none");
  }
}

export default new TodoFooter();
