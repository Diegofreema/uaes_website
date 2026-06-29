import { authService } from '../../services/auth.service.js';
import { router } from '../../router.js';
import { helpers } from '../../utils/helpers.js';

export async function initLoginPage() {
  const container = document.getElementById('page-content');

  container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo-mark">TS</div>
                <div class="auth-header">
                    <h2>Sign in</h2>
                    <p>Enter your credentials to access the admin panel</p>
                </div>
                <form id="login-form" class="auth-form">
                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            class="form-input"
                            placeholder="admin@example.com"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label for="password" class="form-label">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            class="form-input"
                            placeholder="Enter password"
                            required
                        />
                    </div>
                    <div class="form-error" id="login-error"></div>
                    <button type="submit" class="btn btn-primary btn-block" id="login-btn">
                        Login
                    </button>
                </form>
                <div class="auth-footer">
                    <a href="#/forgot-password" class="link">Forgot Password?</a>
                </div>
            </div>
        </div>
    `;

  const form = document.getElementById('login-form');
  const loginBtn = document.getElementById('login-btn');
  const errorEl = document.getElementById('login-error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = form.email.value;
    const password = form.password.value;

    errorEl.textContent = '';
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;

    try {
      await authService.login(email, password);
      helpers.showToast('Login successful!', 'success');
      router.navigate('/dashboard');
    } catch (error) {
      errorEl.textContent = error.message || 'Login failed';
      helpers.showToast(error.message || 'Login failed', 'error');
    } finally {
      loginBtn.classList.remove('loading');
      loginBtn.disabled = false;
    }
  });
}
