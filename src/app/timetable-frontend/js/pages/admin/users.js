import { userService } from '../../services/user.service.js';
import { Table } from '../../components/table.js';
import { Modal } from '../../components/modal.js';
import { Form } from '../../components/form.js';
import { helpers } from '../../utils/helpers.js';
import { validators } from '../../utils/validators.js';
import { formatters } from '../../utils/formatters.js';
import { authService } from '../../services/auth.service.js';
import { config } from '../../config.js';

let tableComponent;

export async function initUsersPage() {
  // Reset so a fresh Table instance is bound to the new DOM on every page visit
  tableComponent = null;

  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="admin-page">
            <div class="page-header">
                <h1>User Management</h1>
                <button class="btn btn-primary" id="add-user-btn">Add User</button>
            </div>
            <div id="users-table"></div>
        </div>
    `;

  await loadUsers();

  document
    .getElementById('add-user-btn')
    .addEventListener('click', () => showUserForm());
}

async function loadUsers() {
  const tableContainer = document.getElementById('users-table');

  // Initialize table if not already created
  if (!tableComponent) {
    const currentUser = authService.getCurrentUser();
    const isSuperAdmin = currentUser?.role === config.ROLES.SUPER_ADMIN;

    const canActOnRow = (row) =>
      isSuperAdmin && row.role !== config.ROLES.SUPER_ADMIN;

    tableComponent = new Table(tableContainer, {
      columns: [
        { field: 'first_name', label: 'First Name' },
        { field: 'last_name', label: 'Last Name' },
        { field: 'email', label: 'Email' },
        {
          field: 'role',
          label: 'Role',
          format: (val) => formatters.role(val),
        },
      ],
      data: [],
      actions: [
        { name: 'edit', icon: 'Edit', className: 'btn-sm btn-primary', visible: canActOnRow },
        { name: 'delete', icon: 'Delete', className: 'btn-sm btn-danger', visible: canActOnRow },
      ],
      onEdit: (user) => showUserForm(user),
      onDelete: (user) => deleteUser(user),
    });
    tableComponent.mount();
  }

  // Show loading state
  tableComponent.showLoading();

  try {
    const response = await userService.getAll();
    const users = response.data || [];
    tableComponent.updateData(users);
  } catch (error) {
    helpers.showToast('Failed to load users', 'error');
    tableComponent.hideLoading();
  }
}

function showUserForm(user = null) {
  const isEdit = !!user;

  const modalContainer = document.createElement('div');
  document.body.appendChild(modalContainer);

  const formContainer = document.createElement('div');

  const fields = [
    { type: 'text', name: 'first_name', label: 'First Name', required: true },
    { type: 'text', name: 'last_name', label: 'Last Name', required: true },
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      required: true,
      disabled: isEdit,
    },
  ];

  // Add password fields only for creating new user
  if (!isEdit) {
    fields.push(
      {
        type: 'password',
        name: 'password',
        label: 'Password',
        required: true,
        placeholder: 'Minimum 8 characters',
      },
      {
        type: 'password',
        name: 'password_confirmation',
        label: 'Confirm Password',
        required: true,
        placeholder: 'Re-enter password',
      },
    );
  }

  const validationRules = {
    first_name: [(v) => validators.required(v, 'First name')],
    last_name: [(v) => validators.required(v, 'Last name')],
    email: [(v) => validators.required(v, 'Email'), (v) => validators.email(v)],
  };

  if (!isEdit) {
    validationRules.password = [
      (v) => validators.required(v, 'Password'),
      (v) => validators.minLength(v, 8, 'Password'),
    ];
    validationRules.password_confirmation = [
      (v) => validators.required(v, 'Password confirmation'),
    ];
  }

  const form = new Form(formContainer, {
    fields,
    submitText: isEdit ? 'Update User' : 'Create User',
    initialData: isEdit
      ? {
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        }
      : {},
    validationRules,
    onSubmit: async (data) => {
      // Validate password confirmation for new users
      if (!isEdit && data.password !== data.password_confirmation) {
        helpers.showToast('Passwords do not match', 'error');
        return;
      }

      try {
        // Add role as admin
        const payload = { ...data, role: 'admin' };

        if (isEdit) {
          // Remove password fields and role if editing
          delete payload.password;
          delete payload.password_confirmation;
          delete payload.role;
          await userService.update(user.id, payload);
          helpers.showToast('User updated successfully', 'success');
        } else {
          await userService.create(payload);
          helpers.showToast('User created successfully', 'success');
        }

        modal.close();
        await loadUsers();
      } catch (error) {
        helpers.showToast(error.message || 'Operation failed', 'error');
      }
    },
  });

  form.mount();

  const modal = new Modal(modalContainer, {
    title: isEdit ? 'Edit User' : 'Create New User',
    content: formContainer.innerHTML,
    onClose: () => modalContainer.remove(),
  });

  modal.mount();

  const modalBody = modalContainer.querySelector('.modal-body');
  formContainer.innerHTML = '';
  form.container = modalBody;
  form.mount();
}

async function deleteUser(user) {
  if (
    !(await Modal.confirm(
      'Delete User',
      `Are you sure you want to delete "${user.first_name} ${user.last_name}"?`,
      {
        confirmText: 'Delete',
        confirmClass: 'btn-danger',
      },
    ))
  ) {
    return;
  }

  try {
    await userService.delete(user.id);
    helpers.showToast('User deleted successfully', 'success');
    await loadUsers();
  } catch (error) {
    helpers.showToast(error.message || 'Delete failed', 'error');
  }
}
