import { Link } from './components/link.js';
import { homePage } from './pages/home.js';
import { router } from './routing/router.js';

router.addRoute('/', () => {
  homePage.render();
});

router.addRoute('/active', () => {
   homePage.render();
});

router.addRoute('/completed', () => {
   homePage.render();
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

