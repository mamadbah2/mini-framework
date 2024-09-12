import VirtualNode from "../../core/node.js";
import todoList from "../molecules/todo-list.js";

class TodoHeader extends VirtualNode {
  constructor() {
    super({
      tag: "header",
      attrs: {
        class: "header",
      },
      children: [
        {
          tag: "h1",
          children: ["todos"],
        },

        {
          tag: "input",
          attrs: {
            class: "new-todo",
            placeholder: "What needs to be done?",
            autofocus: "",
          },
          listeners: {
            onchange: (event) => {
              if(event.target.value.trim() !== '') {
                todoList.addTodo(event.target.value);
                event.target.value = '';
              }
            },
          },
        },
      ],
    });
  }
}

export default new TodoHeader();
