import VirtualNode from "../core/node.js";

export default new VirtualNode({
    tag: 'section',
    attrs: {
        class: 'todoapp'
    },
    children: [
        {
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
                    tag: 'input',
                    attrs: {
                        class: 'new-todo',
                        placeholder: 'What needs to be done?',
                        autofocus: ''
                    },
                    // listeners: {
                    //     onchange:
                    // }
                },
            ]
        },
        {
            tag: 'main',
            attrs: {
                class: 'main',
                style: 'display: none;'
            },
            children: [
                {
                    tag: 'ul',
                    attrs: {
                        class: 'todo-list'
                    }
                }
            ]
        },
        {
            tag: 'footer',
            attrs: {
                class: 'footer',
                style: 'display: none;'
            },
            children: [
                {
                    tag: 'span',
                    attrs: {
                        class: 'todo-count'
                    },
                    content: '0 items left!'
                },
                {
                    tag: 'ul',
                    attrs: {
                        class: 'filters'
                    },
                    children: [
                        {
                            tag: 'li',
                            children: [
                                {
                                    tag: 'a',
                                    attrs: {
                                        class: 'selected',
                                        href: '#/'
                                    },
                                    content: 'All'
                                }
                            ]
                        },
                        {
                            tag: 'li',
                            children: [
                                {
                                    tag: 'a',
                                    attrs: {
                                        href: '#/active'
                                    },
                                    content: 'Active'
                                }
                            ]
                        },
                        {
                            tag: 'li',
                            children: [
                                {
                                    tag: 'a',
                                    attrs: {
                                        href: '#/completed'
                                    },
                                    content: 'Completed'
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
})