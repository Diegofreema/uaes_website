// Global State Management
class State {
  constructor() {
    this.listeners = {};
    this.state = {
      user: null,
      token: null,
      currentRoute: null,
      isLoading: false,
      error: null,
    };
  }

  get(key) {
    return this.state[key];
  }

  set(key, value) {
    this.state[key] = value;
    this.notify(key);
  }

  update(updates) {
    Object.keys(updates).forEach((key) => {
      this.state[key] = updates[key];
      this.notify(key);
    });
  }

  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);

    // Return unsubscribe function
    return () => {
      this.listeners[key] = this.listeners[key].filter((cb) => cb !== callback);
    };
  }

  notify(key) {
    if (this.listeners[key]) {
      this.listeners[key].forEach((callback) => callback(this.state[key]));
    }
  }

  reset() {
    this.state = {
      user: null,
      token: null,
      currentRoute: null,
      isLoading: false,
      error: null,
    };
    Object.keys(this.listeners).forEach((key) => this.notify(key));
  }
}

export const state = new State();
