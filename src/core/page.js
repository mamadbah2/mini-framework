import state from './state.js';

class Page {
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
    document.querySelector('body').innerHTML = '';
    this.components.forEach(component => {
      document.querySelector('body').append(component.render());
    });
  }
}

export { Page };