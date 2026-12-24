import { useState } from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthly: 19,
    yearly: 15,
    description: "For solo founders automating daily tasks.",
    features: ["1,000 AI runs / month", "5 active workflows", "Standard email support"],
    popular: false,
  },
  {
    name: "Pro",
    monthly: 49,
    yearly: 39,
    description: "For growing teams needing unlimited power.",
    features: ["15,000 AI runs / month", "Unlimited workflows", "Slack & HubSpot integrations", "Priority 24/7 support"],
    popular: true,
  },
  {
    name: "Enterprise",
    monthly: 129,
    yearly: 99,
    description: "For organizations with strict security needs.",
    features: ["Unlimited AI runs", "Custom LLM fine-tuning", "Dedicated account manager", "SOC2 & SSO compliance"],
    popular: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Start free for 14 days. Upgrade or cancel anytime with one click.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !annual
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                annual
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Yearly
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-semibold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col justify-between border transition-all ${
                plan.popular
                  ? "border-indigo-600 bg-white dark:bg-slate-900 shadow-xl shadow-indigo-500/10"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">{plan.description}</p>

                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">
                    ${annual ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#waitlist"
                className={`w-full py-3 rounded-xl text-center text-sm font-semibold transition-colors ${
                  plan.popular
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                }`}
              >
                Start Free Trial
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
