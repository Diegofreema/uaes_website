import { timetableService } from '../../services/timetable.service.js';
import { courseService } from '../../services/course.service.js';
import { venueService } from '../../services/venue.service.js';
import { timeSlotService } from '../../services/timeslot.service.js';
import { classroomService } from '../../services/classroom.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';

const PER_PAGE = 10;
let tableComponent;
let currentPage = 1;
let courses = [];
let venues = [];
let timeSlots = [];
let classrooms = [];

export async function initTimetableManagePage() {
  tableComponent = null;
  currentPage = 1;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>Timetable Management</h1>
                <button id="add-entry-btn" class="btn btn-primary">Add Timetable Entry</button>
            </div>
            <div id="timetable-table"></div>
        </div>
    `;

  document
    .getElementById('add-entry-btn')
    .addEventListener('click', () => showTimetableForm());

  await loadDependencies();
  await loadTimetable();
}

// Load all dropdown data without pagination (needed for form selects)
async function loadDependencies() {
  try {
    const [coursesRes, venuesRes, slotsRes, classroomsRes] = await Promise.all([
      courseService.getAll(),
      venueService.getAll(1, 1000),
      timeSlotService.getAll(1, 1000),
      classroomService.getAll(1, 1000),
    ]);

    courses = coursesRes.data || [];
    venues = venuesRes.data || [];
    timeSlots = slotsRes.data || [];
    classrooms = classroomsRes.data || [];
  } catch (error) {
    console.error('Failed to load dependencies:', error);
  }
}

async function loadTimetable(page = currentPage) {
  currentPage = page;
  const tableContainer = document.getElementById('timetable-table');

  if (!tableComponent) {
    tableComponent = new Table(tableContainer, {
      columns: [
        {
          field: 'course',
          label: 'Course',
          format: (val) => (val ? `${val.code} - ${val.title}` : 'N/A'),
        },
        {
          field: 'class_room',
          label: 'Class',
          format: (val) => val?.name || 'N/A',
        },
        {
          field: 'venue',
          label: 'Venue',
          format: (val) => val?.name || 'N/A',
        },
        {
          field: 'time_slot',
          label: 'Time',
          format: (val) =>
            val ? `${val.day} ${val.start_time}-${val.end_time}` : 'N/A',
        },
      ],
      data: [],
      actions: [
        { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary' },
        { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger' },
      ],
      onEdit: (entry) => showTimetableForm(entry),
      onDelete: (entry) => deleteTimetableEntry(entry),
      onPageChange: (newPage) => loadTimetable(newPage),
    });
    tableComponent.mount();
  }

  tableComponent.showLoading();

  try {
    const response = await timetableService.getAll(page, PER_PAGE);
    const entries = response.data || [];
    const { total, totalPages, perPage } = response;

    tableComponent.updateData(entries);
    tableComponent.updatePagination({ page, totalPages, total, perPage });
  } catch (error) {
    helpers.showToast('Failed to load timetable', 'error');
    tableComponent.hideLoading();
  }
}

function showTimetableForm(entry = null) {
  const isEdit = !!entry;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const form = new Form(formContainer, {
    fields: [
      {
        type: 'select',
        name: 'course_id',
        label: 'Course',
        required: true,
        options: courses.map((c) => ({
          value: c.id,
          label: `${c.code} - ${c.title}`,
        })),
      },
      {
        type: 'select',
        name: 'class_id',
        label: 'Classroom',
        required: true,
        options: classrooms.map((c) => ({ value: c.id, label: c.name })),
      },
      {
        type: 'select',
        name: 'venue_id',
        label: 'Venue',
        required: true,
        options: venues.map((v) => ({ value: v.id, label: v.name })),
      },
      {
        type: 'select',
        name: 'timeslot_id',
        label: 'Time Slot',
        required: true,
        options: timeSlots.map((t) => ({
          value: t.id,
          label: `${t.day} ${t.start_time}-${t.end_time}`,
        })),
      },
    ],
    submitText: isEdit ? 'Update Entry' : 'Create Entry',
    initialData: entry
      ? {
          course_id: entry.course_id,
          class_id: entry.class_room_id || entry.class_id,
          venue_id: entry.venue_id,
          timeslot_id: entry.time_slot_id || entry.timeslot_id,
        }
      : {},
    validationRules: {
      course_id: [(v) => validators.required(v, 'Course')],
      class_id: [(v) => validators.required(v, 'Classroom')],
      venue_id: [(v) => validators.required(v, 'Venue')],
      timeslot_id: [(v) => validators.required(v, 'Time slot')],
    },
    onSubmit: async (data) => {
      console.log({ data });

      try {
        if (isEdit) {
          await timetableService.update(entry.id, data);
          helpers.showToast('Timetable entry updated successfully', 'success');
        } else {
          await timetableService.create(data);
          helpers.showToast('Timetable entry created successfully', 'success');
        }
        modal.close();
        await loadTimetable(currentPage);
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit Timetable Entry' : 'Add Timetable Entry',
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

async function deleteTimetableEntry(entry) {
  if (
    !(await Modal.confirm(
      'Delete Entry',
      'Are you sure you want to delete this timetable entry?',
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await timetableService.delete(entry.id);
    helpers.showToast('Timetable entry deleted successfully', 'success');
    await loadTimetable(currentPage);
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
