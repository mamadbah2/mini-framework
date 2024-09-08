export default class StateManager {
    constructor() {
      this.state = {};
      this.listeners = [];
    }
  
    getState() {
      return this.state;
    }
  
    setState(newState) {
      this.state = { ...this.state, ...newState };
      this.notifyListeners();
    }
  
    subscribe(listener) {
      this.listeners.push(listener);
    }
  
    notifyListeners() {
      this.listeners.forEach(listener => listener(this.state));
    }
  }
  
  // export default new StateManager();