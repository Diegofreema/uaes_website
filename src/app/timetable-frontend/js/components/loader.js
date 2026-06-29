import { BaseComponent } from './base-component.js';

// Loader Component
export class Loader extends BaseComponent {
  constructor(container, message = 'Loading...') {
    super(container);
    this.message = message;
  }

  render() {
    const html = `
            <div class="loader-container">
                <div class="loader"></div>
                <p class="loader-message">${this.message}</p>
            </div>
        `;
    this.setHTML(html);
  }

  static show(container, message) {
    const loader = new Loader(container, message);
    loader.mount();
    return loader;
  }
}
