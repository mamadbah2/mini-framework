import VirtualNode from "../../core/node.js";
import todoList from "./todo-list.js";

export default class TodoItem extends VirtualNode {
    constructor(input) {
        super({
            tag: 'li',
            attrs: {
                class: '',
                'data-id': '1'
            },
            children: [
                {
                    attrs: {
                        class: 'view'
                    },
                    children: [
                        {
                            tag: 'input',
                            attrs: {
                                class: 'toggle',
                                type: 'checkbox',
                            },
                            listeners: {
                                onchange: () => {
                                    // const label = this.elem.querySelector('label')
                                    // if (this.elem.querySelector('input').checked) {
                                    //     label.style.textDecoration = 'line-through'
                                    //     todoList.toggleTodo(label.textContent, "completed")
                                    // } else {
                                    //     todoList.toggleTodo(label.textContent, "active")
                                    //     label.style.textDecoration = 'none'
                                    // }
                                    this.elem.checked ? this.state = 'completed' : this.state = 'active';
                                    console.log(this.state)
                                }
                            }
                        },
                        {
                            tag: 'label',
                            content: input
                        },
                        {
                            tag: 'button',
                            attrs: {
                                class: 'destroy',
                            },
                            listeners: {
                                onclick: () => this.elem.remove()
                            }
                        }
                    ]
                }
            ]
        })
        this.state = ''
    }
}

// export class CheckedItem extends VirtualNode {
//     constructor(input) {
//         super({
//             attrs: {
//                 id: 'item'
//             },
//             children: [
//                 {
//                     tag: 'input',
//                     attrs: {
//                         type: 'checkbox',
//                         checked: true,
//                     },
//                     listeners: {
//                         onchange: () => {
//                             const p = this.elem.querySelector('p')
//                             if (this.elem.querySelector('input').checked) {
//                                 p.style.textDecoration = 'line-through'
//                                 todoList.toggleTodo(p.textContent, 'completed')
//                             } else {
//                                 todoList.toggleTodo(p.textContent, 'active')
//                                 this.elem.remove()
//                             }
//                         }
//                     }
//                 },
//                 {
//                     tag: 'p',
//                     content: input,
//                     attrs: {
//                         style: 'text-decoration: line-through'
//                     }
//                 },
//                 {
//                     tag: 'button',
//                     attrs: {
//                         type: 'button',
//                     },
//                     content: 'X',
//                     listeners: {
//                         onclick: () => this.elem.remove()
//                     }
//                 }
//             ]
//         })
//     }
// }