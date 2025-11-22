import React from 'react';
import { ModuleItem } from '../types';
import { ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  item: ModuleItem;
  onClick: (id: string) => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ item, onClick }) => {
  const Icon = item.icon;
  
  return (
    <button 
      onClick={() => onClick(item.id)}
      className="group relative flex flex-col items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full overflow-hidden w-full text-left"
    >
      {/* Decorative Gradient Background on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon Box */}
      <div className="relative z-10 w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-indigo-600 flex items-center justify-center mb-5 transition-colors duration-300 shadow-inner border border-slate-100 group-hover:border-indigo-500">
        <Icon className="w-7 h-7 text-slate-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 w-full">
        <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-700 transition-colors">
          {item.label}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
          {item.description || 'Truy cập module quản lý và vận hành hệ thống.'}
        </p>
        
        {/* Action Indicator */}
        <div className="flex items-center text-sm font-semibold text-indigo-500 opacity-0 transform translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Truy cập <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </button>
  );
};

export default ModuleCard;