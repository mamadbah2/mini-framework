import VirtualNode from "../../core/node.js";

class TodoCount extends VirtualNode {
  constructor() {
    super({
      tag: "span",
      attrs: {
        class: "todo-count",
      },
      children: ["0 items left"],
    });
  }

  refresh(state) {
    state.counter.active === 1
      ? (this.elem.textContent = `1 item left`)
      : (this.elem.textContent = `${state.counter.active} items left`);
  }
}

export default new TodoCount();
