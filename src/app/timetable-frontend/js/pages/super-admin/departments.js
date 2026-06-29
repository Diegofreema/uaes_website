import { departmentService } from '../../services/department.service.js';
import { facultyService } from '../../services/faculty.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';

let tableComponent;
let faculties = [];

export async function initDepartmentsPage() {
  tableComponent = null;
  faculties = [];

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Department Management</h1>
                <button id="add-department-btn" class="btn btn-primary">Add Department</button>
            </div>
            <div id="departments-table"></div>
        </div>
    `;

  document
    .getElementById('add-department-btn')
    .addEventListener('click', () => showDepartmentForm());

  await loadFaculties();
  await loadDepartments();
}

async function loadFaculties() {
  try {
    const response = await facultyService.getAll();
    faculties = response.data || [];
  } catch (error) {
    console.error('Failed to load faculties:', error);
  }
}

async function loadDepartments() {
  try {
    const tableContainer = document.getElementById('departments-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'name', label: 'Department Name' },
          { field: 'code', label: 'Code' },
          {
            field: 'faculty',
            label: 'Faculty',
            format: (val) => val?.name || 'N/A',
          },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (dept) => showDepartmentForm(dept),
        onDelete: (dept) => deleteDepartment(dept),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await departmentService.getAll();
    const departments = response.data || [];

    tableComponent.updateData(departments);
  } catch (error) {
    helpers.showToast('Failed to load departments', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showDepartmentForm(department = null) {
  const isEdit = !!department;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'select',
        name: 'faculty_id',
        label: 'Faculty',
        required: true,
        options: faculties.map((f) => ({ value: f.id, label: f.name })),
      },
      {
        type: 'text',
        name: 'name',
        label: 'Department Name',
        required: true,
        placeholder: 'Department of Computer Science',
      },
      {
        type: 'text',
        name: 'code',
        label: 'Code',
        required: true,
        placeholder: 'CSC',
      },
    ],
    submitText: isEdit ? 'Update Department' : 'Create Department',
    initialData: department || {},
    validationRules: {
      faculty_id: [(v) => validators.required(v, 'Faculty')],
      name: [(v) => validators.required(v, 'Department name')],
      code: [(v) => validators.required(v, 'Code')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await departmentService.update(department.id, data);
          helpers.showToast('Department updated successfully', 'success');
        } else {
          await departmentService.create(data);
          helpers.showToast('Department created successfully', 'success');
        }
        modal.close();
        await loadDepartments();
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Department' : 'Add Department',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteDepartment(department) {
  if (
    !(await Modal.confirm(
      'Delete Department',
      `Are you sure you want to delete "${department.name}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await departmentService.delete(department.id);
    helpers.showToast('Department deleted successfully', 'success');
    await loadDepartments();
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
