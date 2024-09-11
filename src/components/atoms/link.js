import VirtualNode from "../../core/node.js";

export default class Link extends VirtualNode {
  constructor(href, content) {
    super({
      tag: "a",
      attrs: {
        href: href,
      },
      children: [content],
    });
  }
}
