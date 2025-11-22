
import React, { useState } from 'react';
import ModuleCard from './components/ModuleCard';
import AutomatedEquipment from './components/AutomatedEquipment';
import PredictivePlanning from './components/PredictivePlanning';
import OCRIntegration from './components/OCRIntegration';
import { ModuleItem, Language } from './types';
import { Cog, Sparkles, ScanLine, Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('vi');

  // Translations for main menu
  const translations = {
    vi: {
      equipLabel: 'Thiết bị Tự động',
      equipDesc: 'Điều khiển thiết bị tự động hóa cảng biển thông minh.',
      predLabel: 'Kế hoạch Dự báo',
      predDesc: 'Dự đoán luồng hàng và lập kế hoạch vận hành tối ưu.',
      ocrLabel: 'Nhận diện OCR',
      ocrDesc: 'Nhận diện container và biển số xe tự động thời gian thực.',
      subsystem: 'Phân hệ lõi',
    },
    en: {
      equipLabel: 'Automated Equipment',
      equipDesc: 'Real-time monitoring and control of automated port equipment.',
      predLabel: 'Predictive Planning',
      predDesc: 'AI-driven cargo flow prediction and operation optimization.',
      ocrLabel: 'OCR Integration',
      ocrDesc: 'Real-time automated container and license plate recognition.',
      subsystem: 'Core Subsystem',
    }
  };

  const t = translations[lang];

  // Specific "AI - AUTOMATION" items
  const aiModules: ModuleItem[] = [
    {
      id: 'auto-equip',
      label: t.equipLabel,
      description: t.equipDesc,
      icon: Cog, 
    },
    {
      id: 'pred-plan',
      label: t.predLabel,
      description: t.predDesc,
      icon: Sparkles, 
    },
    {
      id: 'ocr',
      label: t.ocrLabel,
      description: t.ocrDesc,
      icon: ScanLine, 
    },
  ];

  // Render the specific module content if selected
  const renderContent = () => {
    switch (activeModule) {
      case 'auto-equip':
        return <AutomatedEquipment lang={lang} onBack={() => setActiveModule(null)} />;
      case 'pred-plan':
        return <PredictivePlanning lang={lang} onBack={() => setActiveModule(null)} />;
      case 'ocr':
        return <OCRIntegration lang={lang} onBack={() => setActiveModule(null)} />;
      default:
        return (
           <div className="w-full max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0 mt-8">
              {aiModules.map((item) => (
                <ModuleCard key={item.id} item={item} onClick={setActiveModule} />
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative overflow-hidden flex flex-col">
        {/* Decorative Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-indigo-50/80 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-0 w-64 h-64 bg-violet-100/40 rounded-full blur-3xl pointer-events-none" />

        {/* Minimal Top Header */}
        <header className="relative z-20 px-6 md:px-12 py-6 flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveModule(null)}>
                <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
                    <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                    <div className="text-indigo-900 font-black text-xl md:text-2xl tracking-tight leading-none uppercase">
                        AI - AUTOMATION
                    </div>
                    <div className="text-slate-400 text-[0.65rem] font-bold tracking-widest uppercase mt-0.5">
                        {t.subsystem}
                    </div>
                </div>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center bg-white rounded-full p-1 shadow-sm border border-slate-200">
               <button 
                 onClick={() => setLang('vi')}
                 className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'vi' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 VI
               </button>
               <button 
                 onClick={() => setLang('en')}
                 className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 EN
               </button>
            </div>
        </header>

        {/* Main Content - Centered */}
        <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 pb-20">
          {renderContent()}
        </main>
    </div>
  );
};

export default App;
