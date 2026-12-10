import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Send, X } from 'lucide-react';
import { BUSINESS_CONTACT, buildWhatsAppUrl } from '../data/projects';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

const QUICK_PROMPTS = [
  'Hello Aarjay Homes, I would like a turnkey quote per sq.ft for a custom home in Ernakulam.',
  'I have a residential plot in Kochi and want to schedule a site inspection.',
  'Can you share your turnkey construction packages and recent completed homes?',
];

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState(QUICK_PROMPTS[0]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            role="dialog"
            aria-label="WhatsApp quick inquiry"
            className="w-[310px] sm:w-[340px] bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden origin-bottom-right"
          >
            <div className="bg-[#0B2545] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-sm font-semibold">Aarjay Homes on WhatsApp</p>
                <p className="text-xs text-blue-200 font-mono tabular-nums">
                  {BUSINESS_CONTACT.phoneDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp quick chat"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-blue-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Select a topic or type your plot details to start a direct WhatsApp conversation
                with our Ernakulam consultation desk.
              </p>

              <div className="space-y-1.5">
                {QUICK_PROMPTS.map((prompt) => {
                  const selected = customMessage === prompt;
                  return (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setCustomMessage(prompt)}
                      className={`w-full text-left px-3 py-2 text-xs rounded-md border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#F8FAFC] border-[#1E40AF] text-[#0B2545] font-medium'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {prompt}
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="wa-custom-message" className="sr-only">
                  WhatsApp message
                </label>
                <textarea
                  id="wa-custom-message"
                  rows={2}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-[#1E40AF] resize-none"
                />
              </div>

              <a
                href={buildWhatsAppUrl(customMessage.trim() || QUICK_PROMPTS[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Continue to WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open WhatsApp consultation chat"
        className="inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}
