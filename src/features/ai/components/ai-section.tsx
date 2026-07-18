'use client';

import { useChat }   from 'ai/react';
import { motion }    from 'framer-motion';
import { Send, Bot } from 'lucide-react';
import { Button }    from '@/shared/ui/button';
import { Badge }     from '@/shared/ui/badge';

export function AiSection() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/ai',
  });

  return (
    <section
      id="ai"
      className="py-32 px-4 gradient-mesh"
      aria-labelledby="ai-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4"><Bot size={12} className="mr-1" /> AI Integrada</Badge>
          <h2
            id="ai-heading"
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Asistente
            <span className="text-gradient"> inteligente</span>
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg">
            Powered by GPT-4o-mini con streaming en tiempo real desde el edge.
          </p>
        </motion.div>

        <div className="glass rounded-3xl p-6 space-y-4">
          {/* Messages */}
          <div
            className="min-h-[220px] max-h-[340px] overflow-y-auto space-y-3 pr-1"
            role="log"
            aria-live="polite"
            aria-label="Conversación con la IA"
          >
            {messages.length === 0 && (
              <p className="text-center text-[var(--color-text-muted)] text-sm mt-8">
                Haz una pregunta para comenzar…
              </p>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${ m.role === 'user' ? 'justify-end' : 'justify-start' }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    m.role === 'user'
                      ? 'bg-[var(--color-accent)] text-white'
                      : 'glass text-[var(--color-text)]'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="glass rounded-2xl px-4 py-2 text-sm text-[var(--color-text-muted)]">
                  <span aria-label="Escribiendo">●●●</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex gap-2"
            aria-label="Enviar mensaje a la IA"
          >
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Escribe tu pregunta…"
              className="flex-1 rounded-xl px-4 py-2 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
              aria-label="Mensaje para la IA"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              aria-label="Enviar mensaje"
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
