import VirtualNode from "../core/node.js";
import Link from "./link.js";
import todoList from "./todo-list.js";
import todoState from '../app.js'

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
                    listeners: {
                        onchange: event => {
                            todoList.addTodo(event.target.value);
                            event.target.value = '';
                        }
                    }
                },
            ]
        },
        {
            tag: 'main',
            attrs: {
                class: 'main',
                // style: 'display: none;'
            },
            children: [
                {
                    attrs: {
                        class: 'toggle-all-container'
                    },
                    children: [
                        {
                            tag: 'input',
                            attrs: {
                                class: 'toggle-all',
                                type: 'checkbox'
                            }
                        },
                        {
                            tag: 'label',
                            attrs: {
                                class: 'toggle-all-label',
                                for: 'toggle-all'
                            },
                            content: 'Mark all as complete'
                        }
                    ]
                },
                todoList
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
                },
                {
                    tag: 'button',
                    attrs: {
                        class: 'clear-completed',
                        // style: 'display: none'
                    },
                    content: 'Clear completed',
                    listeners: {
                        onclick: () => {
                            todoState.state.todos = todoState.state.todos.filter(todo => {
                                return !todo.state.completed
                            })
                        }
                    }
                }
            ]
        }
    ]
})