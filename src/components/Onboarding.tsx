import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Target, Clock, Zap, ArrowRight, Sparkles } from 'lucide-react';

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState({
    main_goal: '',
    wake_up_time: '07:00',
    org_level: ''
  });
  const { completeOnboarding } = useAppStore();

  const steps = [
    {
      title: "Qual seu objetivo principal?",
      icon: <Target className="text-indigo-400" size={48} />,
      options: [
        { id: 'productivity', label: 'Ser mais produtivo', desc: 'Focar no que realmente importa' },
        { id: 'health', label: 'Cuidar da saúde', desc: 'Hábitos saudáveis e exercícios' },
        { id: 'mindset', label: 'Equilíbrio mental', desc: 'Meditação e autoconhecimento' }
      ],
      field: 'main_goal'
    },
    {
      title: "Que horas você costuma acordar?",
      icon: <Clock className="text-purple-400" size={48} />,
      type: 'time',
      field: 'wake_up_time'
    },
    {
      title: "Como você se avalia hoje?",
      icon: <Zap className="text-amber-400" size={48} />,
      options: [
        { id: 'beginner', label: 'Iniciante', desc: 'Tenho dificuldade em manter rotinas' },
        { id: 'intermediate', label: 'Intermediário', desc: 'Já tenho alguns hábitos' },
        { id: 'pro', label: 'Pro', desc: 'Sou muito organizado' }
      ],
      field: 'org_level'
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      completeOnboarding(prefs);
    }
  };

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[32px] shadow-2xl relative z-10"
      >
        <div className="flex justify-center mb-8">
          <motion.div
            key={step}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-6 bg-white/5 rounded-3xl border border-white/10"
          >
            {currentStep.icon}
          </motion.div>
        </div>

        <h2 className="text-3xl font-bold text-white text-center mb-10 tracking-tight">
          {currentStep.title}
        </h2>

        <div className="space-y-4 mb-12">
          {currentStep.options ? (
            currentStep.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPrefs({ ...prefs, [currentStep.field]: opt.id })}
                className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 group ${
                  prefs[currentStep.field as keyof typeof prefs] === opt.id
                    ? 'bg-indigo-600/20 border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.2)]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold text-lg">{opt.label}</div>
                    <div className="text-slate-400 text-sm mt-1">{opt.desc}</div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    prefs[currentStep.field as keyof typeof prefs] === opt.id
                      ? 'border-indigo-500 bg-indigo-500'
                      : 'border-white/10'
                  }`}>
                    {prefs[currentStep.field as keyof typeof prefs] === opt.id && <ArrowRight size={14} className="text-white" />}
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="flex justify-center">
              <input 
                type="time" 
                value={prefs.wake_up_time}
                onChange={(e) => setPrefs({ ...prefs, wake_up_time: e.target.value })}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-4xl font-bold text-white text-center focus:border-indigo-500/50 focus:ring-0 transition-all"
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-indigo-500' : 'w-2 bg-white/10'
                }`} 
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={!prefs[currentStep.field as keyof typeof prefs]}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-2 group"
          >
            {step === steps.length - 1 ? 'Começar Jornada' : 'Próximo'}
            {step === steps.length - 1 ? <Sparkles size={20} /> : <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
