export default class Router {
  constructor() {
    this.routes = {};
    window.onhashchange = this.navigate.bind(this);
  }

  add(route, handler) {
    this.routes[route] = handler;
  }

  navigate() {
    this.currentRoute = window.location.hash.slice(1) || '/';
    this.#handle(this.currentRoute);
  }

  #handle(route) {
    this.routes[route]
      ? this.routes[route]()
      : console.error("404 - Not Found");
  }
}
