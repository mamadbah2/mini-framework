// import todoInput from './components/input.js';
// import Link from './components/link.js';
import todoList from "./components/todo-list.js";
// import Page from './core/page.js';
import router from "./routing/router.js";
import Footer from "./components/footer.js";
import TodoApp from "./components/todoapp.js";
import StateManager from "../core/state.js";

export default new StateManager({
  todos: [],
  filter: "all",
});

document.body.append(TodoApp.render(), Footer.render());

// const allLink = new Link('All', '#', router);
// const activeLink = new Link('Active', '#/active', router);
// const completedLink = new Link('Completed', '#/completed', router);

router.addRoute("/", () => {
  // const homePage = new Page()
  // homePage.setComponents([...todoList.showAll(),allLink, activeLink, completedLink]);
  // homePage.render();
  // todoList.render()
});

// router.addRoute('/active', () => {
//    const activePage = new Page()
//    activePage.setComponents([...todoList.showTodos('active'), allLink,activeLink, completedLink]);
//    activePage.render();
// });

// router.addRoute('/completed', () => {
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