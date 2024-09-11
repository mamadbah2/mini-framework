import VirtualNode from "../core/node.js";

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
        {
          tag: "a",
          attrs: {
            href: "https://www.zone01dakar.sn",
          },
          children: ["Zone01 Dakar"],
        }
      ],
    },
  ],
});
