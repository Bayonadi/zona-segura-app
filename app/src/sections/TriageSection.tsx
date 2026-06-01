import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ShieldCheck, AlertCircle, AlertTriangle, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import GlassCard from '@/components/GlassCard';
import PulseButton from '@/components/PulseButton';
import { suggestedPrompts } from '@/data/mockData';
import type { Message } from '@/types';

let messageId = 0;

export default function TriageSection() {
  const { state, dispatch } = useApp();
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatMessages, isTyping]);

  const addMessage = useCallback((msg: Omit<Message, 'id' | 'timestamp'>) => {
    const newMsg: Message = {
      ...msg,
      id: `msg-${++messageId}`,
      timestamp: new Date(),
    };
    dispatch({ type: 'ADD_MESSAGE', message: newMsg });
  }, [dispatch]);

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text) return;

    // Add user message
    addMessage({ role: 'user', content: text });
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          userId: state.userId,
          chatHistory: state.chatMessages,
        }),
      });

      const data = await response.json();

      if (data.risk) {
        addMessage({
          role: 'ai',
          content: data.text,
          isRiskCard: true,
          riskLevel: data.risk.riskLevel,
          recommendedTests: data.risk.tests || [],
          riskDescription: data.risk.description,
        });
        dispatch({
          type: 'SET_TRIAGE_RESULT',
          result: {
            riskLevel: data.risk.riskLevel,
            description: data.risk.description || data.text,
            recommendedTests: data.risk.tests || [],
          },
        });
      } else {
        addMessage({
          role: 'ai',
          content: data.text,
        });
      }
    } catch (error) {
      console.error('Error enviando mensaje:', error);
      addMessage({
        role: 'ai',
        content: 'Hubo un error al procesar tu mensaje. Por favor, intenta de nuevo más tarde.',
      });
    } finally {
      setIsTyping(false);
    }
  }, [inputValue, addMessage, dispatch, state.userId, state.chatMessages]);

  const handlePromptClick = useCallback((prompt: string) => {
    setInputValue(prompt);
    inputRef.current?.focus();
  }, []);

  const handleViewMap = useCallback(() => {
    dispatch({ type: 'SET_TAB', tab: 'map' });
  }, [dispatch]);

  // Initial welcome message
  useEffect(() => {
    if (state.chatMessages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        addMessage({
          role: 'ai',
          content: 'Hola. Estoy aquí para ayudarte, sin juzgar y de forma completamente anónima. ¿Te gustaría contarme qué te preocupa? Puedes ser tan directo como necesites.',
        });
        setIsTyping(false);
      }, 800);
    }
  }, []);

  return (
    <section className="h-full flex flex-col bg-gradient-to-b from-[#141414] to-[#221814] pt-[env(safe-area-inset-top,0px)]">
      {/* Header */}
      <div className="shrink-0 h-14 bg-[#221814]/90 backdrop-blur-xl border-b border-[#DCC8A5]/8 flex items-center px-4 gap-3 z-10">
        <div className="relative">
          <img
            src="/images/chat-avatar.png"
            alt="Avatar del Asistente Zona Segura"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#8A9570] rounded-full border-2 border-[#221814] animate-pulse" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-[#F5F5F0]">Asistente Zona Segura</h2>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-[#8A9570] rounded-full" />
            <span className="text-[11px] text-[#8A9570]">En línea</span>
          </div>
        </div>
        <ShieldCheck className="w-5 h-5 text-[#8A9570]" />
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {state.chatMessages.map((msg) => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'ai' && (
                <img
                  src="/images/chat-avatar.png"
                  alt=""
                  className="w-7 h-7 rounded-full object-cover self-end mr-2 shrink-0"
                />
              )}
              <div className={`max-w-[85%] ${msg.role === 'user' ? 'max-w-[80%]' : ''}`}>
                {msg.isRiskCard ? (
                  <RiskCard
                    riskLevel={msg.riskLevel!}
                    description={msg.riskDescription || msg.content}
                    tests={msg.recommendedTests || []}
                    onViewMap={handleViewMap}
                  />
                ) : (
                  <div
                    className={`px-4 py-3 text-[15px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#C4674F] text-[#F5F5F0] rounded-[20px] rounded-tr-[6px] shadow-md'
                        : 'bg-[#EDE6D9] text-[#1A1410] rounded-[20px] rounded-tl-[6px]'
                    }`}
                  >
                    {msg.content}
                  </div>
                )}
                <span className={`text-[10px] text-[rgba(245,245,240,0.35)] mt-1 block ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2"
            >
              <img
                src="/images/chat-avatar.png"
                alt=""
                className="w-7 h-7 rounded-full object-cover self-end"
              />
              <div className="bg-[#EDE6D9] rounded-[20px] rounded-tl-[6px] px-4 py-3">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-[#1A1410]/40 rounded-full"
                      animate={{ scale: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Suggested Prompts */}
        {state.chatMessages.length === 1 && !isTyping && (
          <motion.div
            className="flex gap-2 overflow-x-auto pb-2 pt-1 scrollbar-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {suggestedPrompts.map((prompt, i) => (
              <motion.button
                key={prompt}
                onClick={() => handlePromptClick(prompt)}
                className="shrink-0 px-4 py-2 rounded-2xl bg-[#DCC8A5] text-[#1A1410] text-xs font-medium whitespace-nowrap hover:bg-[#E8C4A0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {prompt}
              </motion.button>
            ))}
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="shrink-0 bg-[#221814] border-t border-[#DCC8A5]/8 px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe tus síntomas o preocupaciones..."
              className="w-full h-12 px-4 pr-10 rounded-[20px] bg-[#221814] border border-[#DCC8A5]/15 text-[#F5F5F0] placeholder:text-[rgba(245,245,240,0.35)] text-[15px] focus:outline-none focus:border-[#C4674F]/40 focus:ring-1 focus:ring-[#C4674F]/20 transition-all"
            />
          </div>
          <motion.button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="w-11 h-11 rounded-full bg-[#C4674F] flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
          >
            <Send className="w-5 h-5 text-[#F5F5F0] ml-0.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

/* Risk Assessment Card */
function RiskCard({
  riskLevel,
  description,
  tests,
  onViewMap,
}: {
  riskLevel: 'low' | 'medium' | 'high';
  description: string;
  tests: string[];
  onViewMap: () => void;
}) {
  const config = {
    low: {
      bg: 'bg-[#8A9570]/15',
      border: 'border-l-[3px] border-l-[#8A9570]',
      badgeBg: 'bg-[#8A9570]/20',
      badgeText: 'text-[#8A9570]',
      badgeIcon: <Check className="w-3.5 h-3.5" />,
      badgeLabel: 'Riesgo Bajo',
    },
    medium: {
      bg: 'bg-[#D4A853]/15',
      border: 'border-l-[3px] border-l-[#D4A853]',
      badgeBg: 'bg-[#D4A853]/20',
      badgeText: 'text-[#D4A853]',
      badgeIcon: <AlertCircle className="w-3.5 h-3.5" />,
      badgeLabel: 'Riesgo Moderado',
    },
    high: {
      bg: 'bg-[#C4674F]/15',
      border: 'border-l-[3px] border-l-[#C4674F]',
      badgeBg: 'bg-[#C4674F]/20',
      badgeText: 'text-[#C4674F]',
      badgeIcon: <AlertTriangle className="w-3.5 h-3.5" />,
      badgeLabel: 'Riesgo Alto — Recomendamos atención',
    },
  };

  const c = config[riskLevel];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <GlassCard variant="light" className={`${c.bg} ${c.border} rounded-l-[4px]`} padding="md">
        {/* Risk Badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${c.badgeBg} ${c.badgeText} text-xs font-medium mb-3`}>
          {c.badgeIcon}
          {c.badgeLabel}
        </div>

        {/* Description */}
        <p className="text-[#1A1410] text-[15px] leading-relaxed mb-4">
          {description}
        </p>

        {/* Recommended Tests */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-[#1A1410]/60 uppercase tracking-wider mb-2">
            Pruebas recomendadas
          </p>
          <div className="space-y-2">
            {tests.map((test, i) => (
              <motion.div
                key={test}
                className="flex items-center gap-2 text-sm text-[#1A1410]/80"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <Check className="w-4 h-4 text-[#8A9570] shrink-0" />
                {test}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <PulseButton variant="secondary" size="sm" fullWidth onClick={onViewMap}>
          Ver dónde hacerme estas pruebas
        </PulseButton>
      </GlassCard>
    </motion.div>
  );
}
