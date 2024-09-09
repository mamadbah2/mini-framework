const MAIN = document.querySelector('main')

export default class Page {
  constructor() {
    this.components = [];
  }

  setComponents(components) {
    this.components = components;
  }

  handleStateChange(newState) {
    newState.render();
  }

  render() {
    MAIN.innerHTML = '';
    this.components.forEach(component => {
      MAIN.append(component.render());
    });
  }
}
