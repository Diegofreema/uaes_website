import { venueService } from '../../services/venue.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';

const PER_PAGE = 10;
let tableComponent;
let currentPage = 1;

export async function initVenuesPage() {
  tableComponent = null;
  currentPage = 1;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Venue Management</h1>
                <button id="add-venue-btn" class="btn btn-primary">Add Venue</button>
            </div>
            <div id="venues-table"></div>
        </div>
    `;

  document
    .getElementById('add-venue-btn')
    .addEventListener('click', () => showVenueForm());

  await loadVenues();
}

async function loadVenues(page = currentPage) {
  currentPage = page;
  try {
    const tableContainer = document.getElementById('venues-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'name', label: 'Name' },
          { field: 'code', label: 'Code' },
          { field: 'capacity', label: 'Capacity' },
          { field: 'type', label: 'Type' },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (venue) => showVenueForm(venue),
        onDelete: (venue) => deleteVenue(venue),
        onPageChange: (newPage) => loadVenues(newPage),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await venueService.getAll(page, PER_PAGE);
    const venues = response.data || [];
    const { total, totalPages, perPage } = response;

    tableComponent.updateData(venues);
    tableComponent.updatePagination({ page, totalPages, total, perPage });
  } catch (error) {
    helpers.showToast('Failed to load venues', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showVenueForm(venue = null) {
  const isEdit = !!venue;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'text',
        name: 'name',
        label: 'Venue Name',
        required: true,
        placeholder: 'Main Lecture Hall',
      },
      {
        type: 'text',
        name: 'code',
        label: 'Code',
        required: true,
        placeholder: 'LH101',
      },
      {
        type: 'number',
        name: 'capacity',
        label: 'Capacity',
        required: true,
        min: 1,
      },
      {
        type: 'select',
        name: 'type',
        label: 'Type',
        required: true,
        options: [
          { value: '', label: 'Select Type' },
          { value: 'Classroom', label: 'Classroom' },
          { value: 'Lab', label: 'Lab' },
          { value: 'Lecture Hall', label: 'Lecture Hall' },
          { value: 'Auditorium', label: 'Auditorium' },
          { value: 'Workshop', label: 'Workshop' },
        ],
      },
    ],
    submitText: isEdit ? 'Update Venue' : 'Create Venue',
    initialData: venue || {},
    validationRules: {
      name: [(v) => validators.required(v, 'Venue name')],
      code: [(v) => validators.required(v, 'Code')],
      capacity: [
        (v) => validators.required(v, 'Capacity'),
        (v) => validators.number(v, 'Capacity'),
        (v) => validators.min(v, 1, 'Capacity'),
      ],
      type: [(v) => validators.required(v, 'Type')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await venueService.update(venue.id, data);
          helpers.showToast('Venue updated successfully', 'success');
        } else {
          await venueService.create(data);
          helpers.showToast('Venue created successfully', 'success');
        }
        modal.close();
        await loadVenues(currentPage);
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Venue' : 'Add Venue',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  // Re-mount form in modal
  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteVenue(venue) {
  if (
    !(await Modal.confirm(
      'Delete Venue',
      `Are you sure you want to delete "${venue.name}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await venueService.delete(venue.id);
    helpers.showToast('Venue deleted successfully', 'success');
    await loadVenues(currentPage);
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
