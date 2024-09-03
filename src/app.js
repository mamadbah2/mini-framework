
import { todoInput } from './components/input.js';
import { Link } from './components/link.js';
import { todoList } from './components/list.js';
import { Page } from './core/page.js';
import { router } from './routing/router.js';

const activeLink = new Link('Active', '/active', router);
const allLink = new Link('All', '/', router);
const completedLink = new Link('Completed', '/completed', router);

router.addRoute('/', () => {
   const homePage = new Page()
   homePage.setComponents([todoInput, ...todoList.showAll(),allLink, activeLink, completedLink]);
   homePage.render();
});

router.addRoute('/active', () => {
   const activePage = new Page()
   activePage.setComponents([todoInput, ...todoList.showTodos('active'), allLink,activeLink, completedLink]);
   activePage.render();
});

router.addRoute('/completed', () => {
   const completedPage = new Page()
   completedPage.setComponents([todoInput, ...todoList.showTodos('completed'), allLink, activeLink, completedLink]);
   completedPage.render();
});


// Initial route
router.handleRoute(window.location.pathname);

// Attacher la fonction navigate aux liens
// Apres implementation du state management
/* document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', (event) => {
    router.navigate(event, link.getAttribute('href'));
  });
}); */

export { router };

