# mini-framework

# Table of Contents

- [**Overview**](#overview)
- [**Tech Stack**](#tech-stack)
  - [Languages](#languages)
  - [Development](#development)
  - [OS & Version Control](#os--version-control)
- [**Installation**](#installation)
  - [Cloning & Running](#cloning--running)
  - [File System](#file-system)
- [**Usage**](#usage)
  - [Virtual Node](#virtual-node)
- [**Aknowledgements**](#aknowledgements)
  - [Contributors](#contributors)
  - [Peers](#peers)
  - [Testers](#testers)
  - [Auditors](#auditors)
- [**Sources**](#sources)
- [**License**](#license)

## Overview

_GEDOM_ is a framework-like tool that is meant to be used in any web application to simplify **DOM Manipulation**. It uses the concept of **DOM Abstraction** to create web components without having to use all those DOM methods.  
It also uses a global **State Management** to have a control over every changes in the application.  
It finally uses a **Router** to make sure the suitable components are rendered in the current adrress.  
As an example, _GEDOM_ will be use to create a basic [**TodoMVC**](https://todomvc.com/) web application.

###### [_Table of Contents ⤴️_](#table-of-contents)

## Tech Stack

### Languages

Click on badges to get to the code...

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](src/index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](src/styles/global.css)
[![JAVASCRIPT](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](src/app.js)

### Development

[![WARP](https://img.shields.io/badge/warp-01A4FF?style=for-the-badge&logo=warp&logoColor=white)]()
[![SHELL SCRIPT](https://img.shields.io/badge/Shell_Script-121011?style=for-the-badge&logo=gnu-bash&logoColor=white)](./gitify.sh)
[![MARKDOWN](https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white)](#table-of-contents)

### OS & Version Control

[![MAC OS](https://img.shields.io/badge/mac%20os-000000?style=for-the-badge&logo=apple&logoColor=white)]()
[![GITHUB](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/D4rkJvck/graphql.git)
[![TRELLO](https://img.shields.io/badge/Trello-0052CC?style=for-the-badge&logo=trello&logoColor=white)]()

###### [_Table of Contents ⤴️_](#table-of-contents)

## Installation

### Cloning & Running

```bash
$ git clone http://learn.zone01dakar.sn/git/jefaye/mini-framework
$ cd mini-framework/
$ node src/server.js
```

### File System

    .
    ├── src
    │   ├── components
    │   │   ├── atoms
    │   │   │   ├── atoms.md
    │   │   │   ├── button.js
    │   │   │   ├── clear-completed.js
    │   │   │   ├── input.js
    │   │   │   ├── label.js
    │   │   │   ├── link.js
    │   │   │   ├── text.js
    │   │   │   └── todo-count.js
    |   |   |
    │   │   ├── molecules
    │   │   │   ├── item.js
    │   │   │   ├── molecules.md
    │   │   │   └── todo-list.js
    |   |   |
    │   │   ├── organisms
    │   │   │   ├── organisms.md
    │   │   │   ├── todo-footer.js
    │   │   │   ├── todo-header.js
    │   │   │   └── todo-main.js
    |   |   |
    │   │   ├── pages
    │   │   │   ├── error.js
    │   │   │   └── pages.md
    |   |   |
    │   │   └── templates
    │   │       ├── app-todo.js
    │   │       ├── footer.js
    │   │       └── templates.md
    |   |
    │   ├── core
    │   │   ├── node.js
    │   │   ├── router.js
    │   │   └── state.js
    |   |
    │   ├── styles
    │   │   ├── error.css
    │   │   └── index.css
    |   |
    │   ├── app.js
    │   ├── index.html
    │   └── server.js
    |
    ├── .gitignore
    ├── audit.todo
    ├── gitify.sh
    ├── LICENSE
    └── README.md

    9 directories, 32 files


###### [_Table of Contents ⤴️_](#table-of-contents)

## Usage

### [Virtual Node](./src/core/node.js)

The Virtual Node is a class that generates a component, given a 'properties' object as arguments.  
Basically, the properties object would be in this configuration:

```js
  const properties = {
    tag: /* HTML tag name (default: 'div') */ ,
    attrs: {
      // attribute: value
      // ...
    },
    listeners: {
      // event: callback function
      // ...
    },
    children: [
      // VirtualNode || Object || String
      // ...
    ]
  }
```

Calling the `render()` method on an instance of a Virtual Node will **create the element** through the tag field value, then **set attributes and listeners**, then **add all given children** of one of these types:

**virtual node**
```js
  const TodoApp = new VirtualNode({
    tag: "section",
    attrs: {
      class: "todoapp",
    },
    children: [
      todoHeader,
      todoMain,
      todoFooter
    ],
  });
```

**object**

```js
  class TodoHeader extends VirtualNode {
    constructor() {
      super({
        tag: "header",
        attrs: {
          class: "header",
        },
        children: [
          {
            tag: "h1",
            children: ["todos"],
          },
          {
            tag: "input",
            attrs: {
              class: "new-todo",
              placeholder: "What needs to be done?",
              autofocus: "",
            },
            listeners: {
              onchange: event => {
                if (event.target.value.trim() !== "") {
                  todoList.addTodo(event.target.value);
                  event.target.value = "";
                }
              },
            },
          },
        ],
      });
    }
  }
```

**string**

```js
  export default new VirtualNode({
    tag: "footer",
    attrs: {
      class: "info",
    },
    children: [
      {
        tag: "p",
        children: [
          "Double-click to edit  a todo"
        ],
      },
      {
        tag: "p",
        children: [
          "Created by the Todo01   team"
        ],
      },
      {
        tag: "p",
        children: [
          "Part of ",
          new Link ("https://todomvc.com/", "TodoMVC")
        ],
      },
    ],
  });
```

Finally, the VirtualNode class will **returns** the created element that can now be append to any element of the **DOM**.

Additionally, the VirtualNode class has some interesting methods to:

**Select** an element from a virtual node's children using its index.

```js
  select(index) {
      let child = this.children[index]

      if (!child) {
        return
      }

      if (!(child instanceof VirtualNode) && typeof child !== 'string') {
        child = new VirtualNode(child)
      }

      return child
  }
```

**Add** a node to the current node by appending its element to the current node's element or pushing its node to the current node's children.

```js
  add(child) {
    if (!this.elem) {
      this.children.push(child);
      return
    }
    
    if (typeof child === 'string') {
      this.elem.textContent += child;
      return
    }
    
    if (!(child instanceof VirtualNode)) {
      child = new VirtualNode(child)
    }
            
    this.elem.appendChild(child.elem || child.render())
  }

```

**Replace** the node content by removing the entire content and append the given element using the `add()` method or reallocating the current node's children with the new children.

```js
  replace(...children) {
    if (this.elem) {
      this.elem.innerHTML = '';
      children.forEach(child => this.add(child));
      return
    }
    
    this.children = [...newChild];
  }

```


### [State](./src/core/state.js)

The State of the application is set using an object that can contain any sort of data. The power of the state manager resides in the facts that it is the **ONE** source of truth for the entire application.  
First, after being importing, the **State** class is initially set with all data of the application that can be changed by the components logic using the `set()` method.  

```js
  todoState.set({
    todos: [],
    filter: "all",
    counter: {
      active: 0,
      completed: 0,
    }
  });
```

The `subscribe()` method will basically add any **funtion**, **method** or **callback** that needs to update one or more elements of the application.

```js
  todoState.subscribe(todoMain.display.bind(todoMain));
  todoState.subscribe(todoFooter.display.bind(todoFooter));
  todoState.subscribe(todoList.display.bind(todoList));
  todoState.subscribe(clearCompleted.display.bind(clearCompleted));
  todoState.subscribe(todoCount.refresh.bind(todoCount));
```

Instead of changing an element directly, the modifications will be done in the State.    

```js
    todoState.set({
      todos: todoState.current.todos.filter(todo => !todo.state.completed),
      counter: {
        ...todoState.current.counter,
        completed: 0,
      },
    });
```

The `set()` method contains a private method (`#notify()`) that will call all the subscribed functions, which will update all elements without needing to refresh the entire page/template.

```js
  notify() {
    this.subscribers.forEach(callback => callback(this.current));
  }
```

Optionally, the `set()` method can take a callback as an argument for more complex operations.

### [Router](./src/core/router.js)

The Router as the name implies is supposed to in conjunction with the **State** manager in order to determine which components will be rendered given the current URI of the address.  
Once the router instance is created, the routes are registered using the `add()` method that takes the endpoint of the URL and the handler that basically apply the rendering of the allowed components.

```js
  const router = new Router()
  router.add("/", () => {
    todoState.set({ filter: "all" });
  })

  router.add("/active", () => {
    todoState.set({ filter: "active" });
  });

  router.add("/completed", () => {
    todoState.set({ filter: "completed" });
  });
```

Whenever the address changes, the router get the resulting URL and change the state of the application so it can take care of the rest.  
The URL is supposed to be a hash link so it won't redirect to a different page while avoiding page reload.

###### [_Table of Contents ⤴️_](#table-of-contents)

## Aknowledgements

### Contributors

[![fakeita](https://img.shields.io/badge/Zone01-fakeita-magenta)](http://learn.zone01dakar.sn/git/fakeita)
[![aliouniang](https://img.shields.io/badge/Zone01-aliouniang-yellow)](http://learn.zone01dakar.sn/git/aliouniang)
[![mamadbah](https://img.shields.io/badge/Zone01-mamadbah-yellow)](http://learn.zone01dakar.sn/git/mamadbah)
[![jefaye](https://img.shields.io/badge/Zone01-jefaye-yellow)](http://learn.zone01dakar.sn/git/jefaye)

### Peers

[![eibounda](https://img.shields.io/badge/Zone01-eibounda-blue)](http://learn.zone01dakar.sn/git/eibounda)
[![babacandiaye](https://img.shields.io/badge/Zone01-babacandiaye-blue)](http://learn.zone01dakar.sn/git/babacandiaye)
[![mbadiao](https://img.shields.io/badge/Zone01-mbadiao-blue)](http://learn.zone01dakar.sn/git/mbadiao)

### Testers

[![moustapndiaye](https://img.shields.io/badge/Zone01-moustapndiaye-red)](http://learn.zone01dakar.sn/git/moustapndiaye)
[![mthiaw](https://img.shields.io/badge/Zone01-mthiaw-red)](http://learn.zone01dakar.sn/git/mthiaw)

### Auditors

[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)

###### [_Table of Contents ⤴️_](#table-of-contents)

## Sources

[![YOUTUBE](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/)
[![MEDIUM](https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@prathiba2796/react-native-best-practices-for-organizing-code-with-atomic-folder-structure-131858653eb1)

###### [_Table of Contents ⤴️_](#table-of-contents)

## License

[![MIT License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)