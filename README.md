# mini-framework

# Table of Contents

- [**Description**](#description)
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

## Description

_GEDOM_ is a framework-like tool that is meant to be used in any web application to simplify **DOM Manipulation**. It uses the concept of **DOM Abstraction** to create web components without having to use all those DOM methods. As an example, _GEDOM_ will be use to create a basic [**TodoMVC**](https://todomvc.com/) web application.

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

    |
    +--- src/
    |     |
    |     +-- components/
    |     |       + input.js
    |     |       + item.js
    |     |       + list.js
    |     |
    |     +-- core/
    |     |       + node.js
    |     |
    |     + app.js
    |     + index.html
    |     + styles.css
    |
    + .gitignore
    + audit.todo
    + gitify.sh
    + LICENSE
    + README.md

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
      // Virtual Node || Properties object
      // ...
    ]
  }
```

Calling the **render()** method on an instance of a Virtual Node will **create the element** through the tag field value, then **set attributes, content and listeners**, then **add all given children** and finally **return** the created element that can now be append to any element of the **DOM**.

###### [_Table of Contents ⤴️_](#table-of-contents)

## Aknowledgements

### Contributors

[![fakeita](https://img.shields.io/badge/Zone01-fakeita-yellow)](http://learn.zone01dakar.sn/git/fakeita)
[![aliouniang](https://img.shields.io/badge/Zone01-aliouniang-yellow)](http://learn.zone01dakar.sn/git/aliouniang)
[![mamadbah](https://img.shields.io/badge/Zone01-mamadbah-yellow)](http://learn.zone01dakar.sn/git/mamadbah)
[![jefaye](https://img.shields.io/badge/Zone01-jefaye-yellow)](http://learn.zone01dakar.sn/git/jefaye)

### Peers

[![eibounda](https://img.shields.io/badge/Zone01-eibounda-blue)](http://learn.zone01dakar.sn/git/eibounda)

### Testers

[![](https://img.shields.io/badge/Zone01-red)](http://learn.zone01dakar.sn/git/)

### Auditors

[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)
[![](https://img.shields.io/badge/Zone01-green)](http://learn.zone01dakar.sn/git/)

###### [_Table of Contents ⤴️_](#table-of-contents)

## Sources

[![MEDIUM](https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@prathiba2796/react-native-best-practices-for-organizing-code-with-atomic-folder-structure-131858653eb1)

###### [_Table of Contents ⤴️_](#table-of-contents)

## License
