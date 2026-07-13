import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Field, inputClass } from '../components/ui';
import { AlertCircle } from 'lucide-react';

const Login = () => {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin');
    } catch {
      // error already surfaced via context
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

          <p className="font-mono text-[11px] tracking-widest text-accent mb-1">ACCESS TERMINAL</p>
          <h1 className="font-display font-semibold text-xl text-ink mb-6">Sign in to your console</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Email">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@maintainiq.com"
                className={inputClass}
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
            </Field>

            {error && (
              <div className="flex items-start gap-2 text-led-critical text-sm bg-led-critical/10 border border-led-critical/30 rounded px-3 py-2">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full mt-2">
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-faint font-mono mt-6">
          New here?{' '}
          <Link to="/register" className="text-accent hover:underline">
            Create an account
          </Link>
        </p>
        <p className="text-center text-xs text-faint font-mono mt-2">
          Scanned an asset QR instead?{' '}
          <Link to="/" className="text-accent hover:underline">
            Go to public lookup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
