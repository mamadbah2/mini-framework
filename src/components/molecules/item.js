import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";
import todoState from "../../core/state.js";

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
  
  //------------------------------------------------------------------------------
  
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
  
  //------------------------------------------------------------------------------

  edit() {
    this.elem.classList.add("editing");
    this.state.editing = true;

    const view = this.elem.querySelector(".view");
    const label = view.querySelector("label");

    view.style.display = "none";
    const edit = new VirtualNode({
      tag: "input",
      attrs: {
        class: "edit",
      },
      listeners: {
        onchange: (event) => {
          if (event.target.value.trim() !== "") {
            label.innerHTML = event.target.value;
            this.elem.classList.remove("editing");
            this.state.editing = false;
            view.style.display = "block";
            edit.elem.remove();
          }
        },
        onblur: (event) => {
          if (event.target.value.trim() !== "") {
            label.innerHTML = event.target.value;
          }
          this.elem.classList.remove("editing");
          this.state.editing = false;
          view.style.display = "block";
          edit.elem.remove();
        },
      },
    });

    this.elem.appendChild(edit.render());
    edit.elem.focus();
    edit.elem.value = label.innerHTML
  }

  //------------------------------------------------------------------------------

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
  }
}
