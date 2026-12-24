import { motion } from "framer-motion";
import { Zap, ShieldCheck, Layers, Bot } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Custom AI Workflows",
    description: "Chain prompts, webhooks, and spreadsheets together with a visual drag-and-drop builder.",
  },
  {
    icon: Zap,
    title: "Sub-Second Responses",
    description: "Edge-cached inference delivers real-time completions directly inside your existing tools.",
  },
  {
    icon: ShieldCheck,
    title: "SOC2 & Zero-Retention",
    description: "Your company data is encrypted at rest and never used to train third-party AI models.",
  },
  {
    icon: Layers,
    title: "50+ Native Integrations",
    description: "Sync effortlessly with Slack, Notion, HubSpot, Linear, and Google Workspace in two clicks.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Built for teams that ship fast
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Everything you need to turn repetitive manual operations into reliable automated pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
