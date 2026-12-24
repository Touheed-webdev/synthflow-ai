import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I need coding skills to build workflows?",
    a: "Not at all. SynthFlow provides pre-built templates and a visual editor so anyone can launch automations in minutes.",
  },
  {
    q: "Is my company data used to train AI models?",
    a: "No. We maintain strict zero-data-retention agreements with our inference providers, meaning your prompts and documents remain 100% private.",
  },
  {
    q: "Can I switch between monthly and yearly billing later?",
    a: "Yes, you can upgrade, downgrade, or change your billing cycle anytime from your workspace settings with prorated credits.",
  },
  {
    q: "What happens if I exceed my monthly AI runs?",
    a: "We will notify you at 80% usage. Your workflows will never pause unexpectedly—you can either upgrade or pay a small overage rate.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center tracking-tight mb-12">
          Frequently asked questions
        </h2>

        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
