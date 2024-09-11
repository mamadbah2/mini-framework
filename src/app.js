import Router from "./core/router.js";
import State from "./core/state.js";
import TodoApp from "./components/app-todo.js";
import Footer from "./components/footer.js";
import todoList from "./components/molecules/todo-list.js";

//----------------------------------------------------------------

// Set the state management of the application
// and subscribe initial callbacks.
const todoState = new State({
  todos: [],
  filter: "all",
  counter: 0
});
todoState.subscribe(todoList.display.bind(todoList));

//----------------------------------------------------------------

// Set the routes of the application with
// their respective associated handlers.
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

//----------------------------------------------------------------

// Render the initial Page with all components.
document.body.append(
   TodoApp.render(),
   Footer.render()
);

export default todoState
