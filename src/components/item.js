import VirtualNode from "../core/node.js";

export default class TodoItem extends VirtualNode {
    constructor(input) {
        super({
            attrs: {
                id: 'item'
            },
            childrenProps: [
                {
                    tag: 'input',
                    attrs: {
                        type: 'checkbox',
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