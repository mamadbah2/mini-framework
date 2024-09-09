import VirtualNode from "../core/node.js";

export default new VirtualNode({
    tag: 'main',
    attrs: {
        class: 'main'
    },
    children: [
        {
            tag: 'ul',
            attrs: {
                class: 'todo-list'
            }
        }
    ]
})