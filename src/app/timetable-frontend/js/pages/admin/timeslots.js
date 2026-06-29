import { timeSlotService } from '../../services/timeslot.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';
import { config } from '../../config.js';

const PER_PAGE = 10;
let tableComponent;
let currentPage = 1;

export async function initTimeslotsPage() {
  // Reset so a fresh Table instance is bound to the new DOM on every page visit
  tableComponent = null;
  currentPage = 1;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Time Slot Management</h1>
                <button id="add-slot-btn" class="btn btn-primary">Add Time Slot</button>
            </div>
            <div id="timeslots-table"></div>
        </div>
    `;

  document
    .getElementById('add-slot-btn')
    .addEventListener('click', () => showTimeSlotForm());

  await loadTimeSlots();
}

async function loadTimeSlots(page = currentPage) {
  currentPage = page;
  try {
    const tableContainer = document.getElementById('timeslots-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'day', label: 'Day' },
          { field: 'start_time', label: 'Start Time' },
          { field: 'end_time', label: 'End Time' },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (slot) => showTimeSlotForm(slot),
        onDelete: (slot) => deleteTimeSlot(slot),
        onPageChange: (newPage) => loadTimeSlots(newPage),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await timeSlotService.getAll(page, PER_PAGE);
    const slots = response.data || [];
    const { total, totalPages, perPage } = response;

    tableComponent.updateData(slots);
    tableComponent.updatePagination({ page, totalPages, total, perPage });
  } catch (error) {
    helpers.showToast('Failed to load time slots', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showTimeSlotForm(slot = null) {
  const isEdit = !!slot;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'select',
        name: 'day',
        label: 'Day',
        required: true,
        options: config.DAYS.map((day) => ({ value: day, label: day })),
      },
      { type: 'time', name: 'start_time', label: 'Start Time', required: true },
      { type: 'time', name: 'end_time', label: 'End Time', required: true },
    ],
    submitText: isEdit ? 'Update Time Slot' : 'Create Time Slot',
    initialData: slot || {},
    validationRules: {
      day: [(v) => validators.required(v, 'Day')],
      start_time: [(v) => validators.required(v, 'Start time')],
      end_time: [(v) => validators.required(v, 'End time')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await timeSlotService.update(slot.id, data);
          helpers.showToast('Time slot updated successfully', 'success');
        } else {
          await timeSlotService.create(data);
          helpers.showToast('Time slot created successfully', 'success');
        }
        modal.close();
        await loadTimeSlots(currentPage);
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Time Slot' : 'Add Time Slot',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteTimeSlot(slot) {
  if (
    !(await Modal.confirm(
      'Delete Time Slot',
      `Are you sure you want to delete this time slot (${slot.day} ${slot.start_time}-${slot.end_time})?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await timeSlotService.delete(slot.id);
    helpers.showToast('Time slot deleted successfully', 'success');
    await loadTimeSlots(currentPage);
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
