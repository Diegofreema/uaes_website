import { facultyService } from '../../services/faculty.service.js';
import { departmentService } from '../../services/department.service.js';
import { timetableService } from '../../services/timetable.service.js';
import { config } from '../../config.js';
import { helpers } from '../../utils/helpers.js';
import { Loader } from '../../components/loader.js';

export async function initTimetableViewerPage() {
  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="public-page">
            <div class="public-header">
                <h1>Student Timetable</h1>
                <p>Select your faculty, department, and level to view your timetable</p>
            </div>
            
            <div class="timetable-filters">
                <div class="filter-group">
                    <label for="faculty-select" class="filter-label">Faculty</label>
                    <select id="faculty-select" class="form-input">
                        <option value="">Select Faculty</option>
                    </select>
                </div>
                
                <div class="filter-group">
                    <label for="department-select" class="filter-label">Department</label>
                    <select id="department-select" class="form-input" disabled>
                        <option value="">Select Department</option>
                    </select>
                </div>
                
                <div class="filter-group">
                    <label for="level-select" class="filter-label">Level</label>
                    <select id="level-select" class="form-input">
                        <option value="">Select Level</option>
                        ${config.LEVELS.map((level) => `<option value="${level}">${level}</option>`).join('')}
                    </select>
                </div>
                
                <button id="view-timetable-btn" class="btn btn-primary">View Timetable</button>
            </div>
            
            <div id="timetable-result" class="timetable-result"></div>
        </div>
    `;

  await loadFaculties();
  attachEventListeners();
}

async function loadFaculties() {
  const facultySelect = document.getElementById('faculty-select');
  facultySelect.disabled = true;
  facultySelect.innerHTML = '<option value="">Loading faculties...</option>';

  try {
    const response = await facultyService.getAll();
    const faculties = response.data || [];

    facultySelect.innerHTML = '<option value="">Select Faculty</option>';
    faculties.forEach((faculty) => {
      const option = document.createElement('option');
      option.value = faculty.id;
      option.textContent = faculty.name;
      facultySelect.appendChild(option);
    });
    facultySelect.disabled = false;
  } catch (error) {
    helpers.showToast('Failed to load faculties', 'error');
    facultySelect.innerHTML =
      '<option value="">Error loading faculties</option>';
  }
}

async function loadDepartments(facultyId) {
  const departmentSelect = document.getElementById('department-select');
  departmentSelect.innerHTML = '<option value="">Select Department</option>';
  departmentSelect.disabled = true;

  if (!facultyId) return;

  departmentSelect.innerHTML =
    '<option value="">Loading departments...</option>';

  try {
    const response = await departmentService.getAll();
    const departments = (response.data || []).filter(
      (dept) => dept.faculty_id == facultyId,
    );

    departmentSelect.innerHTML = '<option value="">Select Department</option>';
    departments.forEach((dept) => {
      const option = document.createElement('option');
      option.value = dept.id;
      option.textContent = dept.name;
      departmentSelect.appendChild(option);
    });

    departmentSelect.disabled = false;
  } catch (error) {
    helpers.showToast('Failed to load departments', 'error');
    departmentSelect.innerHTML =
      '<option value="">Error loading departments</option>';
  }
}

function attachEventListeners() {
  const facultySelect = document.getElementById('faculty-select');
  const viewBtn = document.getElementById('view-timetable-btn');

  facultySelect.addEventListener('change', (e) => {
    loadDepartments(e.target.value);
  });

  viewBtn.addEventListener('click', async () => {
    const facultyId = document.getElementById('faculty-select').value;
    const departmentId = document.getElementById('department-select').value;
    const level = document.getElementById('level-select').value;

    if (!facultyId || !departmentId || !level) {
      helpers.showToast('Please select all filters', 'warning');
      return;
    }

    // Set button loading state
    viewBtn.classList.add('loading');
    viewBtn.disabled = true;

    try {
      await viewTimetable(facultyId, departmentId, level);
    } finally {
      viewBtn.classList.remove('loading');
      viewBtn.disabled = false;
    }
  });
}

async function viewTimetable(facultyId, departmentId, level) {
  const resultContainer = document.getElementById('timetable-result');
  const loader = Loader.show(resultContainer, 'Loading timetable...');

  try {
    const response = await timetableService.getByFilter(
      facultyId,
      departmentId,
      level,
    );
    loader.unmount();

    // Data is now grouped by day: { Monday: [...], Tuesday: [...], etc }
    const timetableData = response.data || {};

    // Check if there are any entries
    const hasEntries = Object.keys(timetableData).some(
      (day) => timetableData[day] && timetableData[day].length > 0,
    );

    if (!hasEntries) {
      resultContainer.innerHTML = `
                <div class="empty-state">
                    <p>No timetable entries found for the selected filters.</p>
                </div>
            `;
      return;
    }

    displayTimetable(timetableData);
  } catch (error) {
    loader.unmount();
    resultContainer.innerHTML = `
            <div class="error-state">
                <p>Failed to load timetable. Please try again.</p>
                <p class="text-muted">${error.message}</p>
            </div>
        `;
  }
}

function displayTimetable(timetableData) {
  const resultContainer = document.getElementById('timetable-result');

  // Data is already grouped by day
  let html = '<div class="timetable-grid">';

  config.DAYS.forEach((day) => {
    const dayEntries = timetableData[day] || [];

    html += `
            <div class="timetable-day">
                <h3 class="day-header">${day}</h3>
                <div class="day-entries">
                    ${
                      dayEntries.length > 0
                        ? dayEntries.map((entry) => renderEntry(entry)).join('')
                        : '<p class="no-entries">No classes</p>'
                    }
                </div>
            </div>
        `;
  });

  html += '</div>';
  html +=
    '<button class="btn btn-secondary mt-3" id="download-pdf-btn">Download PDF</button>';

  resultContainer.innerHTML = html;

  // Attach PDF download handler
  document.getElementById('download-pdf-btn').addEventListener('click', () => {
    downloadTimetablePDF(timetableData);
  });
}

function downloadTimetablePDF(timetableData) {
  // Get filter values for PDF title
  const facultySelect = document.getElementById('faculty-select');
  const departmentSelect = document.getElementById('department-select');
  const levelSelect = document.getElementById('level-select');

  const facultyName =
    facultySelect.options[facultySelect.selectedIndex]?.text || 'Unknown';
  const deptName =
    departmentSelect.options[departmentSelect.selectedIndex]?.text || 'Unknown';
  const level = levelSelect.value;

  // Initialize jsPDF
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('landscape');

  // Add title
  doc.setFontSize(18);
  doc.text('Student Timetable', 14, 20);

  doc.setFontSize(12);
  doc.text(`Faculty: ${facultyName}`, 14, 28);
  doc.text(`Department: ${deptName}`, 14, 34);
  doc.text(`Level: ${level}`, 14, 40);

  // Data is already grouped by day
  const tableData = [];

  config.DAYS.forEach((day) => {
    const dayEntries = timetableData[day] || [];

    if (dayEntries.length > 0) {
      dayEntries.forEach((entry, index) => {
        tableData.push([
          index === 0 ? day : '', // Only show day name on first row
          entry.time_slot
            ? `${entry.time_slot.start_time} - ${entry.time_slot.end_time}`
            : 'N/A',
          entry.course ? `${entry.course.code} - ${entry.course.title}` : 'N/A',
          entry.venue?.name || 'N/A',
          entry.class_room?.name || 'N/A',
        ]);
      });
    } else {
      tableData.push([day, '-', 'No classes', '-', '-']);
    }
  });

  // Add table to PDF
  doc.autoTable({
    startY: 48,
    head: [['Day', 'Time', 'Course', 'Venue', 'Class']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: 255,
      fontStyle: 'bold',
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    columnStyles: {
      0: { cellWidth: 25 }, // Day
      1: { cellWidth: 40 }, // Time
      2: { cellWidth: 90 }, // Course
      3: { cellWidth: 50 }, // Venue
      4: { cellWidth: 50 }, // Class
    },
  });

  // Save the PDF
  const filename = `Timetable_${facultyName.replace(/\s+/g, '_')}_${deptName.replace(/\s+/g, '_')}_L${level}.pdf`;
  doc.save(filename);

  helpers.showToast('PDF downloaded successfully!', 'success');
}

function renderEntry(entry) {
  return `
        <div class="timetable-entry">
            <div class="entry-time">
                ${entry.time_slot?.start_time || ''} - ${entry.time_slot?.end_time || ''}
            </div>
            <div class="entry-course">
                <strong>${entry.course?.title || 'N/A'}</strong>
                <span class="course-code">${entry.course?.code || ''}</span>
            </div>
            <div class="entry-venue">
                ${entry.venue?.name || 'N/A'}
            </div>
        </div>
    `;
}
