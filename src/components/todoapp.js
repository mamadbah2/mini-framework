import VirtualNode from "../core/node.js";
import Link from "./link.js";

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
                // style: 'display: none;'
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
                            children: [new Link('#/', 'All')]
                        },
                        {
                            tag: 'li',
                            children: [new Link('#/active', 'Active')]
                        },
                        {
                            tag: 'li',
                            children: [new Link('#/completed', 'Completed')]
                        }
                    ]
                }
            ]
        }
    ]
})