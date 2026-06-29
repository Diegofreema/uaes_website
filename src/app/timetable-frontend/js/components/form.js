import { BaseComponent } from './base-component.js';
import { validateForm } from '../utils/validators.js';

// Form Component
export class Form extends BaseComponent {
  constructor(container, options = {}) {
    super(container);
    this.fields = options.fields || [];
    this.submitText = options.submitText || 'Submit';
    this.onSubmit = options.onSubmit || (() => {});
    this.validationRules = options.validationRules || {};
    this.initialData = options.initialData || {};
  }

  render() {
    const html = `
            <form class="form" id="dynamic-form">
                ${this.renderFields()}
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary">${this.submitText}</button>
                </div>
            </form>
        `;

    this.setHTML(html);
    this.attachEventListeners();
  }

  renderFields() {
    return this.fields
      .map((field) => {
        const value = this.initialData[field.name] || field.defaultValue || '';

        switch (field.type) {
          case 'text':
          case 'email':
          case 'password':
          case 'number':
          case 'time':
            return this.renderInputField(field, value);
          case 'textarea':
            return this.renderTextareaField(field, value);
          case 'select':
            return this.renderSelectField(field, value);
          default:
            return '';
        }
      })
      .join('');
  }

  renderInputField(field, value) {
    return `
            <div class="form-group">
                <label for="${field.name}" class="form-label">
                    ${field.label}${field.required ? ' *' : ''}
                </label>
                <input
                    type="${field.type}"
                    id="${field.name}"
                    name="${field.name}"
                    class="form-input"
                    value="${value}"
                    ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}
                    ${field.required ? 'required' : ''}
                    ${field.min !== undefined ? `min="${field.min}"` : ''}
                    ${field.max !== undefined ? `max="${field.max}"` : ''}
                />
                <span class="form-error" id="${field.name}-error"></span>
            </div>
        `;
  }

  renderTextareaField(field, value) {
    return `
            <div class="form-group">
                <label for="${field.name}" class="form-label">
                    ${field.label}${field.required ? ' *' : ''}
                </label>
                <textarea
                    id="${field.name}"
                    name="${field.name}"
                    class="form-input"
                    rows="${field.rows || 4}"
                    ${field.placeholder ? `placeholder="${field.placeholder}"` : ''}
                    ${field.required ? 'required' : ''}
                >${value}</textarea>
                <span class="form-error" id="${field.name}-error"></span>
            </div>
        `;
  }

  renderSelectField(field, value) {
    return `
            <div class="form-group">
                <label for="${field.name}" class="form-label">
                    ${field.label}${field.required ? ' *' : ''}
                </label>
                <select
                    id="${field.name}"
                    name="${field.name}"
                    class="form-input"
                    ${field.required ? 'required' : ''}
                >
                    <option value="">Select ${field.label}</option>
                    ${field.options
                      .map(
                        (opt) => `
                        <option value="${opt.value}" ${opt.value == value ? 'selected' : ''}>
                            ${opt.label}
                        </option>
                    `,
                      )
                      .join('')}
                </select>
                <span class="form-error" id="${field.name}-error"></span>
            </div>
        `;
  }

  attachEventListeners() {
    const form = this.container.querySelector('#dynamic-form');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Clear previous errors
      this.clearErrors();

      // Validate
      if (Object.keys(this.validationRules).length > 0) {
        const validation = validateForm(data, this.validationRules);
        if (!validation.isValid) {
          this.showErrors(validation.errors);
          return;
        }
      }

      // Set loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      // Submit
      try {
        await this.onSubmit(data);
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  clearErrors() {
    this.container.querySelectorAll('.form-error').forEach((el) => {
      el.textContent = '';
    });
    this.container.querySelectorAll('.form-input').forEach((el) => {
      el.classList.remove('error');
    });
  }

  showErrors(errors) {
    Object.keys(errors).forEach((field) => {
      const errorEl = this.container.querySelector(`#${field}-error`);
      const inputEl = this.container.querySelector(`[name="${field}"]`);

      if (errorEl) {
        errorEl.textContent = errors[field];
      }
      if (inputEl) {
        inputEl.classList.add('error');
      }
    });
  }

  reset() {
    const form = this.container.querySelector('#dynamic-form');
    if (form) {
      form.reset();
      this.clearErrors();
    }
  }
}
