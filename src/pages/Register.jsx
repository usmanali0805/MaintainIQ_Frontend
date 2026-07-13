import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../lib/api';
import { Button, Field, inputClass } from '../components/ui';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'technician' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', form);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_3px_rgba(242,183,5,0.5)]" />
          <span className="font-display font-bold text-2xl text-ink tracking-tight">MaintainIQ</span>
        </div>

        <div className="relative rounded-md border border-hairline bg-panel shadow-plate p-6 pt-7">
          <span className="rivet top-2 left-2" />
          <span className="rivet top-2 right-2" />
          <span className="rivet bottom-2 left-2" />
          <span className="rivet bottom-2 right-2" />

          <p className="font-mono text-[11px] tracking-widest text-accent mb-1">NEW ACCOUNT</p>
          <h1 className="font-display font-semibold text-xl text-ink mb-6">Create your account</h1>

          {success ? (
            <div className="flex flex-col items-center text-center py-6">
              <CheckCircle2 size={36} className="text-led-operational mb-3" />
              <p className="text-ink font-medium">Account created</p>
              <p className="text-sm text-muted mt-1">Redirecting you to sign in...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Field label="Full Name">
                <input
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Usman Ali"
                  className={inputClass}
                />
              </Field>
              <Field label="Email">
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@maintainiq.com"
                  className={inputClass}
                />
              </Field>
              <Field label="Password">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={update('password')}
                  placeholder="At least 6 characters"
                  className={inputClass}
                />
              </Field>
              <Field label="I am a">
                <div className="grid grid-cols-2 gap-2">
                  {['technician', 'admin'].map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setForm({ ...form, role: r })}
                      className={`px-3 py-2.5 rounded text-sm font-mono capitalize border transition-colors ${
                        form.role === r
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-hairline text-muted hover:text-ink'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </Field>

              {error && (
                <div className="flex items-start gap-2 text-led-critical text-sm bg-led-critical/10 border border-led-critical/30 rounded px-3 py-2">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" disabled={loading} className="w-full mt-2">
                {loading ? 'Creating account...' : 'Create account'}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-faint font-mono mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
