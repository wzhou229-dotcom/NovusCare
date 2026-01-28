'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Navigation2, 
  Globe, 
  Activity, 
  ShieldCheck, 
  AlertCircle,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

// --- 1. 基础组件：双语渲染积木 ---
// 逻辑：如果选的不是英语，则显示小字英语对照
const BilingualText = ({ main, sub, lang, center = true }: { main: string, sub: string, lang: string, center?: boolean }) => (
  <div className={`flex flex-col gap-1 ${center ? 'items-center text-center' : 'items-start text-left'}`}>
    <h1 className="text-2xl font-black text-[#0F172A] leading-tight">{main}</h1>
    {lang !== 'en' && sub && (
      <p className="text-slate-400 italic text-[10px] font-bold uppercase tracking-[0.2em]">
        {sub}
      </p>
    )}
  </div>
);

// --- 2. 多语言内容数据库 ---
const i18nContent: any = {
  en: {
    steps: [
      { main: "Medical Navigator", sub: "", desc: "Expert guidance through complex healthcare systems." },
      { main: "Resource Finder", sub: "", desc: "Understanding the difference between ER, Urgent Care, and GPs." },
      { main: "Smart Records", sub: "", desc: "Translating your symptoms into professional medical context." },
      { main: "Legal Disclaimer", sub: "", desc: "Important information regarding our AI medical support." }
    ],
    disclaimer: "I understand that Novus Care provides informational support and is not a substitute for professional medical diagnosis."
  },
  zh: {
    steps: [
      { main: "医疗导航", sub: "Medical Navigator", desc: "带您精准穿梭于复杂的医疗系统之中。" },
      { main: "资源分级", sub: "Resource Finder", desc: "快速识别全科医生、急诊与紧急护理中心的差异。" },
      { main: "智能病历", sub: "Smart Records", desc: "将您的症状描述转化为专业的医疗英语术语。" },
      { main: "法律合规", sub: "Legal Disclaimer", desc: "在使用我们的 AI 医疗支持前，请阅读重要声明。" }
    ],
    disclaimer: "我理解 Novus Care 仅提供信息支持，不能替代专业的医疗诊断。"
  },
  ja: {
    steps: [
      { main: "医療ナビゲーター", sub: "Medical Navigator", desc: "複雑な医療システムを専門的にガイドします。" },
      { main: "リソース検索", sub: "Resource Finder", desc: "ER、緊急ケア、GPの違いを理解しましょう。" },
      { main: "スマート記録", sub: "Smart Records", desc: "あなたの症状を専門的な医療文脈に翻訳します。" },
      { main: "免責事項", sub: "Legal Disclaimer", desc: "AI医療サポートに関する重要な情報です。" }
    ],
    disclaimer: "Novus Careは情報提供のみを行い、専門的な診断の代わりにはならないことを理解しています。"
  },
  ko: {
    steps: [
      { main: "의료 네비게이터", sub: "Medical Navigator", desc: "복잡한 의료 시스템을 전문가처럼 안내합니다." },
      { main: "리소스 가이드", sub: "Resource Finder", desc: "응급실, 긴급 치료, 일반의(GP)의 차이를 이해하세요." },
      { main: "스마트 기록", sub: "Smart Records", desc: "증상을 전문적인 의료 용어로 변환해 드립니다." },
      { main: "법적 고지", sub: "Legal Disclaimer", desc: "AI 의료 지원에 관한 중요 정보입니다." }
    ],
    disclaimer: "Novus Care는 정보 제공만을 목적으로 하며 전문적인 진단을 대신할 수 없음을 이해합니다."
  },
  es: {
    steps: [
      { main: "Navegador Médico", sub: "Medical Navigator", desc: "Guía experta a través de sistemas de salud complejos." },
      { main: "Buscador de Recursos", sub: "Resource Finder", desc: "Entienda la diferencia entre Urgencias y Médicos Generales." },
      { main: "Registros Inteligentes", sub: "Smart Records", desc: "Traduzca sus síntomas al contexto médico profesional." },
      { main: "Aviso Legal", sub: "Legal Disclaimer", desc: "Información importante sobre nuestro soporte médico AI." }
    ],
    disclaimer: "Entiendo que Novus Care brinda apoyo informativo y no sustituye un diagnóstico médico profesional."
  }
};

export default function App() {
  const router = useRouter();
  const [step, setStep] = useState(0); 
  const [selectedLang, setSelectedLang] = useState('en');
  const [isAgreed, setIsAgreed] = useState(false);

  // --- 子组件 0: 启动页 ---
  const GlobalTapestry = () => (
    <div onClick={() => setStep(1)} className="h-full flex flex-col items-center justify-center p-8 relative overflow-hidden bg-[#FFF9F2] cursor-pointer">
      <div className="relative z-10 flex flex-col items-center">
        <div className="bg-[#0F766E] p-7 rounded-[2.5rem] text-white shadow-2xl mb-8 animate-bounce">
          <Navigation2 size={56} fill="currentColor" />
        </div>
        <h1 className="text-4xl font-black text-[#0F172A] tracking-tighter mb-2">Novus Care</h1>
        <p className="text-[#0F766E] font-bold tracking-[0.4em] text-[10px] uppercase">Medical Navigator</p>
      </div>
      <div className="absolute bottom-16 text-slate-300 text-[10px] font-black tracking-[0.5em] uppercase">Tap to Begin</div>
    </div>
  );

  // --- 子组件 1: 语言选择 ---
  const LanguageGrid = () => {
    const langs = [
      { id: 'en', name: 'English', sub: 'Primary' },
      { id: 'zh', name: '简体中文', sub: 'Mandarin' },
      { id: 'ja', name: '日本語', sub: 'Japanese' },
      { id: 'ko', name: '한국어', sub: 'Korean' },
      { id: 'es', name: 'Español', sub: 'Spanish' }
    ];
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-[#FFF9F2]">
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-2xl w-full">
          <div className="flex justify-center mb-6 text-[#0F766E]"><Globe size={32} /></div>
          <h2 className="text-2xl font-black text-center mb-8 text-[#0F172A]">Select Language</h2>
          <div className="grid grid-cols-2 gap-3">
            {langs.map(l => (
              <button key={l.id} onClick={() => { setSelectedLang(l.id); setStep(2); }}
                className="p-5 rounded-[2rem] bg-white border border-slate-100 hover:border-[#0F766E] transition-all text-center group shadow-sm">
                <div className="font-black text-slate-800 group-hover:text-[#0F766E]">{l.name}</div>
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{l.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // --- 子组件 2-5: 功能介绍 ---
  const OnboardingStep = () => {
    const uiConfigs = [
      { id: 2, icon: <Navigation2 />, color: "bg-[#2DD4BF]/20" },
      { id: 3, icon: <ShieldCheck />, color: "bg-[#FDBA74]/20" },
      { id: 4, icon: <Activity />, color: "bg-[#2DD4BF]/20" },
      { id: 5, icon: <AlertCircle />, color: "bg-red-50" }
    ];
    
    const contentSource = i18nContent[selectedLang] || i18nContent['en'];
    const currentContent = contentSource.steps[step - 2];
    const currentUI = uiConfigs[step - 2];
    const isLast = step === 5;

    return (
      <div className="h-full flex flex-col p-8 bg-[#FFF9F2]">
        <div className="flex gap-2 mb-12">
          {[2,3,4,5].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${step >= i ? 'flex-1 bg-[#0F766E]' : 'w-4 bg-slate-200'}`} />
          ))}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className={`relative p-10 rounded-[3rem] text-[#0F766E] mb-10 ${currentUI.color}`}>
            {React.cloneElement(currentUI.icon as React.ReactElement, { size: 64, className: "relative z-10" })}
          </div>
          
          <BilingualText 
            main={currentContent.main} 
            sub={currentContent.sub} 
            lang={selectedLang} 
          />
          
          <p className="mt-6 text-slate-500 font-medium leading-relaxed max-w-[260px]">
            {currentContent.desc}
          </p>

          {isLast && (
            <div onClick={() => setIsAgreed(!isAgreed)} className="mt-8 p-4 bg-white border border-slate-100 rounded-[1.5rem] flex items-start gap-3 text-left cursor-pointer shadow-sm">
              <div className={`mt-0.5 ${isAgreed ? 'text-[#0F766E]' : 'text-slate-200'}`}>
                <CheckCircle2 size={20} fill={isAgreed ? 'currentColor' : 'none'} />
              </div>
              <p className="text-[10px] text-slate-400 font-medium leading-normal">{contentSource.disclaimer}</p>
            </div>
          )}
        </div>

        <button disabled={isLast && !isAgreed} onClick={() => step < 5 ? setStep(step + 1) : router.push('/dashboard')}
          className={`w-full py-5 rounded-[2rem] font-black shadow-xl flex items-center justify-center gap-3 transition-all ${
            isLast && !isAgreed ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#0F766E] text-white active:scale-95'
          }`}>
          {isLast ? (selectedLang === 'zh' ? "开始导航" : "START NAVIGATOR") : (selectedLang === 'zh' ? "继续" : "CONTINUE")} 
          <ArrowRight size={20} />
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center font-sans">
      <div className="w-full max-w-[400px] h-screen sm:h-[800px] bg-white sm:rounded-[3rem] shadow-2xl overflow-hidden relative border-[8px] border-slate-800">
        {step === 0 && <GlobalTapestry />}
        {step === 1 && <LanguageGrid />}
        {step >= 2 && <OnboardingStep />}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50 hidden sm:block" />
      </div>
    </div>
  );
}