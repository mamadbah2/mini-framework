export default class View extends VirtualNode {
  constructor() {
    super({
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
            onclick: () => this.destroy(),
          },
        },
      ],
    });
  }
}
