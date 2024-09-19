import VirtualNode from '../../core/node.js';

export default class Label extends VirtualNode {
    constructor(tagClass, content, listeners = {}, adds = {}) {
        super({
            tag: 'label',
            attrs: {
                ...adds,
                class: tagClass
            },
            listeners: listeners,
            children: [ content ]
        })
    }
}