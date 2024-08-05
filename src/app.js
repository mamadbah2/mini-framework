import { todoList } from './components/list.js';
import { todoInput } from './components/input.js';

document.body.append(
   todoInput.render(),
   todoList.render()
);
