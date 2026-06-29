import { BaseComponent } from './base-component.js';
import { formatters } from '../utils/formatters.js';

// Table Component
export class Table extends BaseComponent {
  constructor(container, options = {}) {
    super(container);
    this.columns = options.columns || [];
    this.data = options.data || [];
    this.actions = options.actions || [];
    this.onEdit = options.onEdit;
    this.onDelete = options.onDelete;
    this.onView = options.onView;
    this.onPageChange = options.onPageChange || null;
    this.pagination = null; // { page, totalPages, total, perPage }
  }

  render() {
    const html = `
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            ${this.renderHeaders()}
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderRows()}
                    </tbody>
                </table>
                ${this.pagination ? this.renderPagination() : ''}
            </div>
        `;

    this.setHTML(html);
    this.attachEventListeners();
  }

  renderHeaders() {
    let headers = this.columns.map((col) => `<th>${col.label}</th>`).join('');
    if (this.actions.length > 0) {
      headers += '<th>Actions</th>';
    }
    return headers;
  }

  renderRows() {
    if (this.data.length === 0) {
      return `
                <tr>
                    <td colspan="${this.columns.length + (this.actions.length > 0 ? 1 : 0)}" class="text-center">
                        No data available
                    </td>
                </tr>
            `;
    }

    return this.data
      .map(
        (row) => `
            <tr>
                ${this.renderRowCells(row)}
            </tr>
        `,
      )
      .join('');
  }

  renderRowCells(row) {
    let cells = this.columns
      .map((col) => {
        let value = row[col.field];

        if (col.format) {
          value = col.format(value, row);
        }

        return `<td>${value !== null && value !== undefined ? value : '-'}</td>`;
      })
      .join('');

    if (this.actions.length > 0) {
      cells += `<td>${this.renderActions(row)}</td>`;
    }

    return cells;
  }

  renderActions(row) {
    return this.actions
      .filter((action) => !action.visible || action.visible(row))
      .map((action) => {
        const icon = action.icon || action.name;
        const className = action.className || 'btn-sm';
        return `
                <button class="btn ${className}" data-action="${action.name}" data-id="${row.id}">
                    ${icon}
                </button>
            `;
      })
      .join(' ');
  }

  renderPagination() {
    const { page, totalPages, total, perPage } = this.pagination;
    if (!totalPages || totalPages <= 1) return '';

    const prevDisabled = page <= 1 ? 'disabled' : '';
    const nextDisabled = page >= totalPages ? 'disabled' : '';

    // Build page number buttons — show up to 5 around current page
    const range = this.getPageRange(page, totalPages);
    const pageButtons = range
      .map((p) => {
        if (p === '...') {
          return `<span class="pagination-ellipsis">…</span>`;
        }
        const active = p === page ? 'active' : '';
        return `<button class="btn pagination-page ${active}" data-page="${p}">${p}</button>`;
      })
      .join('');

    const start = (page - 1) * perPage + 1;
    const end = Math.min(page * perPage, total);

    return `
      <div class="pagination-bar">
        <span class="pagination-info">Showing ${start}–${end} of ${total}</span>
        <div class="pagination-controls">
          <button class="btn btn-sm pagination-prev" data-page="${page - 1}" ${prevDisabled}>&#8592; Prev</button>
          ${pageButtons}
          <button class="btn btn-sm pagination-next" data-page="${page + 1}" ${nextDisabled}>Next &#8594;</button>
        </div>
      </div>
    `;
  }

  getPageRange(current, total) {
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const pages = [];
    if (current <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', total);
    } else if (current >= total - 3) {
      pages.push(1, '...', total - 4, total - 3, total - 2, total - 1, total);
    } else {
      pages.push(1, '...', current - 1, current, current + 1, '...', total);
    }
    return pages;
  }

  attachEventListeners() {
    // Row action buttons
    const actionButtons = this.container.querySelectorAll('[data-action]');
    actionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const row = this.data.find((r) => r.id == id);

        if (action === 'edit' && this.onEdit) {
          this.onEdit(row);
        } else if (action === 'delete' && this.onDelete) {
          this.onDelete(row);
        } else if (action === 'view' && this.onView) {
          this.onView(row);
        }
      });
    });

    // Pagination buttons
    if (this.onPageChange) {
      const pageButtons = this.container.querySelectorAll('[data-page]');
      pageButtons.forEach((btn) => {
        if (btn.disabled) return;
        btn.addEventListener('click', () => {
          const newPage = parseInt(btn.dataset.page, 10);
          if (!isNaN(newPage) && newPage !== this.pagination?.page) {
            this.onPageChange(newPage);
          }
        });
      });
    }
  }

  updateData(newData) {
    this.data = newData;
    this.render();
  }

  updatePagination(meta) {
    // meta shape: { page, totalPages, total, perPage }
    this.pagination = meta || null;
    this.render();
  }

  showLoading() {
    this.isLoading = true;
    const columnCount = this.columns.length + (this.actions.length > 0 ? 1 : 0);
    const html = `
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            ${this.renderHeaders()}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="${columnCount}" class="table-loading">
                                <div class="loader-container">
                                    <div class="loader"></div>
                                    <p class="loader-message">Loading data...</p>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    this.setHTML(html);
  }

  hideLoading() {
    this.isLoading = false;
    this.render();
  }
}
