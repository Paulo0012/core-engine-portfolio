import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Lock, ShieldAlert, Terminal, ChevronRight } from 'lucide-react';
import api from '../services/api';
import BeamCard from '../components/ui/BeamCard';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/login', credentials);

      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/admin');
      }
    } catch (err: unknown) {
      const msg =
        (axios.isAxiosError(err) ? err.response?.data?.message : undefined) ||
        'ACESSO_NEGADO: Credenciais de engenheiro inválidas.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6 py-12 font-mono bg-gn-bg text-gn-text">
      <div className="w-full max-w-md">
        <BeamCard variant="ambient" active radius="2xl">
          <div className="p-8 sm:p-10 relative overflow-hidden">
            {/* Barra de Progresso Superior */}
            <div className="absolute top-0 left-0 w-full h-1 bg-black/10 overflow-hidden">
              <div
                className={`h-full bg-gn-highlight transition-all duration-700 ${
                  loading ? 'w-full animate-pulse' : 'w-0'
                }`}
              />
            </div>

            <div className="flex flex-col items-center mb-8">
              <div className="p-4 bg-gn-surface/20 rounded-full mb-4 border border-black/10 text-gn-highlight shadow-sm">
                <Lock size={28} />
              </div>
              <h2 className="text-xl font-black text-gn-highlight tracking-[0.25em] uppercase flex items-center gap-2">
                <Terminal size={18} className="text-gn-accent" /> Auth_Gateway
              </h2>
              <p className="text-[10px] text-gn-accent mt-2 uppercase tracking-[0.25em] italic">
                Core_Engine_Admin_Access
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gn-text uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-gn-accent" /> User_Identifier
                </label>
                <input
                  type="text"
                  required
                  disabled={loading}
                  autoComplete="username"
                  placeholder="paulo_admin"
                  className="w-full bg-white/50 border border-black/10 rounded-xl p-4 text-gn-highlight text-sm outline-none focus:border-gn-highlight focus:bg-white/75 transition-all placeholder:text-gn-accent/50"
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gn-text uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-gn-accent" /> Access_Credential
                </label>
                <input
                  type="password"
                  required
                  disabled={loading}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-white/50 border border-black/10 rounded-xl p-4 text-gn-highlight text-sm outline-none focus:border-gn-highlight focus:bg-white/75 transition-all placeholder:text-gn-accent/50"
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                />
              </div>

              {error && (
                <div className="text-xs text-red-700 border border-red-300 bg-red-50/90 rounded-xl p-3 flex items-center gap-2.5 font-bold">
                  <ShieldAlert size={16} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gn-shimmer w-full py-4 rounded-xl bg-gn-highlight text-gn-bg text-xs font-black uppercase tracking-[0.25em] hover:bg-gn-accent transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{loading ? 'Authenticating...' : 'Execute_Handshake'}</span>
              </button>
            </form>

            <div className="mt-8 pt-5 border-t border-black/10 text-center">
              <p className="text-[9px] text-gn-accent uppercase tracking-[0.35em]">
                Restricted_Area // JWT_Protected
              </p>
            </div>
          </div>
        </BeamCard>
      </div>
    </div>
  );
}
