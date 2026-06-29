import { courseService } from '../../services/course.service.js';
import { departmentService } from '../../services/department.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';
import { config } from '../../config.js';

let tableComponent;
let departments = [];

export async function initCoursesPage() {
  tableComponent = null;
  departments = [];

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Course Management</h1>
                <button id="add-course-btn" class="btn btn-primary">Add Course</button>
            </div>
            <div id="courses-table"></div>
        </div>
    `;

  document
    .getElementById('add-course-btn')
    .addEventListener('click', () => showCourseForm());

  await loadDepartments();
  await loadCourses();
}

async function loadDepartments() {
  try {
    const response = await departmentService.getAll();
    departments = response.data || [];
  } catch (error) {
    console.error('Failed to load departments:', error);
  }
}

async function loadCourses() {
  try {
    const tableContainer = document.getElementById('courses-table');

    if (!tableComponent) {
      tableComponent = new Table(tableContainer, {
        columns: [
          { field: 'code', label: 'Code' },
          { field: 'title', label: 'Title' },
          {
            field: 'department',
            label: 'Department',
            format: (val) => val?.name || 'N/A',
          },
          { field: 'credit_unit', label: 'Credits' },
          { field: 'level', label: 'Level' },
          { field: 'semester', label: 'Semester' },
        ],
        data: [],
        actions: [
          { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
          { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
        ],
        onEdit: (course) => showCourseForm(course),
        onDelete: (course) => deleteCourse(course),
      });
      tableComponent.mount();
    }

    tableComponent.showLoading();

    const response = await courseService.getAll();
    const courses = response.data || [];

    tableComponent.updateData(courses);
  } catch (error) {
    helpers.showToast('Failed to load courses', 'error');
    if (tableComponent) {
      tableComponent.hideLoading();
    }
  }
}

function showCourseForm(course = null) {
  const isEdit = !!course;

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
        name: 'code',
        label: 'Course Code',
        required: true,
        placeholder: 'CSC101',
      },
      {
        type: 'text',
        name: 'title',
        label: 'Course Title',
        required: true,
        placeholder: 'Introduction to Programming',
      },
      {
        type: 'number',
        name: 'credit_unit',
        label: 'Credit Units',
        required: true,
        min: 1,
        max: 10,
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
      { type: 'textarea', name: 'description', label: 'Description', rows: 3 },
    ],
    submitText: isEdit ? 'Update Course' : 'Create Course',
    initialData: course || {},
    validationRules: {
      department_id: [(v) => validators.required(v, 'Department')],
      code: [(v) => validators.required(v, 'Course code')],
      title: [(v) => validators.required(v, 'Course title')],
      credit_unit: [
        (v) => validators.required(v, 'Credit units'),
        (v) => validators.number(v, 'Credit units'),
      ],
      level: [(v) => validators.required(v, 'Level')],
      semester: [(v) => validators.required(v, 'Semester')],
    },
    onSubmit: async (data) => {
      try {
        if (isEdit) {
          await courseService.update(course.id, data);
          helpers.showToast('Course updated successfully', 'success');
        } else {
          await courseService.create(data);
          helpers.showToast('Course created successfully', 'success');
        }
        modal.close();
        await loadCourses();
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Course' : 'Add Course',
    content: formContainer.innerHTML,
    size: 'lg',
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteCourse(course) {
  if (
    !(await Modal.confirm(
      'Delete Course',
      `Are you sure you want to delete "${course.title}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await courseService.delete(course.id);
    helpers.showToast('Course deleted successfully', 'success');
    await loadCourses();
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
