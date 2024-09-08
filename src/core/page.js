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
    document.body.innerHTML = '';
    this.components.forEach(component => {
      document.body.append(component.render());
    });
  }
}
