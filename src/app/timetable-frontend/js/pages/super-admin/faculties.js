import { facultyService } from '../../services/faculty.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';

let tableComponent;

export async function initFacultiesPage() {
  tableComponent = null;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Faculty Management</h1>
                <button id="add-faculty-btn" class="btn btn-primary">Add Faculty</button>
            </div>
            <div id="faculties-table"></div>
        </div>
    `;

  document
    .getElementById('add-faculty-btn')
    .addEventListener('click', () => showFacultyForm());

  await loadFaculties();
}

async function loadFaculties() {
  try {
    const tableContainer = document.getElementById('faculties-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'name', label: 'Faculty Name' },
          { field: 'code', label: 'Code' },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (faculty) => showFacultyForm(faculty),
        onDelete: (faculty) => deleteFaculty(faculty),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await facultyService.getAll();
    const faculties = response.data || [];

    tableComponent.updateData(faculties);
  } catch (error) {
    helpers.showToast('Failed to load faculties', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showFacultyForm(faculty = null) {
  const isEdit = !!faculty;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'text',
        name: 'name',
        label: 'Faculty Name',
        required: true,
        placeholder: 'Faculty of Science',
      },
      {
        type: 'text',
        name: 'code',
        label: 'Code',
        required: true,
        placeholder: 'SCI',
      },
    ],
    submitText: isEdit ? 'Update Faculty' : 'Create Faculty',
    initialData: faculty || {},
    validationRules: {
      name: [(v) => validators.required(v, 'Faculty name')],
      code: [(v) => validators.required(v, 'Code')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await facultyService.update(faculty.id, data);
          helpers.showToast('Faculty updated successfully', 'success');
        } else {
          await facultyService.create(data);
          helpers.showToast('Faculty created successfully', 'success');
        }
        modal.close();
        await loadFaculties();
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Faculty' : 'Add Faculty',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteFaculty(faculty) {
  if (
    !(await Modal.confirm(
      'Delete Faculty',
      `Are you sure you want to delete "${faculty.name}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await facultyService.delete(faculty.id);
    helpers.showToast('Faculty deleted successfully', 'success');
    await loadFaculties();
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
