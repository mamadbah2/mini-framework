import Router from "./core/router.js";
import State from "../core/state.js";
import Footer from "./components/footer.js";
import TodoApp from "./components/todoapp.js";
import todoList from "./components/todo-list.js";

const todoState = new State({
  todos: [],
  filter: "all",
});
todoState.subscribe(todoList.display.bind(todoList));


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

document.body.append(
   TodoApp.render(),
   Footer.render()
);

export default todoState

// const allLink = new Link('All', '#', router);
// const activeLink = new Link('Active', '#/active', router);
// const completedLink = new Link('Completed', '#/completed', router);

// router.add("/", () => {
//   // const homePage = new Page()
//   // homePage.setComponents([...todoList.showAll(),allLink, activeLink, completedLink]);
//   // homePage.render();
//   // todoList.render()
// });

// router.add('/active', () => {
//    const activePage = new Page()
//    activePage.setComponents([...todoList.showTodos('active'), allLink,activeLink, completedLink]);
//    activePage.render();
// });

// router.add('/completed', () => {
//    const completedPage = new Page()
//    completedPage.setComponents([...todoList.showTodos('completed'), allLink, activeLink, completedLink]);
//    completedPage.render();
// });

// // Initial route
// router.handleRoute(window.location.pathname);

// // Attach the navigate function to links
// // after implementing state management
// /* document.querySelectorAll('a').forEach(link => {
//   link.addEventListener('click', (event) => {
//     router.navigate(event, link.getAttribute('href'));
//   });
// }); */

// export { router };