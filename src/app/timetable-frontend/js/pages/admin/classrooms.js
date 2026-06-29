import { classroomService } from '../../services/classroom.service.js';
import { departmentService } from '../../services/department.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';
import { config } from '../../config.js';

const PER_PAGE = 10;
let tableComponent;
let departments = [];
let currentPage = 1;

export async function initClassroomsPage() {
  tableComponent = null;
  departments = [];
  currentPage = 1;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Classroom Management</h1>
                <button id="add-classroom-btn" class="btn btn-primary">Add Classroom</button>
            </div>
            <div id="classrooms-table"></div>
        </div>
    `;

  document
    .getElementById('add-classroom-btn')
    .addEventListener('click', () => showClassroomForm());

  await loadDepartments();
  await loadClassrooms();
}

async function loadDepartments() {
  try {
    const response = await departmentService.getAll();
    departments = response.data || [];
  } catch (error) {
    console.error('Failed to load departments:', error);
  }
}

async function loadClassrooms(page = currentPage) {
  currentPage = page;
  try {
    const tableContainer = document.getElementById('classrooms-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'name', label: 'Name' },
          { field: 'code', label: 'Code' },
          {
            field: 'department',
            label: 'Department',
            format: (val) => val?.name || 'N/A',
          },
          { field: 'level', label: 'Level' },
          { field: 'semester', label: 'Semester' },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (classroom) => showClassroomForm(classroom),
        onDelete: (classroom) => deleteClassroom(classroom),
        onPageChange: (newPage) => loadClassrooms(newPage),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await classroomService.getAll(page, PER_PAGE);
    const classrooms = response.data || [];
    const { total, totalPages, perPage } = response;

    tableComponent.updateData(classrooms);
    tableComponent.updatePagination({ page, totalPages, total, perPage });
  } catch (error) {
    helpers.showToast('Failed to load classrooms', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showClassroomForm(classroom = null) {
  const isEdit = !!classroom;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'select',
        name: 'department_id',
        label: 'Department',
        required: true,
        options: departments.map((d) => ({ value: d.id, label: d.name })),
      },
      {
        type: 'text',
        name: 'name',
        label: 'Class Name',
        required: true,
        placeholder: 'Year 1 Computer Science',
      },
      {
        type: 'text',
        name: 'code',
        label: 'Code',
        required: true,
        placeholder: 'CS-Y1',
      },
      {
        type: 'select',
        name: 'level',
        label: 'Level',
        required: true,
        options: config.LEVELS.map((l) => ({ value: l, label: l })),
      },
      {
        type: 'select',
        name: 'semester',
        label: 'Semester',
        required: true,
        options: config.SEMESTERS.map((s) => ({
          value: s,
          label: `Semester ${s}`,
        })),
      },
    ],
    submitText: isEdit ? 'Update Classroom' : 'Create Classroom',
    initialData: classroom || {},
    validationRules: {
      department_id: [(v) => validators.required(v, 'Department')],
      name: [(v) => validators.required(v, 'Class name')],
      code: [(v) => validators.required(v, 'Code')],
      level: [(v) => validators.required(v, 'Level')],
      semester: [(v) => validators.required(v, 'Semester')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await classroomService.update(classroom.id, data);
          helpers.showToast('Classroom updated successfully', 'success');
        } else {
          await classroomService.create(data);
          helpers.showToast('Classroom created successfully', 'success');
        }
        modal.close();
        await loadClassrooms(currentPage);
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Classroom' : 'Add Classroom',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteClassroom(classroom) {
  if (
    !(await Modal.confirm(
      'Delete Classroom',
      `Are you sure you want to delete "${classroom.name}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await classroomService.delete(classroom.id);
    helpers.showToast('Classroom deleted successfully', 'success');
    await loadClassrooms(currentPage);
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
