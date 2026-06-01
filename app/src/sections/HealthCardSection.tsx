import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ShieldCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock,
  Bell,
  HelpCircle,
  Info,
  Trash2,
  X,
  Plus,
  Share2,
  Check,
  Clock,
  AlertTriangle,
  AlertCircle,
  MapPin,
  QrCode,
  Eye,
  EyeOff,
  Building2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { HealthCard } from '@/types';

/* ─────────────────────────────────────────────────────────── */
/*  CONFIG                                                      */
/* ─────────────────────────────────────────────────────────── */

const testTypeConfig: Record<string, { accent: string; label: string; bg: string }> = {
  vih: { accent: '#1E6FD9', label: 'VIH', bg: '#EFF6FF' },
  sifilis: { accent: '#D97706', label: 'Sífilis', bg: '#FFFBEB' },
  hepatitis: { accent: '#7C3AED', label: 'Hepatitis', bg: '#F5F3FF' },
  clamidia: { accent: '#059669', label: 'Clamidia', bg: '#ECFDF5' },
  general: { accent: '#64748B', label: 'General', bg: '#F8FAFC' },
};

const resultConfig = {
  negative: {
    bg: '#ECFDF5',
    border: '#BBF7D0',
    text: '#065F46',
    icon: <Check className="w-4 h-4" />,
    label: 'No Reactivo',
    badgeColor: '#10B981',
  },
  positive: {
    bg: '#FFFBEB',
    border: '#FDE68A',
    text: '#92400E',
    icon: <AlertTriangle className="w-4 h-4" />,
    label: 'Reactivo',
    badgeColor: '#F59E0B',
  },
  pending: {
    bg: '#F0F9FF',
    border: '#BAE6FD',
    text: '#075985',
    icon: <Clock className="w-4 h-4" />,
    label: 'En proceso',
    badgeColor: '#0EA5E9',
  },
};

type ViewType = 'main' | 'detail' | 'share';

/* ─────────────────────────────────────────────────────────── */
/*  MAIN COMPONENT                                              */
/* ─────────────────────────────────────────────────────────── */

export default function HealthCardSection() {
  const { state, dispatch } = useApp();
  const [view, setView] = useState<ViewType>('main');
  const [selectedCard, setSelectedCard] = useState<HealthCard | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [formData, setFormData] = useState({
    testName: '',
    testType: 'vih' as keyof typeof testTypeConfig,
    result: 'negative' as 'negative' | 'positive' | 'pending',
    date: new Date().toISOString().split('T')[0],
    institution: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* Fetch cards on mount */
  useEffect(() => {
    if (state.userId) {
      fetch(`/api/health-cards/${state.userId}`)
        .then((res) => res.json())
        .then((cards) => {
          if (Array.isArray(cards)) {
            dispatch({ type: 'SET_HEALTH_CARDS', cards });
          }
        })
        .catch((err) => console.error('Error fetching cards:', err));
    }
  }, [state.userId, dispatch]);

  const handleOpenDetail = useCallback((card: HealthCard) => {
    setSelectedCard(card);
    setView('detail');
    setRevealed(false);
  }, []);

  const handleBack = useCallback(() => {
    setView('main');
    setSelectedCard(null);
  }, []);

  const handleClearData = useCallback(() => {
    dispatch({ type: 'CLEAR_ALL_DATA' });
    setShowDeleteConfirm(false);
    setShowSettings(false);
  }, [dispatch]);

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.userId) return;
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/health-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: state.userId }),
      });
      if (response.ok) {
        const newCard = await response.json();
        dispatch({ type: 'ADD_HEALTH_CARD', card: newCard });
        setShowAddForm(false);
        setFormData({
          testName: '',
          testType: 'vih',
          result: 'negative',
          date: new Date().toISOString().split('T')[0],
          institution: '',
        });
      }
    } catch (error) {
      console.error('Error adding card:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ── DETAIL VIEW ─────────────────────────────────────────── */
  if (view === 'detail' && selectedCard) {
    return (
      <DetailView
        card={selectedCard}
        revealed={revealed}
        setRevealed={setRevealed}
        onBack={handleBack}
        onGoToMap={() => dispatch({ type: 'SET_TAB', tab: 'map' })}
      />
    );
  }

  /* ── MAIN VIEW ───────────────────────────────────────────── */
  return (
    <section className="h-full bg-[#F2F4F7] pt-[env(safe-area-inset-top,0px)] pb-24 overflow-y-auto overflow-x-hidden">

      {/* ── Top Bar ─────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#1E6FD9]" />
          <h1 className="text-[17px] font-bold text-[#111827]">Carnet Digital</h1>
        </div>
        <motion.button
          onClick={() => setShowSettings(true)}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center focus:outline-none"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Configuración"
        >
          <Settings className="w-4 h-4 text-gray-500" />
        </motion.button>
      </div>

      <div className="px-4 pt-5 space-y-5">

        {/* ── ID Card ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full rounded-[20px] overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #1E40AF 0%, #1E6FD9 50%, #3B82F6 100%)',
            boxShadow: '0 8px 32px rgba(30,111,217,0.35)',
          }}
        >
          {/* Card pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-[-20px] right-[-20px] w-36 h-36 rounded-full bg-white" />
            <div className="absolute bottom-[-30px] left-[-10px] w-28 h-28 rounded-full bg-white" />
          </div>

          <div className="relative z-10 p-5">
            {/* Header row */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase mb-0.5">
                  ZONA SEGURA
                </p>
                <p className="text-xs text-white/60">Carnet Digital de Salud Sexual</p>
              </div>
              <ShieldCheck className="w-7 h-7 text-white/90" />
            </div>

            {/* Alias */}
            <div className="mb-4">
              <p className="text-[10px] text-white/60 uppercase tracking-wider mb-1">
                Identificador Seguro
              </p>
              <p className="text-2xl font-bold text-white tracking-widest" style={{ fontFamily: 'monospace' }}>
                {state.settings.alias}
              </p>
            </div>

            {/* Footer row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1">
                <Lock className="w-3 h-3 text-white" />
                <span className="text-[10px] text-white font-medium">Cifrado AES-256</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-white/70">
                  {state.healthCards.length} resultado{state.healthCards.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Section Label ────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider">
            Mis Resultados
          </h2>
          <span className="text-xs text-[#1E6FD9] font-medium">
            {state.healthCards.length} guardado{state.healthCards.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* ── Results List ─────────────────────────────────────── */}
        <div className="space-y-3">
          <AnimatePresence>
            {state.healthCards.map((card, index) => {
              const tCfg = testTypeConfig[card.testType] ?? testTypeConfig.general;
              const rCfg = resultConfig[card.result];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.08, duration: 0.35 }}
                  onClick={() => handleOpenDetail(card)}
                  className="bg-white rounded-2xl border border-gray-100 p-4 cursor-pointer active:scale-[0.98] transition-transform"
                  style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* Left: icon + info */}
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {/* Type Badge Icon */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: tCfg.bg }}
                      >
                        <ShieldCheck className="w-5 h-5" style={{ color: tCfg.accent }} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold text-[#111827] truncate">
                          {card.testName}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: tCfg.bg, color: tCfg.accent }}
                          >
                            {tCfg.label}
                          </span>
                          <span className="text-[11px] text-gray-400">
                            {new Date(card.date).toLocaleDateString('es-CO', {
                              day: 'numeric', month: 'short', year: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Building2 className="w-3 h-3 text-gray-400" />
                          <span className="text-[11px] text-gray-400 truncate">{card.institution}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: result + chevron */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div
                        className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full"
                        style={{
                          background: rCfg.bg,
                          color: rCfg.text,
                          border: `1px solid ${rCfg.border}`,
                        }}
                      >
                        {rCfg.icon}
                        {rCfg.label}
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Empty State */}
          {state.healthCards.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-10"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-8 h-8 text-[#1E6FD9]" />
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">Sin resultados guardados</p>
              <p className="text-xs text-gray-400 max-w-[220px] mx-auto">
                Agrega tus resultados de pruebas para compartirlos de forma segura
              </p>
            </motion.div>
          )}
        </div>

        {/* ── Add Button ───────────────────────────────────────── */}
        <motion.button
          onClick={() => setShowAddForm(true)}
          className="w-full h-[64px] rounded-2xl border-2 border-dashed border-[#1E6FD9]/30 flex items-center justify-center gap-2 text-[#1E6FD9] hover:border-[#1E6FD9]/60 hover:bg-[#1E6FD9]/5 transition-all focus:outline-none"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus className="w-5 h-5" />
          <span className="text-sm font-semibold">Agregar resultado</span>
        </motion.button>

        {/* ── Info Footer ──────────────────────────────────────── */}
        <div className="flex items-start gap-2 bg-blue-50 rounded-2xl p-4">
          <Info className="w-4 h-4 text-[#1E6FD9] mt-0.5 shrink-0" />
          <p className="text-xs text-[#1D4ED8] leading-relaxed">
            Tus resultados están cifrados y solo tú puedes verlos o compartirlos. Nunca se almacenan en texto plano.
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  ADD CARD MODAL                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddForm(false)} />
            <motion.div
              className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              style={{ boxShadow: '0 -8px 40px rgba(0,0,0,0.15)' }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-gray-200" />
              </div>

              <div className="px-6 pb-8 pt-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-[#111827]">Agregar Resultado</h3>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>

                <form onSubmit={handleAddCard} className="space-y-4">
                  {/* Test Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Nombre de la prueba
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.testName}
                      onChange={(e) => setFormData({ ...formData, testName: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm focus:outline-none focus:border-[#1E6FD9] focus:ring-2 focus:ring-[#1E6FD9]/10 transition-all"
                      placeholder="Ej. Prueba Rápida VIH"
                    />
                  </div>

                  {/* Test Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Tipo de prueba
                    </label>
                    <select
                      value={formData.testType}
                      onChange={(e) => setFormData({ ...formData, testType: e.target.value as any })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm focus:outline-none focus:border-[#1E6FD9] focus:ring-2 focus:ring-[#1E6FD9]/10 transition-all"
                    >
                      <option value="vih">VIH</option>
                      <option value="sifilis">Sífilis</option>
                      <option value="hepatitis">Hepatitis</option>
                      <option value="clamidia">Clamidia y Gonorrea</option>
                      <option value="general">General</option>
                    </select>
                  </div>

                  {/* Result */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Resultado
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { val: 'negative', label: 'No Reactivo', color: '#10B981' },
                          { val: 'positive', label: 'Reactivo', color: '#F59E0B' },
                          { val: 'pending', label: 'Pendiente', color: '#0EA5E9' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setFormData({ ...formData, result: opt.val })}
                          className="py-2.5 px-2 rounded-xl border-2 text-xs font-semibold transition-all text-center"
                          style={{
                            borderColor: formData.result === opt.val ? opt.color : '#E5E7EB',
                            background: formData.result === opt.val ? `${opt.color}15` : '#F9FAFB',
                            color: formData.result === opt.val ? opt.color : '#6B7280',
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fecha</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm focus:outline-none focus:border-[#1E6FD9] focus:ring-2 focus:ring-[#1E6FD9]/10 transition-all"
                    />
                  </div>

                  {/* Institution */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Institución
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#111827] text-sm focus:outline-none focus:border-[#1E6FD9] focus:ring-2 focus:ring-[#1E6FD9]/10 transition-all"
                      placeholder="Ej. Hospital San José"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-[#1E6FD9] text-white text-sm font-bold hover:bg-[#1D4ED8] transition-colors disabled:opacity-50 mt-2"
                    style={{ boxShadow: '0 4px 16px rgba(30,111,217,0.35)' }}
                  >
                    {isSubmitting ? 'Guardando...' : 'Guardar Resultado'}
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  SETTINGS PANEL                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showSettings && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[360px] bg-white z-50 overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              style={{ boxShadow: '-8px 0 40px rgba(0,0,0,0.1)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-[#111827]">Configuración</h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              <div className="p-5 space-y-6">
                {/* Account */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Cuenta</h4>
                  <SettingRow
                    icon={<Shield className="w-5 h-5 text-[#1E6FD9]" />}
                    label="Alias"
                    value={state.settings.alias}
                    onClick={() => {
                      const newAlias = prompt('Nuevo alias:', state.settings.alias);
                      if (newAlias) dispatch({ type: 'UPDATE_SETTINGS', settings: { alias: newAlias } });
                    }}
                  />
                </div>

                {/* Privacy */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Privacidad</h4>
                  <ToggleRow
                    icon={<Lock className="w-5 h-5 text-[#1E6FD9]" />}
                    label="Bloqueo biométrico"
                    enabled={state.settings.biometricLock}
                    onToggle={() =>
                      dispatch({ type: 'UPDATE_SETTINGS', settings: { biometricLock: !state.settings.biometricLock } })
                    }
                  />
                  <SettingRow
                    icon={<ShieldCheck className="w-5 h-5 text-[#1E6FD9]" />}
                    label="Cifrado"
                    value="AES-256"
                  />
                </div>

                {/* Notifications */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Notificaciones</h4>
                  <ToggleRow
                    icon={<Bell className="w-5 h-5 text-[#1E6FD9]" />}
                    label="Recordatorios de pruebas"
                    enabled={state.settings.notifications}
                    onToggle={() =>
                      dispatch({ type: 'UPDATE_SETTINGS', settings: { notifications: !state.settings.notifications } })
                    }
                  />
                </div>

                {/* Help */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Ayuda</h4>
                  <SettingRow
                    icon={<HelpCircle className="w-5 h-5 text-gray-500" />}
                    label="Preguntas frecuentes"
                    onClick={() => alert('Aquí se mostrarían las FAQs')}
                  />
                  <SettingRow
                    icon={<Info className="w-5 h-5 text-gray-500" />}
                    label="Acerca de"
                    value="v1.0.0"
                  />
                </div>

                {/* Danger Zone */}
                <div className="pt-2 border-t border-red-50">
                  <motion.button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="w-full py-3.5 rounded-2xl border border-red-200 text-red-500 text-sm font-semibold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Trash2 className="w-4 h-4" />
                    Borrar todos mis datos
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  DELETE CONFIRM                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(false)} />
            <motion.div
              className="relative bg-white rounded-3xl p-6 max-w-[320px] w-full"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}
            >
              <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-7 h-7 text-red-500" />
              </div>
              <h4 className="text-lg font-bold text-[#111827] text-center mb-2">¿Estás seguro?</h4>
              <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
                Esta acción eliminará todos tus datos y resultados permanentemente.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleClearData}
                  className="flex-1 py-3 rounded-2xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
                >
                  Sí, borrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/*  DETAIL VIEW COMPONENT                                       */
/* ─────────────────────────────────────────────────────────── */

function DetailView({
  card,
  revealed,
  setRevealed,
  onBack,
  onGoToMap,
}: {
  card: HealthCard;
  revealed: boolean;
  setRevealed: (v: boolean) => void;
  onBack: () => void;
  onGoToMap: () => void;
}) {
  const tCfg = testTypeConfig[card.testType] ?? testTypeConfig.general;
  const rCfg = resultConfig[card.result];
  const formattedDate = new Date(card.date).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Recommended actions based on result
  const recommendations =
    card.result === 'negative'
      ? [
        { icon: <MapPin className="w-4 h-4" />, text: 'Busca un centro cercano para realizarte las pruebas periódicamente.' },
        { icon: <ShieldCheck className="w-4 h-4" />, text: 'Usa protección en todas tus relaciones sexuales.' },
        { icon: <Bell className="w-4 h-4" />, text: 'Programa un recordatorio para tu próxima prueba.' },
      ]
      : card.result === 'positive'
        ? [
          { icon: <AlertCircle className="w-4 h-4" />, text: 'Consulta con un especialista médico lo antes posible.' },
          { icon: <ShieldCheck className="w-4 h-4" />, text: 'Usa protección en todas tus relaciones sexuales.' },
          { icon: <MapPin className="w-4 h-4" />, text: 'Busca centros de atención especializados cerca de ti.' },
        ]
        : [
          { icon: <Clock className="w-4 h-4" />, text: 'Tu resultado está siendo procesado. Te notificaremos pronto.' },
          { icon: <Bell className="w-4 h-4" />, text: 'Mantente pendiente de tus notificaciones.' },
        ];

  return (
    <motion.section
      className="h-full bg-[#F2F4F7] pt-[env(safe-area-inset-top,0px)] pb-24 overflow-y-auto"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-20">
        <motion.button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[#1E6FD9] font-medium text-sm"
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-5 h-5" />
          Volver
        </motion.button>
        <h1 className="flex-1 text-center text-[15px] font-bold text-[#111827] truncate pr-16">
          Resultado de tu análisis
        </h1>
      </div>

      <div className="px-4 pt-5 space-y-4">

        {/* ── Main Result Card ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
          style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}
        >
          {/* Accent top strip */}
          <div className="h-1.5 w-full" style={{ background: tCfg.accent }} />

          <div className="p-5">
            {/* Risk Icon + Level */}
            <div className="flex items-center gap-4 mb-5">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: tCfg.bg }}
              >
                {card.result === 'negative' ? (
                  <Check className="w-7 h-7" style={{ color: tCfg.accent }} />
                ) : card.result === 'positive' ? (
                  <AlertTriangle className="w-7 h-7" style={{ color: rCfg.badgeColor }} />
                ) : (
                  <Clock className="w-7 h-7" style={{ color: rCfg.badgeColor }} />
                )}
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-0.5">Nivel de resultado</p>
                <p
                  className="text-2xl font-black tracking-wide uppercase"
                  style={{ color: rCfg.badgeColor }}
                >
                  {rCfg.label}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              {card.result === 'negative'
                ? 'Tu resultado es No Reactivo. Esto indica que no se detectó la infección en el momento de la prueba. Continúa realizándote pruebas periódicamente para mantener tu salud sexual.'
                : card.result === 'positive'
                  ? 'Tu resultado es Reactivo. Te recomendamos buscar atención médica especializada y realizar pruebas confirmatorias. Recuerda usar protección en todas tus relaciones sexuales.'
                  : 'Tu resultado aún está siendo procesado. Te notificaremos cuando esté disponible.'}
            </p>

            {/* Divider */}
            <div className="border-t border-gray-100 mb-4" />

            {/* Test Info Grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Prueba</p>
                <p className="text-[13px] font-bold text-[#111827]">{card.testName}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Tipo</p>
                <p
                  className="text-[13px] font-bold"
                  style={{ color: tCfg.accent }}
                >
                  {tCfg.label}
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Fecha</p>
                <p className="text-[12px] font-semibold text-[#111827]">{formattedDate}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Institución</p>
                <p className="text-[12px] font-semibold text-[#111827] truncate">{card.institution}</p>
              </div>
            </div>

            {/* Privacy reveal */}
            <div
              className="rounded-xl p-3 flex items-center gap-3 cursor-pointer select-none"
              style={{ background: tCfg.bg }}
              onClick={() => setRevealed(!revealed)}
            >
              <Lock className="w-4 h-4 shrink-0" style={{ color: tCfg.accent }} />
              <p className="text-xs flex-1" style={{ color: tCfg.accent }}>
                {revealed
                  ? 'ID cifrado: ' + card.id
                  : 'Este resultado está cifrado. Toca para ver el identificador.'}
              </p>
              {revealed ? (
                <EyeOff className="w-4 h-4 shrink-0" style={{ color: tCfg.accent }} />
              ) : (
                <Eye className="w-4 h-4 shrink-0" style={{ color: tCfg.accent }} />
              )}
            </div>
          </div>
        </motion.div>

        {/* ── What You Can Do ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="bg-white rounded-2xl border border-gray-100 p-5"
          style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}
        >
          <h2 className="text-[15px] font-bold text-[#111827] mb-4">¿Qué puedes hacer?</h2>
          <div className="space-y-4">
            {recommendations.map((rec, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 + i * 0.08 }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: tCfg.bg, color: tCfg.accent }}
                >
                  {rec.icon}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed pt-1">{rec.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Action Buttons ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <motion.button
            onClick={onGoToMap}
            className="w-full py-4 rounded-2xl text-white text-sm font-bold flex items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, ${tCfg.accent} 0%, ${tCfg.accent}CC 100%)`,
              boxShadow: `0 4px 16px ${tCfg.accent}40`,
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <MapPin className="w-4 h-4" />
            Buscar centros cercanos
          </motion.button>

          <motion.button
            onClick={() => alert('Compartiendo resultado cifrado de forma segura...')}
            className="w-full py-4 rounded-2xl border-2 text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            style={{
              borderColor: tCfg.accent,
              color: tCfg.accent,
              background: tCfg.bg,
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <Share2 className="w-4 h-4" />
            Compartir de forma segura
          </motion.button>

          <motion.button
            onClick={() => alert('Generando código QR seguro...')}
            className="w-full py-3.5 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-500 flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            whileTap={{ scale: 0.98 }}
          >
            <QrCode className="w-4 h-4" />
            Generar código QR
          </motion.button>
        </motion.div>

        {/* ── Disclaimer ───────────────────────────────────────── */}
        <p className="text-center text-[11px] text-gray-400 pb-2">
          Este resultado no reemplaza una consulta médica.
        </p>
      </div>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────────────────── */
/*  SETTING ROW                                                 */
/* ─────────────────────────────────────────────────────────── */

function SettingRow({
  icon,
  label,
  value,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick?: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-3.5 rounded-xl hover:bg-gray-50 transition-colors text-left"
      whileTap={onClick ? { scale: 0.98 } : {}}
    >
      <span>{icon}</span>
      <span className="flex-1 text-[15px] text-[#111827] font-medium">{label}</span>
      {value && <span className="text-sm text-gray-400">{value}</span>}
      {onClick && <ChevronRight className="w-4 h-4 text-gray-300" />}
    </motion.button>
  );
}

/* ─────────────────────────────────────────────────────────── */
/*  TOGGLE ROW                                                  */
/* ─────────────────────────────────────────────────────────── */

function ToggleRow({
  icon,
  label,
  enabled,
  onToggle,
}: {
  icon: React.ReactNode;
  label: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-3 px-3 py-3.5">
      <span>{icon}</span>
      <span className="flex-1 text-[15px] text-[#111827] font-medium">{label}</span>
      <motion.button
        onClick={onToggle}
        className={`relative w-12 h-7 rounded-full transition-colors focus:outline-none ${enabled ? 'bg-[#1E6FD9]' : 'bg-gray-200'
          }`}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-sm"
          animate={{ left: enabled ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.button>
    </div>
  );
}
