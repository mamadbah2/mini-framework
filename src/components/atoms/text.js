import VirtualNode from '../../core/node.js';

export default class Text extends VirtualNode {
    constructor(content) {
        super({
            tag: 'p',
            children: content
        });
    }
}