import Link from '../atoms/link.js'

import VirtualNode from "../../core/node.js";

export default new VirtualNode({
  tag: "footer",
  attrs: {
    class: "info",
  },
  children: [
    {
      tag: "p",
      children: ["Double-click to edit a todo"],
    },
    {
      tag: "p",
      children: ["Created by the Todo01 team"],
    },
    {
      tag: "p",
      children: [
        "Part of ",
        new Link('https://todomvc.com/', 'TodoMVC')
      ],
    },
  ],
});
