import { authService } from '../../services/auth.service.js';
import { router } from '../../router.js';
import { helpers } from '../../utils/helpers.js';

export async function initResetPasswordPage() {
  const container = document.getElementById('page-content');

  // Get token from URL hash params (e.g., #/reset-password?token=xxx&email=xxx)
  const params = new URLSearchParams(window.location.hash.split('?')[1]);
  const token = params.get('token');
  const email = params.get('email');

  if (!token || !email) {
    container.innerHTML = `
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-logo-mark">TS</div>
                    <div class="auth-header">
                        <h2>Invalid link</h2>
                        <p>This password reset link is invalid or has expired.</p>
                    </div>
                    <div class="auth-footer">
                        <a href="#/forgot-password" class="link">Request a new reset link</a>
                        <span style="margin: 0 0.5rem;">•</span>
                        <a href="#/login" class="link">Back to Login</a>
                    </div>
                </div>
            </div>
        `;
    return;
  }

  container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo-mark">TS</div>
                <div class="auth-header">
                    <h2>New password</h2>
                    <p>Enter and confirm your new password below</p>
                </div>
                <form id="reset-password-form" class="auth-form">
                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            class="form-input"
                            value="${email}"
                            readonly
                        />
                    </div>
                    <div class="form-group">
                        <label for="password" class="form-label">New Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            class="form-input"
                            placeholder="Enter new password"
                            required
                            minlength="8"
                        />
                    </div>
                    <div class="form-group">
                        <label for="password-confirmation" class="form-label">Confirm Password</label>
                        <input
                            type="password"
                            id="password-confirmation"
                            name="password_confirmation"
                            class="form-input"
                            placeholder="Confirm new password"
                            required
                            minlength="8"
                        />
                    </div>
                    <div class="form-error" id="reset-error"></div>
                    <button type="submit" class="btn btn-primary btn-block" id="reset-btn">
                        Reset Password
                    </button>
                </form>
                <div class="auth-footer">
                    <a href="#/login" class="link">Back to Login</a>
                </div>
            </div>
        </div>
    `;

  const form = document.getElementById('reset-password-form');
  const resetBtn = document.getElementById('reset-btn');
  const errorEl = document.getElementById('reset-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const password = form.password.value;
    const passwordConfirmation = form.password_confirmation.value;

    // Validate passwords match
    if (password !== passwordConfirmation) {
      errorEl.textContent = 'Passwords do not match';
      return;
    }

    errorEl.textContent = '';
    resetBtn.classList.add('loading');
    resetBtn.disabled = true;

    try {
      await authService.resetPassword(
        token,
        email,
        password,
        passwordConfirmation,
      );
      helpers.showToast('Password reset successful! Please login.', 'success');
      setTimeout(() => router.navigate('/login'), 1500);
    } catch (error) {
      errorEl.textContent = error.message || 'Failed to reset password';
      helpers.showToast(error.message || 'Failed to reset password', 'error');
      resetBtn.classList.remove('loading');
      resetBtn.disabled = false;
    }
  });
}
