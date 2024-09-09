import VirtualNode from "../core/node.js";

export default new VirtualNode({
    tag: 'footer',
    attrs: {
        class: 'info'
    },
    children: [
        {
            tag: 'p',
            content: 'Double-click to edit a todo'
        },
        {
            tag: 'p',
            content: 'Created by the Todo01 team'
        },
        {
            tag: 'p',
            content: 'Part of ',
            children: [
                {
                    tag: 'a',
                    attrs: {
                        href: 'https://www.zone01dakar.sn'
                    },
                    content: 'Zone01 Dakar'
                }
            ]
        }
    ]
})