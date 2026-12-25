import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import Logo from '../components/common/Logo';

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || t('غلط ای میل یا پاس ورڈ', 'Invalid email or password'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-4 py-10 islamic-pattern">
      <div className="w-full max-w-md space-y-5">
        <div className="flex justify-center">
          <Logo light />
        </div>

        <form onSubmit={handleSubmit} className="card-surface space-y-5 border-gold/50 p-7 shadow-2xl">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-primary">
              {t('ایڈمن پینل لاگ اِن', 'Admin CMS Login')}
            </h1>
            <p className="text-xs text-muted">
              {t('صرف مجاز عملے اور ایڈمن حضرات کے لیے', 'Authorized staff access only')}
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-800">
              {error}
            </div>
          )}

          <div>
            <label className="field-label">{t('ای میل ایڈریس', 'Email Address')}</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="email"
                required
                dir="ltr"
                className="field-input font-latin pr-10"
                placeholder="admin@faizaneshariat.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="field-label">{t('پاس ورڈ', 'Password')}</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type={showPass ? 'text' : 'password'}
                required
                dir="ltr"
                className="field-input font-latin pl-10 pr-10"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? t('لاگ اِن ہو رہا ہے...', 'Signing in...') : t('لاگ اِن کریں', 'Sign In')}
          </button>

          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand hover:underline">
              <ArrowRight className="h-3.5 w-3.5" />
              {t('واپس ویب سائٹ پر جائیں', 'Back to Public Website')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
