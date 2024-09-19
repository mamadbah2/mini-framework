import VirtualNode from '../../core/node.js';

export default class Input extends VirtualNode {
    constructor(tagClass, callback, type = 'text', adds = {}) {
        super({
            tag: 'input',
            attrs: {
                ...adds,
                class: tagClass,
                type: type,
            },
            listeners: {
                onchange: callback
            }
        });
    }
}