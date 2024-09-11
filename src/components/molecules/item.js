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
                onchange: (event) => this.toggleComplete(event),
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
                onclick: () => this.destroy(),
              },
            },
          ],
        },
      ],
    });

    this.state = {
      filter: "active",
      completed: false,
      editing: false,
    };
  }

  toggleComplete(event) {
    this.state.completed = event.target.checked;

    if (this.state.completed) {
      this.elem.classList.add("completed");
      this.state.filter = "completed";
      todoState.set({
        counter: {
          active: todoState.current.counter.active - 1,
          completed: todoState.current.counter.completed + 1,
        },
      });
    } else {
      this.elem.classList.remove("completed");
      this.state.filter = "active";
      todoState.set({
        counter: {
          active: todoState.current.counter.active + 1,
          completed: todoState.current.counter.completed - 1,
        },
      });
    }
  }

  edit() {
    this.state.editing = true;
    this.elem.classList.add("editing");
    this.children[0].elem.display = "none";
    this.elem.classList.remove("editing");
    this.state.editing = false;
    this.elem = new TodoItem("New Todo").render();
    this.children[0].elem.display = "none";
  }

  destroy() {
    this.elem.remove();

    todoState.set({
      todos: todoState.current.todos.filter((todo) => todo.elem !== this.elem),
    });

    this.state.completed
      ? todoState.set({
          counter: {
            ...todoState.current.counter,
            completed: todoState.current.counter.completed - 1,
          },
        })
      : todoState.set({
          counter: {
            ...todoState.current.counter,
            active: todoState.current.counter.active - 1,
          },
        });
        
    // DEBUG:
    console.log('After Destroy Todo', todoState.current.counter);
  }
}
