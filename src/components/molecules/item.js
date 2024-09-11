import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";
import todoState from "../../app.js";

export default class TodoItem extends VirtualNode {
  constructor(input) {
    super({
      tag: "li",
      attrs: {
        class: "",
      },
      children: [
        {
          attrs: {
            class: "view",
          },
          children: [
            {
              tag: "input",
              attrs: {
                class: "toggle",
                type: "checkbox",
              },
              listeners: {
                onchange: (event) => this.toggle(event),
              },
            },
            {
              tag: "label",
              content: input,
              listeners: {
                ondblclick: (event) => this.edit(event),
              },
            },
            {
              tag: "button",
              attrs: {
                class: "destroy",
              },
              listeners: {
                onclick: () => {
                  this.elem.remove();
                  todoState.current.todos = todoState.current.todos.filter(
                    (todo) => todo.elem !== this.elem
                  );
                },
              },
            },
          ],
        },
      ],
    });
    this.state = {
      filter: "active",
      completed: false,
    };
  }

  toggle(event) {
    this.state.completed = event.target.checked;

    if (this.state.completed) {
      this.elem.classList.add("completed");
      this.state.filter = "completed";
      todoState.set({ counter: todoState.current.counter-- });
    } else {
      this.elem.classList.remove("completed");
      this.state.filter = "active";
      todoState.set({ counter: todoState.current.counter++ });
    }
  }

  edit(event) {
    this.elem.classList.add("editing");
  }
}
