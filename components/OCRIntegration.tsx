
import React from 'react';
import { ArrowLeft, ScanLine, Camera, FileText, Clock, Check, AlertTriangle } from 'lucide-react';
import { Language } from '../types';

interface Props {
  onBack: () => void;
  lang: Language;
}

const OCRIntegration: React.FC<Props> = ({ onBack, lang }) => {
  
  const t = {
    vi: {
      title: 'Nhận diện OCR',
      subtitle: 'Hệ thống nhận diện tự động thời gian thực.',
      live: 'TRỰC TIẾP',
      scansToday: 'Lượt quét hôm nay',
      accuracy: 'Độ chính xác',
      exceptions: 'Ngoại lệ',
      transLog: 'Nhật ký giao dịch',
      export: 'Xuất dữ liệu',
      success: 'Thành công',
      review: 'Kiểm tra',
      plate: 'BIỂN SỐ',
      container: 'CONTAINER',
      verify: 'Xác thực thủ công'
    },
    en: {
      title: 'OCR Gate Vision',
      subtitle: 'Real-time automated identification system.',
      live: 'LIVE',
      scansToday: 'Scans Today',
      accuracy: 'Accuracy',
      exceptions: 'Exceptions',
      transLog: 'Transaction Log',
      export: 'Export',
      success: 'Success',
      review: 'Review',
      plate: 'PLATE',
      container: 'CONTAINER',
      verify: 'Verify Manually'
    }
  };

  const text = t[lang];

  const logs = [
    { id: 'TX-9821', time: '10:42:15', plate: '51C-882.91', container: 'MSKU-928172-3', gate: 'GATE-A1', status: text.success },
    { id: 'TX-9820', time: '10:41:02', plate: '29H-123.45', container: 'TGHU-123456-7', gate: 'GATE-B2', status: text.success },
    { id: 'TX-9819', time: '10:38:55', plate: '60C-991.22', container: 'BMOU-XXXXXX-X', gate: 'GATE-A1', status: text.review },
    { id: 'TX-9818', time: '10:35:10', plate: '51D-552.11', container: 'MSKU-551231-0', gate: 'GATE-C3', status: text.success },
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
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
          </h2>
          <p className="text-slate-500 text-sm">{text.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[600px]">
        {/* Camera Feed Section */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex-1 bg-black rounded-xl overflow-hidden relative shadow-lg border border-slate-800 group">
            {/* Mock Camera UI */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
               <span className="bg-red-600/80 text-white text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-sm animate-pulse">{text.live}</span>
               <span className="bg-black/50 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-sm">CAM-01: GATE A</span>
            </div>
            <div className="absolute top-4 right-4 z-10">
                <ScanLine className="text-white/50 w-6 h-6" />
            </div>
            
            {/* Mock Image Background */}
            <div className="w-full h-full bg-slate-900 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center grayscale"></div>
                <div className="border-2 border-dashed border-green-500/70 w-64 h-32 rounded absolute top-1/3 left-1/4 flex items-center justify-center">
                    <span className="bg-green-500 text-white text-xs font-bold px-1 absolute -top-3 left-2">{text.container}</span>
                </div>
                <div className="border-2 border-dashed border-indigo-500/70 w-40 h-12 rounded absolute bottom-1/4 right-1/3 flex items-center justify-center">
                    <span className="bg-indigo-500 text-white text-xs font-bold px-1 absolute -top-3 left-2">{text.plate}</span>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white/80 text-xs font-mono">
                   PROCESSING FRAME: #92837102 | LATENCY: 24ms | CONFIDENCE: 99.2%
                </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{text.scansToday}</div>
                <div className="text-2xl font-bold text-slate-800">1,248</div>
             </div>
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{text.accuracy}</div>
                <div className="text-2xl font-bold text-green-600">99.8%</div>
             </div>
             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{text.exceptions}</div>
                <div className="text-2xl font-bold text-amber-500">3</div>
             </div>
          </div>
        </div>

        {/* Log Feed */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
           <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
             <h3 className="font-bold text-slate-800 flex items-center gap-2">
               <FileText className="w-4 h-4 text-slate-400" /> {text.transLog}
             </h3>
             <button className="text-xs text-indigo-600 font-semibold hover:text-indigo-700">{text.export}</button>
           </div>
           <div className="flex-1 overflow-y-auto p-0">
              <div className="divide-y divide-slate-50">
                 {logs.map((log) => (
                   <div key={log.id} className="p-4 hover:bg-slate-50 transition-all border-l-4 border-transparent hover:border-indigo-500">
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-mono text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {log.time}</span>
                         <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${log.status === text.success ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                           {log.status}
                         </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                         <div>
                           <div className="text-[10px] text-slate-400 uppercase font-bold">{text.container}</div>
                           <div className="text-sm font-bold text-slate-800 font-mono">{log.container}</div>
                         </div>
                         <div>
                           <div className="text-[10px] text-slate-400 uppercase font-bold">{text.plate}</div>
                           <div className="text-sm font-bold text-slate-800 font-mono">{log.plate}</div>
                         </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
                        <div className="text-xs text-slate-500 font-medium">{log.gate}</div>
                        {log.status === text.review && (
                          <button className="text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded border border-amber-200 hover:bg-amber-100">{text.verify}</button>
                        )}
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default OCRIntegration;
