import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Eye, EyeOff, User, Lock, UserX, LogIn, UserPlus, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const { state, dispatch } = useApp();
  const [alias, setAlias] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const view = state.authView;

  const handleAuth = async () => {
    setError('');
    if (!alias.trim()) { setError('Ingresa un alias'); return; }
    if (password.length < 4) { setError('La contraseña debe tener al menos 4 caracteres'); return; }
    setLoading(true);
    
    try {
      const endpoint = view === 'login' ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alias: alias.trim(), password }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Error en la autenticación');
      }
      
      dispatch({ type: 'LOGIN', userType: 'registered', alias: data.alias, userId: data.userId });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnonymous = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/anonymous', { method: 'POST' });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Error en acceso anónimo');
      }
      
      dispatch({ type: 'LOGIN', userType: 'anonymous', alias: data.alias, userId: data.userId });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] flex items-stretch overflow-hidden">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 bg-gradient-to-br from-[#1a100a] via-[#221814] to-[#141414] px-12 py-10 border-r border-[#DCC8A5]/8 relative overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-[-80px] left-[-80px] w-[320px] h-[320px] rounded-full bg-[#C4674F]/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[60px] right-[-60px] w-[260px] h-[260px] rounded-full bg-[#8A9570]/8 blur-[80px] pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-[#C4674F] flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-[#F5F5F0]" style={{ fontFamily: 'Playfair Display, serif' }}>
              Zona Segura
            </span>
          </div>
          <p className="text-xs text-[rgba(245,245,240,0.4)] mt-1 ml-[52px]">Tu salud, sin juicios</p>
        </div>

        {/* Center content */}
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl font-medium text-[#F5F5F0] leading-tight mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Un espacio seguro<br />
              <span className="text-[#C4674F]">para tu salud</span>
            </h1>
            <p className="text-base text-[rgba(245,245,240,0.6)] leading-relaxed">
              Accede de forma anónima o crea una cuenta para guardar tus resultados de forma cifrada.
            </p>
          </div>

          {/* Features */}
          {[
            { icon: '🔒', text: 'Cifrado de extremo a extremo' },
            { icon: '🕵️', text: '100% anónimo, sin rastro' },
            { icon: '💬', text: 'Asistente IA sin juicios' },
            { icon: '📍', text: 'Centros de prueba cercanos' },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-3">
              <span className="text-xl">{f.icon}</span>
              <span className="text-sm text-[rgba(245,245,240,0.65)]">{f.text}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="relative z-10 text-xs text-[rgba(245,245,240,0.3)]">
          © 2025 Zona Segura · Todos los datos están protegidos
        </p>
      </div>

      {/* Right Panel — Auth Form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-[#C4674F] flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold text-[#F5F5F0]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Zona Segura
          </span>
        </div>

        <div className="w-full max-w-[420px]">
          {/* Tab switcher */}
          <div className="flex rounded-2xl bg-[#1a1a1a] p-1 mb-8 gap-1">
            {(['login', 'register'] as const).map((v) => (
              <button
                key={v}
                onClick={() => dispatch({ type: 'SET_AUTH_VIEW', view: v })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  view === v
                    ? 'bg-[#C4674F] text-white shadow-md'
                    : 'text-[rgba(245,245,240,0.5)] hover:text-[rgba(245,245,240,0.8)]'
                }`}
              >
                {v === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div>
                <h2 className="text-2xl font-semibold text-[#F5F5F0] mb-1">
                  {view === 'login' ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
                </h2>
                <p className="text-sm text-[rgba(245,245,240,0.5)]">
                  {view === 'login'
                    ? 'Ingresa con tu alias y contraseña'
                    : 'Elige un alias anónimo para identificarte'}
                </p>
              </div>

              {/* Alias field */}
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgba(245,245,240,0.35)]" />
                <input
                  type="text"
                  value={alias}
                  onChange={(e) => { setAlias(e.target.value); setError(''); }}
                  placeholder="Tu alias (ej: PalomaV92)"
                  className="w-full h-12 pl-11 pr-4 rounded-2xl bg-[#1a1a1a] border border-[#DCC8A5]/15 text-[#F5F5F0] placeholder:text-[rgba(245,245,240,0.3)] text-sm focus:outline-none focus:border-[#C4674F]/50 focus:ring-1 focus:ring-[#C4674F]/20 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                />
              </div>

              {/* Password field */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgba(245,245,240,0.35)]" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="Contraseña"
                  className="w-full h-12 pl-11 pr-12 rounded-2xl bg-[#1a1a1a] border border-[#DCC8A5]/15 text-[#F5F5F0] placeholder:text-[rgba(245,245,240,0.3)] text-sm focus:outline-none focus:border-[#C4674F]/50 focus:ring-1 focus:ring-[#C4674F]/20 transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(245,245,240,0.35)] hover:text-[rgba(245,245,240,0.7)] transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-sm text-[#C4674F] text-center"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Submit */}
              <motion.button
                onClick={handleAuth}
                disabled={loading}
                className="w-full h-12 rounded-2xl bg-[#C4674F] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#B5503A] transition-colors disabled:opacity-60 shadow-lg shadow-[#C4674F]/20"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {view === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                    {view === 'login' ? 'Entrar' : 'Crear cuenta'}
                  </>
                )}
              </motion.button>
            </motion.div>
          </AnimatePresence>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#DCC8A5]/12" />
            <span className="text-xs text-[rgba(245,245,240,0.3)]">o continúa sin cuenta</span>
            <div className="flex-1 h-px bg-[#DCC8A5]/12" />
          </div>

          {/* Anonymous */}
          <motion.button
            onClick={handleAnonymous}
            disabled={loading}
            className="w-full h-12 rounded-2xl border border-[#DCC8A5]/20 text-[rgba(245,245,240,0.8)] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#DCC8A5]/6 hover:border-[#DCC8A5]/35 transition-all disabled:opacity-60"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
            ) : (
              <>
                <UserX className="w-4 h-4 text-[#8A9570]" />
                Entrar de forma anónima
                <ChevronRight className="w-4 h-4 opacity-40 ml-auto" />
              </>
            )}
          </motion.button>

          <p className="text-center text-xs text-[rgba(245,245,240,0.25)] mt-6 leading-relaxed">
            El modo anónimo genera un alias temporal. Nadie puede rastrearte.
          </p>
        </div>
      </div>
    </div>
  );
}
