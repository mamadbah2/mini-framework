import VirtualNode from "../../core/node.js";
import todoList from "../molecules/list.js";

export default class TodoItem extends VirtualNode {
    constructor(input) {
        super({
            attrs: {
                class: 'item'
            },
            children: [
                {
                    tag: 'input',
                    attrs: {
                        type: 'checkbox',
                    },
                    listeners: {
                        onchange: () => {
                            const p = this.elem.querySelector('p')
                            if (this.elem.querySelector('input').checked) {
                                p.style.textDecoration = 'line-through'
                                todoList.toggleTodo(p.textContent, "completed")
                            } else {
                                todoList.toggleTodo(p.textContent, "active")
                                this.elem.querySelector('p').style.textDecoration = 'none'
                            }
                        }
                    }
                },
                {
                    tag: 'p',
                    content: input
                },
                {
                    tag: 'button',
                    attrs: {
                        type: 'button',
                    },
                    content: 'X',
                    listeners: {
                        onclick: () => this.elem.remove()
                    }
                }
            ]
        })
    }
}

export class CheckedItem extends VirtualNode {
    constructor(input) {
        super({
            attrs: {
                id: 'item'
            },
            children: [
                {
                    tag: 'input',
                    attrs: {
                        type: 'checkbox',
                        checked: true,
                    },
                    listeners: {
                        onchange: () => {
                            const p = this.elem.querySelector('p')
                            if (this.elem.querySelector('input').checked) {
                                p.style.textDecoration = 'line-through'
                                todoList.toggleTodo(p.textContent, 'completed')
                            } else {
                                todoList.toggleTodo(p.textContent, 'active')
                                this.elem.remove()
                            }
                        }
                    }
                },
                {
                    tag: 'p',
                    content: input,
                    attrs: {
                        style: 'text-decoration: line-through'
                    }
                },
                {
                    tag: 'button',
                    attrs: {
                        type: 'button',
                    },
                    content: 'X',
                    listeners: {
                        onclick: () => this.elem.remove()
                    }
                }
            ]
        })
    }
}