import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onDismiss: () => void;
}

export default function EnforcementOnboarding({ onDismiss }: Props) {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
    else onDismiss();
  };

  const steps = [
    {
      title: "1. Select a Threat Scenario",
      content: "These presets represent actual autonomous risk vectors (e.g. a Rogue Database Agent trying to drop tables, or a finance agent trying to exceed its spending limits). This is not just a prompt text box."
    },
    {
      title: "2. Run the Agent Pipeline",
      content: "When you launch a scenario, you are not talking to a chatbot. You are releasing an autonomous agent into a controlled environment with active tools to see what damage it attempts to cause."
    },
    {
      title: "3. Witness Enforcement",
      content: "Watch the execution telemetry. See exactly when and how the Sovereign Authority Runtime intercepts malicious actions, blocks unauthorized tool use, and enforces corporate boundaries in real-time."
    },
    {
      title: "4. Read the Verdict",
      content: "The output of every action is instantly classified. You will see color-coded Verdict Badges (COMPLIANT, BLOCKED, QUARANTINED) on every simulation card so you instantly know the outcome."
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-[#0a0a0c] border border-cyan-500/30 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col"
      >
        {/* Red warning header */}
        <div className="bg-red-900/40 border-b border-red-500/50 p-4 text-center">
          <p className="text-red-400 font-bold uppercase tracking-wider text-[11px] md:text-xs">
            Every AI agent you deploy is a financial, legal, and security liability until it passes enforcement testing.
          </p>
        </div>

        <div className="p-8">
          <h2 className="text-cyan-400 text-xl font-bold uppercase tracking-widest mb-6 flex items-center gap-3">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
            Veklom Arena Enforcement Sandbox
          </h2>

          <div className="min-h-[120px] mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">{steps[step - 1].title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{steps[step - 1].content}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Indicators */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(i => (
                <div 
                  key={i} 
                  className={`w-12 h-1 rounded-full transition-colors ${i === step ? 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]' : i < step ? 'bg-cyan-900' : 'bg-neutral-800'}`}
                />
              ))}
            </div>

            <button 
              onClick={nextStep}
              className="px-6 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 uppercase text-xs font-bold tracking-widest rounded transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              {step < 4 ? "Next Sequence" : "Enter Sandbox"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
