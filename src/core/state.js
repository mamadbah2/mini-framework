export default class StateManager {
    constructor(initialState) {
      this.state = initialState || {};
      this.subscribers = [];
    }
  
    getState() {
      return this.state;
    }
  
    setState(newState, callback = () => {}) {
      this.state = newState;
      this.notifySubscribers();
      callback()
    }
  
    subscribe(callback) {
      this.subscribers.push(callback);
    }

    unsubscribe(callback) {
      this.subscribers = this.subscribers.filter(subscriber => subscriber !== callback);
    }
  
    notifySubscribers() {
      this.subscribers.forEach(callback => callback(this.state));
    }
  }