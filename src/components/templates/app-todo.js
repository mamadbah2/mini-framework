import VirtualNode from "../../core/node.js";
import todoState from "../../app.js";
import todoHeader from "../organisms/todo-header.js";
import todoMain from "../organisms/todo-main.js";
import todoFooter from "../organisms/todo-footer.js";

const TodoApp = new VirtualNode({
  tag: "section",
  attrs: {
    class: "todoapp",
  },
  children: [
    todoHeader,
    todoMain,
    todoFooter
  ],
});

export default TodoApp
