'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Send, X } from 'lucide-react';
import { Typography } from '@/components/ui/Typography';
import {
  NIA_INITIAL_GREETING,
  NIA_QUICK_PROMPTS,
  resolveNiaResponse,
} from '@/data/niaKnowledge';
import { siteConfig } from '@/config/site';
import { easings } from '@/config/animations';
import { durations } from '@/config/tokens';
import { useReducedMotionPreference } from '@/hooks/useReducedMotionPreference';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

/**
 * Minimal animated geometric spark emblem for Ask NIA.
 */
function NiaOrbIcon({ animate }: { animate: boolean }) {
  return (
    <span className="relative flex h-5 w-5 items-center justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`h-4 w-4 ${animate ? 'animate-[spin_10s_linear_infinite]' : ''}`}
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Compact dark floating "Ask NIA" pill trigger paired with an accessible
 * monochrome/editorial property assistant drawer.
 */
export function NiaAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greeting', sender: 'assistant', text: NIA_INITIAL_GREETING },
  ]);

  const prefersReducedMotion = useReducedMotionPreference();
  const msgCounterRef = useRef(0);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Periodically surface a subtle "Ask NIA" popup beside the icon after initial load
  useEffect(() => {
    if (isOpen) {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setShowPrompt(true);
    }, 3500);

    const hideTimer = window.setTimeout(() => {
      setShowPrompt(false);
    }, 9500);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const submitPrompt = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${++msgCounterRef.current}`,
      sender: 'user',
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `nia-${++msgCounterRef.current}`,
      sender: 'assistant',
      text: resolveNiaResponse(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setQuery('');
  };

  return (
    <>
      {/* Icon-Only Charcoal Trigger + Delayed "Ask NIA" Popup */}
      <div className="pointer-events-auto relative flex items-center">
        <AnimatePresence>
          {showPrompt && !isOpen && (
            <motion.button
              type="button"
              onClick={() => {
                setShowPrompt(false);
                setIsOpen(true);
              }}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: 10, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 6, scale: 0.96 }
              }
              transition={{ duration: durations.fast, ease: easings.architectural }}
              className="absolute right-full mr-3 cursor-pointer whitespace-nowrap rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium tracking-[0.02em] text-foreground shadow-[var(--token-shadow-overlay)] transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Ask NIA
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => {
            setShowPrompt(false);
            setIsOpen((v) => !v);
          }}
          aria-expanded={isOpen}
          aria-label={
            isOpen ? 'Close Ask NIA assistant' : 'Open Ask NIA property assistant'
          }
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: durations.base, ease: easings.architectural }}
          className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-inverse/20 bg-foreground text-inverse transition-transform duration-300 ease-out hover:scale-105 hover:bg-foreground-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
        >
          <NiaOrbIcon animate={!prefersReducedMotion && !isOpen} />
        </motion.button>
      </div>

      {/* Editorial Assistant Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="Nestoria Intelligence Assistant"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 14, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: durations.fast, ease: easings.architectural }}
            className="pointer-events-auto fixed right-4 bottom-20 z-[65] flex max-h-[75vh] w-[min(calc(100vw-2rem),390px)] flex-col overflow-hidden border border-border bg-background text-foreground sm:right-6 sm:bottom-22"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-inverse-border bg-foreground px-5 py-4 text-inverse">
              <div className="flex items-center gap-2.5">
                <NiaOrbIcon animate={false} />
                <div>
                  <Typography variant="body-sm" as="h3" tone="inverse" weight="medium">
                    Ask NIA
                  </Typography>
                  <Typography variant="caption" tone="inverse-muted" className="block text-[11px]">
                    Nestoria Property Advisory
                  </Typography>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close NIA assistant"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-inverse/20 text-inverse transition-colors hover:border-inverse hover:bg-inverse hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Conversation History */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-background-alt p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-foreground text-inverse'
                        : 'border border-border bg-background text-foreground'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Suggested Quick Queries */}
              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {NIA_QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => submitPrompt(prompt)}
                      className="cursor-pointer border border-border bg-background px-2.5 py-1.5 text-xs text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-inverse"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Advisor Escalation Strip */}
            <div className="flex items-center justify-between border-t border-border bg-background px-4 py-2 text-xs text-foreground-muted">
              <Link
                href="/projects"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 font-medium text-foreground hover:underline underline-offset-4"
              >
                <span>Browse Projects</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:underline underline-offset-4"
              >
                Speak via WhatsApp
              </a>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitPrompt(query);
              }}
              className="flex items-center gap-2 border-t border-border bg-background p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about projects, NA titles, site visits..."
                aria-label="Ask NIA a question"
                className="flex-1 border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground-subtle focus:border-foreground focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center bg-foreground text-inverse transition-colors hover:bg-foreground-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
