export class Page {
    constructor(components) {
      this.components = components;
    }
  
    render() {
      console.log('document :>> ', document);
      document.querySelector('body').innerHTML = '';
      this.components.forEach(component => {
        document.querySelector('body').append(component.render());
      });
    }
  }