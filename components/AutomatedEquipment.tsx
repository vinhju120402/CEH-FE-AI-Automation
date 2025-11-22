
import React, { useState } from 'react';
import { ArrowLeft, ArrowRightLeft, Ship, Truck, Box, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import AutoGate from './AutoGate';

interface Props {
  onBack: () => void;
  lang: Language;
}

const AutomatedEquipment: React.FC<Props> = ({ onBack, lang }) => {
  const [subModule, setSubModule] = useState<string | null>(null);
  
  const t = {
    vi: {
      title: 'Thiết bị Tự động',
      subtitle: 'Giám sát và điều khiển đội thiết bị theo thời gian thực.',
      gate: 'Cổng Tự động',
      gateDesc: 'Hệ thống Smart Gate quản lý làn xe và giao nhận.',
      qc: 'Cẩu bờ (QC)',
      qcDesc: 'Điều khiển cẩu STS và giám sát hiệu suất.',
      rtg: 'Cẩu bãi (RTG)',
      rtgDesc: 'Quản lý cẩu khung giàn bánh lốp tự động.',
      itv: 'Xe trung chuyển',
      itvDesc: 'Đội xe vận chuyển nội bộ tự hành.',
      access: 'Truy cập',
      developing: 'Đang phát triển'
    },
    en: {
      title: 'Automated Equipment',
      subtitle: 'Real-time monitoring and control fleet.',
      gate: 'Auto Gate',
      gateDesc: 'Smart Gate system for lane management and interchange.',
      qc: 'Quay Crane (QC)',
      qcDesc: 'STS crane control and performance monitoring.',
      rtg: 'Yard Crane (RTG)',
      rtgDesc: 'Automated rubber tyred gantry crane management.',
      itv: 'Internal Trucks',
      itvDesc: 'Autonomous internal transfer vehicle fleet.',
      access: 'Access',
      developing: 'In Development'
    }
  };

  const text = t[lang];

  // If a sub-module is selected, render it
  if (subModule === 'auto-gate') {
    return <AutoGate lang={lang} onBack={() => setSubModule(null)} />;
  }

  const equipmentList = [
    { 
      id: 'auto-gate', 
      name: text.gate, 
      desc: text.gateDesc, 
      icon: ArrowRightLeft, 
      active: true,
      color: 'indigo'
    },
    { 
      id: 'qc', 
      name: text.qc, 
      desc: text.qcDesc, 
      icon: Ship, 
      active: false,
      color: 'blue'
    },
    { 
      id: 'rtg', 
      name: text.rtg, 
      desc: text.rtgDesc, 
      icon: Box, 
      active: false,
      color: 'emerald'
    },
    { 
      id: 'itv', 
      name: text.itv, 
      desc: text.itvDesc, 
      icon: Truck, 
      active: false,
      color: 'amber'
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            {text.title}
          </h2>
          <p className="text-slate-500 text-sm">{text.subtitle}</p>
        </div>
      </div>

      {/* Sub-modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {equipmentList.map((item) => {
           const Icon = item.icon;
           return (
            <div 
              key={item.id}
              onClick={() => item.active && setSubModule(item.id)}
              className={`
                group relative p-6 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 overflow-hidden
                ${item.active ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : 'opacity-70 cursor-not-allowed grayscale-[0.5]'}
              `}
            >
              <div className="flex items-start justify-between mb-4">
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${item.color}-50 text-${item.color}-600`}>
                    <Icon className="w-6 h-6" />
                 </div>
                 {item.active ? (
                   <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <ChevronRight className="w-5 h-5" />
                   </div>
                 ) : (
                    <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-400 px-2 py-1 rounded">
                      {text.developing}
                    </span>
                 )}
              </div>
              
              <h3 className={`text-lg font-bold mb-2 ${item.active ? 'text-slate-800 group-hover:text-indigo-700' : 'text-slate-500'}`}>
                {item.name}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
           );
        })}
      </div>
    </div>
  );
};

export default AutomatedEquipment;
