'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { apiPost } from '../lib/api';
import { useToast } from '../components/ui/Toast';
import { ArrowLeft, CheckCircle } from 'lucide-react';

function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    email: params.get('email') ?? '',
    password: '',
    passwordConfirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const token = params.get('token') ?? '';

  const handleChange = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.passwordConfirmation) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await apiPost(
        '/reset-password',
        {
          token,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.passwordConfirmation,
        },
        { skipAuth: true },
      );
      setDone(true);
      toast('Password reset successfully!', 'success');
      setTimeout(() => router.push('/timetable/login'), 2000);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to reset password';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all';

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Reset Password</h1>
          <p className="text-slate-500 text-sm mt-1">Enter your new password</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-8">
          {done ? (
            <div className="text-center space-y-3">
              <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto" />
              <p className="text-slate-700 font-semibold">Password reset!</p>
              <p className="text-slate-500 text-sm">Redirecting to login…</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: 'Email', field: 'email', type: 'email' },
                { label: 'New Password', field: 'password', type: 'password' },
                {
                  label: 'Confirm Password',
                  field: 'passwordConfirmation',
                  type: 'password',
                },
              ].map(({ label, field, type }) => (
                <div key={field} className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  <input
                    type={type}
                    value={formData[field as keyof typeof formData]}
                    onChange={(e) => handleChange(field, e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
              ))}

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 transition-all"
              >
                {loading ? 'Resetting…' : 'Reset Password'}
              </button>
            </form>
          )}

          <div className="mt-5 text-center">
            <Link
              href="/timetable/login"
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
