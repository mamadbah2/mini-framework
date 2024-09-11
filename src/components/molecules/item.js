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
              listeners: {
                ondblclick: () => this.edit(),
              },
              children: [input],
            },
            {
              tag: "button",
              attrs: {
                class: "destroy",
              },
              listeners: {
                onclick: () => this.destroy()
              },
            },
          ],
        },
      ],
    });

    this.state = {
      filter: "active",
      completed: false,
      editing: false
    };
  }

  toggle(event) {
    this.state.completed = event.target.checked;

    if (this.state.completed) {
      this.elem.classList.add("completed");
      this.state.filter = "completed";
      todoState.set({ counter: todoState.current.counter - 1 });
    } else {
      this.elem.classList.remove("completed");
      this.state.filter = "active";
      todoState.set({ counter: todoState.current.counter + 1 });
    }
  }

  edit() {
    this.state.editing = true;
    this.elem.classList.add("editing");
    this.children[0].elem.display = 'none'
    this.elem.classList.remove("editing");
    this.state.editing = false;
    this.elem = new TodoItem('New Todo').render();
    this.children[0].elem.display = 'none'
  }

  destroy() {
    if (!this.state.completed) {
      todoState.set({counter: todoState.current.counter - 1})
    }
    this.elem.remove();
    todoState.set({
      todos: todoState.current.todos.filter(
        (todo) => todo.elem !== this.elem
      ),
    });
    console.log(todoState.current.todos)
  }
}
