class Router {
  constructor() {
    this.routes = {};
    window.onpopstate = () => {
      this.handleRoute(window.location.pathname);
    };
  }

  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  navigate(event, path) {
    if (event) event.preventDefault();
    window.history.pushState({}, path, window.location.origin + path);
    this.handleRoute(path);
  }

  handleRoute(path) {
    if (this.routes[path]) {
      this.routes[path]();
    } else {
      console.error(`No route found for path: ${path}`);
    }
  }
}

const router = new Router();

export {router};