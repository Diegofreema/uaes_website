// Base Component Class
export class BaseComponent {
  constructor(container) {
    this.container = container;
    this.subscriptions = [];
  }

  // Render the component
  render() {
    throw new Error('Render method must be implemented');
  }

  // Mount component to DOM
  mount() {
    this.render();
    this.afterMount();
  }

  // Lifecycle hook after mount
  afterMount() {
    // Override in subclass if needed
  }

  // Unmount and cleanup
  unmount() {
    this.beforeUnmount();
    this.subscriptions.forEach((unsubscribe) => unsubscribe());
    this.subscriptions = [];
    if (this.container) {
      this.container.innerHTML = '';
    }
  }

  // Lifecycle hook before unmount
  beforeUnmount() {
    // Override in subclass if needed
  }

  // Update component
  update() {
    this.render();
  }

  // Create element helper
  createElement(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);

    Object.keys(attributes).forEach((key) => {
      if (key === 'className') {
        element.className = attributes[key];
      } else if (key === 'dataset') {
        Object.keys(attributes[key]).forEach((dataKey) => {
          element.dataset[dataKey] = attributes[key][dataKey];
        });
      } else if (key.startsWith('on')) {
        const event = key.substring(2).toLowerCase();
        element.addEventListener(event, attributes[key]);
      } else {
        element.setAttribute(key, attributes[key]);
      }
    });

    children.forEach((child) => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else if (child instanceof Node) {
        element.appendChild(child);
      }
    });

    return element;
  }

  // Set HTML content
  setHTML(html) {
    if (this.container) {
      this.container.innerHTML = html;
    }
  }
}
