import { ArrowRight, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      if (mode === 'login') await login(String(data.email), String(data.password));
      else await register(data as Record<string, string>);
      toast.success(mode === 'login' ? 'Welcome back' : 'Your account is ready');
      navigate((location.state as any)?.from || '/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Could not continue');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="auth-page">
      <div className="auth-art">
        <div>
          <span className="eyebrow">Welcome to Foodie</span>
          <h1>Great food brings people together.</h1>
          <p>
            Save your favourites, checkout faster and follow every order from kitchen to doorstep.
          </p>
        </div>
      </div>
      <form className="auth-card" onSubmit={submit}>
        <span className="brand-mark">♨</span>
        <h2>{mode === 'login' ? 'Sign in' : 'Create your account'}</h2>
        <p>
          {mode === 'login'
            ? 'Your next delicious order is waiting.'
            : 'A happier meal is only a few details away.'}
        </p>
        {mode === 'register' && (
          <>
            <label>
              Full name
              <div>
                <UserRound />
                <input name="name" required minLength={2} placeholder="Aarav Sharma" />
              </div>
            </label>
            <label>
              Phone number
              <div>
                <Phone />
                <input name="phone" required pattern="[6-9][0-9]{9}" placeholder="9876543210" />
              </div>
            </label>
          </>
        )}
        <label>
          Email address
          <div>
            <Mail />
            <input name="email" type="email" required placeholder="you@example.com" />
          </div>
        </label>
        <label>
          Password
          <div>
            <LockKeyhole />
            <input
              name="password"
              type="password"
              minLength={6}
              required
              placeholder="At least 6 characters"
            />
          </div>
        </label>
        <button disabled={busy} className="btn btn-primary wide">
          {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight />
        </button>
        <small>
          {mode === 'login' ? (
            <>
              New to Foodie? <Link to="/register">Create an account</Link>
            </>
          ) : (
            <>
              Already have an account? <Link to="/login">Sign in</Link>
            </>
          )}
        </small>
        {mode === 'login' && (
          <div className="demo-note">
            <b>Demo accounts</b>
            <span>User: demo@foodie.test</span>
            <span>Admin: admin@foodie.test</span>
            <span>Password: Foodie@123</span>
          </div>
        )}
      </form>
    </section>
  );
}
