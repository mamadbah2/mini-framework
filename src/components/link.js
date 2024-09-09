import VirtualNode from "../core/node.js";

export default class Link extends VirtualNode {
    // constructor(text, href, router) {
    constructor(href, text) {
        super({
            tag: 'a',
            attrs: {
                href: href
            },
            content: text,
            // listeners: {
            //     onclick: (event) => router.navigate(event, href)
            // }
        });
    }
}
