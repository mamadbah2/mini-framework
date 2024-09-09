import VirtualNode from "../core/node.js";

export default new VirtualNode({
    tag: 'header',
    attrs: {
        class: 'header',
    },
    children: [
        {
            tag: 'h1',
            content: 'todos'
        },
        {
            attrs: {
                class: 'input-container'
            },
            children: [
                {
                    tag: 'input',
                    attrs: {
                        id: 'todo-input',
                        class: 'new-todo',
                        type: 'text',
                        placeholder: 'What needs to be done?',
                        value: ''
                    }
                },
                // {
                //     tag: 'label',
                //     attrs: {
                //         class: 'visually-hidden',
                //         for: 'todo-input'
                //     },
                //     content: 'New Todo Input'
                // }
            ]
        }
    ]
})