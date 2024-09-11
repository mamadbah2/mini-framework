import VirtualNode from '../../core/node.js';
import todoState from '../../core/state.js';
import Link from "../atoms/link.js";


class TodoFooter extends VirtualNode {
    constructor() {
        super({
            tag: "footer",
            attrs: {
              class: "footer",
              // style: 'display: none;'
            },
            children: [
              {
                tag: "span",
                attrs: {
                  class: "todo-count",
                },
                content: 'item left',
                children: [
                  {
                    tag: "strong",
                    content: '0',
                  }
                ]
              },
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
              {
                tag: "button",
                attrs: {
                  class: "clear-completed",
                  // style: 'display: none'
                },
                content: "Clear completed",
                listeners: {
                  onclick: () => {
                    todoState.current.todos = todoState.current.todos.filter(
                      todo => {
                        return !todo.state.completed;
                      }
                    );
                  },
                },
              },
            ],
          },)
    }
}

export default new TodoFooter();