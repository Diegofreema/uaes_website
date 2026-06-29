import { authService } from '../../services/auth.service.js';
import { helpers } from '../../utils/helpers.js';

export async function initForgotPasswordPage() {
  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo-mark">TS</div>
                <div class="auth-header">
                    <h2>Reset password</h2>
                    <p>We'll send a reset link to your email address</p>
                </div>
                <form id="forgot-password-form" class="auth-form">
                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            class="form-input"
                            placeholder="your.email@example.com"
                            required
                        />
                    </div>
                    <div class="form-error" id="forgot-error"></div>
                    <div class="form-success" id="forgot-success"></div>
                    <button type="submit" class="btn btn-primary btn-block" id="forgot-btn">
                        Send Reset Link
                    </button>
                </form>
                <div class="auth-footer">
                    <a href="#/login" class="link">Back to Login</a>
                </div>
            </div>
        </div>
    `;

  const form = document.getElementById('forgot-password-form');
  const forgotBtn = document.getElementById('forgot-btn');
  const errorEl = document.getElementById('forgot-error');
  const successEl = document.getElementById('forgot-success');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = form.email.value;

    errorEl.textContent = '';
    successEl.textContent = '';
    forgotBtn.classList.add('loading');
    forgotBtn.disabled = true;

    try {
      await authService.forgotPassword(email);
      successEl.textContent =
        'If an account exists with this email, you will receive a password reset link shortly.';
      helpers.showToast('Reset link sent! Check your email.', 'success');
      form.reset();
    } catch (error) {
      errorEl.textContent = error.message || 'Failed to send reset link';
      helpers.showToast(error.message || 'Failed to send reset link', 'error');
    } finally {
      forgotBtn.classList.remove('loading');
      forgotBtn.disabled = false;
    }
  });
}
