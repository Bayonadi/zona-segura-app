import { motion } from 'framer-motion';
import { Lock, Shield, MapPin, MessageSquare, CreditCard, ChevronRight, Users, Star, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import GradientText from '@/components/GradientText';
import PulseButton from '@/components/PulseButton';
import FloatingOrb from '@/components/FloatingOrb';

const stats = [
  { value: '12,400+', label: 'Personas ayudadas', icon: <Users className="w-5 h-5 text-[#C4674F]" /> },
  { value: '98%', label: 'Satisfacción', icon: <Star className="w-5 h-5 text-[#D4956B]" /> },
  { value: '< 2 min', label: 'Tiempo de respuesta', icon: <Zap className="w-5 h-5 text-[#8A9570]" /> },
  { value: '100%', label: 'Anónimo', icon: <Shield className="w-5 h-5 text-[#DCC8A5]" /> },
];

const features = [
  {
    icon: <MessageSquare className="w-6 h-6 text-[#C4674F]" />,
    title: 'Chat IA sin juicios',
    desc: 'Habla libremente con nuestra IA. Evalúa síntomas, resuelve dudas y recibe orientación personalizada al instante.',
    tab: 'triage' as const,
    color: '#C4674F',
  },
  {
    icon: <MapPin className="w-6 h-6 text-[#D4956B]" />,
    title: 'Encuentra centros cerca',
    desc: 'Localiza hospitales, farmacias y ONGs con pruebas rápidas y confidenciales en tu ciudad.',
    tab: 'map' as const,
    color: '#D4956B',
  },
  {
    icon: <CreditCard className="w-6 h-6 text-[#8A9570]" />,
    title: 'Carnet digital cifrado',
    desc: 'Guarda tus resultados de pruebas de forma segura y cifrada. Solo tú puedes acceder a ellos.',
    tab: 'card' as const,
    color: '#8A9570',
  },
];

const steps = [
  { num: '01', title: 'Entra anónimamente', desc: 'Sin nombre real, sin datos personales. Solo tú y tu salud.' },
  { num: '02', title: 'Habla con la IA', desc: 'Describe tus síntomas o dudas sin filtros. Recibe orientación inmediata.' },
  { num: '03', title: 'Encuentra dónde hacerte pruebas', desc: 'Centros cercanos, con horarios, servicios y si son gratuitos.' },
  { num: '04', title: 'Guarda tus resultados', desc: 'Tu carnet digital cifrado, accesible solo para ti, siempre.' },
];

export default function WelcomeSection() {
  const { dispatch } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#141414] to-[#1a1210] overflow-y-auto">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <FloatingOrb size={400} gradient="sunset" top="-100px" left="-120px" opacity={0.07} delay={0} />
        <FloatingOrb size={300} gradient="skin"   top="60px"  right="-80px" opacity={0.05} delay={1.5} />

        <div className="relative z-10 max-w-7xl mx-auto px-8 pt-16 pb-20 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left – copy */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8A9570]/12 border border-[#8A9570]/20 mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Shield className="w-4 h-4 text-[#8A9570]" />
              <span className="text-xs font-medium tracking-widest uppercase text-[rgba(245,245,240,0.72)]">
                100% Anónimo · Sin Juicios · Gratuito
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl xl:text-6xl font-medium leading-[1.08] tracking-[-0.02em] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <GradientText gradient="sunset">
                Tu salud sexual,<br />tu decisión
              </GradientText>
            </motion.h1>

            <motion.p
              className="text-lg text-[rgba(245,245,240,0.65)] leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Aquí nadie te juzga. Habla con nuestra IA, encuentra dónde hacerte pruebas,
              y guarda tus resultados de forma completamente cifrada.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <PulseButton
                variant="primary" size="lg" pulse
                onClick={() => dispatch({ type: 'SET_TAB', tab: 'triage' })}
              >
                Hablar con la IA
              </PulseButton>

              <motion.button
                className="flex items-center gap-2 py-3 px-6 rounded-2xl border border-[#DCC8A5]/25 text-[#F5F5F0] text-base font-medium transition-all hover:bg-[#DCC8A5]/8 hover:border-[#DCC8A5]/40"
                onClick={() => dispatch({ type: 'SET_TAB', tab: 'map' })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Ver centros cercanos
                <ChevronRight className="w-4 h-4 opacity-60" />
              </motion.button>
            </motion.div>

            <motion.div
              className="flex items-center gap-2 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Lock className="w-3.5 h-3.5 text-[rgba(245,245,240,0.3)]" />
              <p className="text-sm text-[rgba(245,245,240,0.35)]">
                Nada de lo que compartas se guarda en nuestros servidores.
              </p>
            </motion.div>
          </div>

          {/* Right – illustration / stats mini grid */}
          <motion.div
            className="hidden lg:grid grid-cols-2 gap-4 mt-0"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-[#221814]/80 border border-[#DCC8A5]/10 rounded-2xl p-5 flex flex-col gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -2, borderColor: 'rgba(220,200,165,0.22)' }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#2E1F16] flex items-center justify-center">
                  {s.icon}
                </div>
                <p className="text-2xl font-bold text-[#F5F5F0]">{s.value}</p>
                <p className="text-xs text-[rgba(245,245,240,0.5)]">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STATS — mobile only ── */}
      <section className="lg:hidden px-6 pb-8">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#221814] border border-[#DCC8A5]/10 rounded-2xl p-4 flex flex-col gap-2">
              {s.icon}
              <p className="text-xl font-bold text-[#F5F5F0]">{s.value}</p>
              <p className="text-xs text-[rgba(245,245,240,0.5)]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold text-[#F5F5F0] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Todo lo que necesitas en un lugar
          </h2>
          <p className="text-base text-[rgba(245,245,240,0.5)] max-w-xl mx-auto">
            Diseñado para que puedas cuidar tu salud sin miedo, sin vergüenza y sin dejar rastro.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group bg-[#1e1510] border border-[#DCC8A5]/10 rounded-3xl p-6 flex flex-col gap-4 cursor-pointer transition-all hover:border-[#DCC8A5]/25"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => dispatch({ type: 'SET_TAB', tab: f.tab })}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${f.color}18` }}>
                {f.icon}
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#F5F5F0] mb-1.5">{f.title}</h3>
                <p className="text-sm text-[rgba(245,245,240,0.55)] leading-relaxed">{f.desc}</p>
              </div>
              <div className="mt-auto flex items-center gap-1 text-xs font-medium" style={{ color: f.color }}>
                Ir a {f.title.split(' ')[0]} <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-[#1a1210]/60 border-y border-[#DCC8A5]/8">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold text-[#F5F5F0] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              ¿Cómo funciona?
            </h2>
            <p className="text-sm text-[rgba(245,245,240,0.45)]">
              Cuatro pasos simples para cuidar tu salud con total privacidad
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="text-5xl font-black text-[#C4674F]/12 mb-3 leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {s.num}
                </div>
                <h3 className="text-sm font-semibold text-[#F5F5F0] mb-2">{s.title}</h3>
                <p className="text-sm text-[rgba(245,245,240,0.45)] leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="max-w-7xl mx-auto px-8 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#2E1F16] to-[#221814] border border-[#DCC8A5]/12 rounded-3xl px-8 py-12"
        >
          <h2 className="text-3xl font-semibold text-[#F5F5F0] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Tu salud no puede esperar
          </h2>
          <p className="text-base text-[rgba(245,245,240,0.5)] mb-8 max-w-md mx-auto">
            Empieza ahora. Es completamente anónimo, gratis y sin registro.
          </p>
          <PulseButton
            variant="primary" size="lg" pulse
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'triage' })}
          >
            Comenzar ahora
          </PulseButton>
        </motion.div>
      </section>
    </div>
  );
}
