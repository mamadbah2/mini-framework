import VirtualNode from '../../core/node.js';

export default class Button extends VirtualNode {
    constructor(tagClass, callback, adds = {}) {
        super({
            tag: 'button',
            attrs: {
                ...adds,
                class: tagClass
            },
            listeners: {
                onclick: callback,
            },
        })
    }
}
