import { BaseComponent } from './base-component.js';

// Modal Component
export class Modal extends BaseComponent {
  constructor(container, options = {}) {
    super(container);
    this.title = options.title || '';
    this.content = options.content || '';
    this.onClose = options.onClose || (() => {});
    this.size = options.size || 'md'; // sm, md, lg
  }

  render() {
    const html = `
            <div class="modal-overlay" id="modal-overlay">
                <div class="modal modal-${this.size}">
                    <div class="modal-header">
                        <h3 class="modal-title">${this.title}</h3>
                        <button class="modal-close" id="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${this.content}
                    </div>
                </div>
            </div>
        `;

    this.setHTML(html);
    this.attachEventListeners();
  }

  attachEventListeners() {
    const overlay = this.container.querySelector('#modal-overlay');
    const closeBtn = this.container.querySelector('#modal-close');

    closeBtn?.addEventListener('click', () => this.close());
    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.close();
      }
    });

    // ESC key to close
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        this.close();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);
  }

  close() {
    this.onClose();
    this.unmount();
  }

  setContent(content) {
    const body = this.container.querySelector('.modal-body');
    if (body) {
      body.innerHTML = content;
    }
  }

  static show(title, content, options = {}) {
    const container = document.createElement('div');
    document.body.appendChild(container);

    const modal = new Modal(container, {
      title,
      content,
      ...options,
      onClose: () => {
        if (options.onClose) options.onClose();
        container.remove();
      },
    });

    modal.mount();
    return modal;
  }

  static confirm(title, content, options = {}) {
    return new Promise((resolve) => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const confirmBtnText = options.confirmText || 'Confirm';
      const cancelBtnText = options.cancelText || 'Cancel';
      const confirmBtnClass = options.confirmClass || 'btn-primary';

      const modalContent = `
        <div class="confirm-content">
          <p>${content}</p>
        </div>
        <div class="form-actions" style="margin-top: 2rem; border-top: none; padding-top: 0;">
          <button type="button" class="btn btn-secondary" id="confirm-cancel">${cancelBtnText}</button>
          <button type="button" class="btn ${confirmBtnClass}" id="confirm-ok">${confirmBtnText}</button>
        </div>
      `;

      const modal = new Modal(container, {
        title,
        content: modalContent,
        size: 'sm',
        onClose: () => {
          container.remove();
          resolve(false);
        },
      });

      modal.mount();

      const okBtn = container.querySelector('#confirm-ok');
      const cancelBtn = container.querySelector('#confirm-cancel');

      okBtn?.addEventListener('click', () => {
        resolve(true);
        modal.close();
      });

      cancelBtn?.addEventListener('click', () => {
        resolve(false);
        modal.close();
      });
    });
  }
}
