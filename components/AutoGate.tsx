
import React, { useState, useMemo } from 'react';
import { ArrowLeft, Box, Video, AlertCircle, Check, MoreVertical, ChevronLeft, ChevronRight, Search, Edit, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import { Language } from '../types';

interface Props {
  onBack: () => void;
  lang: Language;
}

// Mock Data Types
interface ComparisonRow {
  label: string;
  ocr: string;
  order: string;
  status: 'match' | 'mismatch' | 'warning';
  message?: string;
}

interface LaneDetail {
  id: number;
  name: string;
  time: string;
  status: string;
  vehicle: string;
  type: 'in' | 'out';
  state: 'idle' | 'success' | 'warning' | 'error';
  vehicleClass?: string;
  
  // Detailed Data
  containerInput?: string;
  orderInfo?: {
    session: string;
    time: string;
    pin: string;
    seal: string;
    vgm: string;
    note: string;
    returnEmpty: boolean;
  };
  comparison?: ComparisonRow[];
  images?: {
    main: string;
    thumbnails: string[];
  }
}

const AutoGate: React.FC<Props> = ({ onBack, lang }) => {
  const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');
  const [selectedLaneId, setSelectedLaneId] = useState<number>(4);

  const t = {
    vi: {
      image: 'Hình ảnh',
      video: 'Video',
      vehicleId: 'Số xe',
      containerId: 'Số Container',
      load: 'Nạp',
      orderInfo: 'Thông tin lệnh',
      session: 'Số Phiên',
      pin: 'Số Pin',
      seal: 'Số seal',
      vgm: 'VGM',
      note: 'Ghi chú',
      returnEmpty: 'Trả rỗng',
      adjust: 'Điều chỉnh',
      compareInfo: 'Thông tin đối chiếu',
      ocrInfo: 'Thông tin OCR',
      orderData: 'Thông tin lệnh',
      criteria: 'Tiêu chí',
      statusResult: 'Trạng thái / Chi tiết lệch', // New column header
      front: 'Mặt trước',
      back: 'Mặt sau',
      roof: 'Mặt nóc',
      left: 'Vách trái',
      right: 'Vách phải',
      detail: 'Chi tiết / Seal',
      cam01: 'Camera 01',
      match: 'Khớp',
      mismatch: 'Không khớp',
      waiting: 'Đang chờ xe...',
    },
    en: {
      image: 'Image',
      video: 'Video',
      vehicleId: 'Vehicle No',
      containerId: 'Container No',
      load: 'Load',
      orderInfo: 'Order Information',
      session: 'Session ID',
      pin: 'Pin No',
      seal: 'Seal No',
      vgm: 'VGM',
      note: 'Note',
      returnEmpty: 'Return Empty',
      adjust: 'Adjust',
      compareInfo: 'Comparison Info',
      ocrInfo: 'OCR Info',
      orderData: 'Order Data',
      criteria: 'Criteria',
      statusResult: 'Status / Mismatch Detail', // New column header
      front: 'Front',
      back: 'Back',
      roof: 'Roof',
      left: 'Left Wall',
      right: 'Right Wall',
      detail: 'Detail / Seal',
      cam01: 'Camera 01',
      match: 'Match',
      mismatch: 'Mismatch',
      waiting: 'Waiting for vehicle...',
    }
  };

  const text = t[lang];

  // Mock Data Definition
  const lanesData: LaneDetail[] = [
    { 
      id: 1, name: 'Cổng vào 01', time: '00:00', status: '--', vehicle: '---', type: 'in', state: 'idle',
      images: {
        main: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=2000&q=80', // Empty road
        thumbnails: Array(6).fill('https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=300&q=60')
      }
    },
    { 
      id: 2, name: 'Cổng vào 02', time: '00:30', status: 'Chờ giám định', vehicle: '51L-88941', type: 'in', state: 'warning', vehicleClass: 'text-emerald-600',
      containerInput: 'TGHU829102',
      orderInfo: { session: 'SMG21102001', time: '15:30:00 21/10', pin: 'SMG-001', seal: 'DS4441', vgm: '12000', note: 'Chờ giám định vỏ', returnEmpty: false },
      comparison: [
        { label: 'Số container', ocr: 'TGHU8291023', order: 'TGHU8291023', status: 'match', message: text.match },
        { label: 'ISO', ocr: '22G1', order: '22G1', status: 'match', message: text.match },
        { label: 'Tình trạng vỏ', ocr: 'Móp méo', order: 'Nguyên vẹn', status: 'warning', message: 'Cần giám định' }
      ],
      images: {
         main: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=80',
         thumbnails: Array(6).fill('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=300&q=60')
      }
    },
    { 
      id: 3, name: 'Cổng vào 03', time: '01:43', status: 'Sai số mooc', vehicle: '30C-22432', type: 'in', state: 'error', vehicleClass: 'text-emerald-600',
      containerInput: 'MSKU912831',
      orderInfo: { session: 'SMG21102002', time: '14:15:22 21/10', pin: 'SMG-002', seal: 'DS9912', vgm: '30500', note: 'Sai biển số rơ mooc', returnEmpty: false },
      comparison: [
         { label: 'Số xe', ocr: '30C-22432', order: '30C-22432', status: 'match', message: text.match },
         { label: 'Rơ mooc', ocr: '29R-012.34', order: '29R-999.99', status: 'mismatch', message: 'Sai biển số' }
      ],
       images: {
         main: 'https://images.unsplash.com/photo-1501700493788-fa1c4df9e138?auto=format&fit=crop&w=2000&q=80',
         thumbnails: Array(6).fill('https://images.unsplash.com/photo-1501700493788-fa1c4df9e138?auto=format&fit=crop&w=300&q=60')
      }
    },
    { 
      id: 4, name: 'Cổng ra 04', time: '03:14', status: 'Sai số container', vehicle: '30C-42421', type: 'out', state: 'error', vehicleClass: 'text-emerald-600',
      containerInput: 'MAGU5327082',
      orderInfo: { session: 'SMG211020250003', time: '15:45:22 21/10/2025', pin: 'SMG211025-003', seal: 'DS42507', vgm: '28000', note: 'Sai số container', returnEmpty: true },
      comparison: [
        { label: 'Số container', ocr: 'MAGU5327082', order: 'MAGU5327083', status: 'mismatch', message: 'Sai ký tự cuối (2 vs 3)' },
        { label: 'ISO', ocr: '45G1', order: '45G1', status: 'match', message: text.match },
        { label: 'Số đăng kiểm', ocr: '09/2025', order: '09/2025', status: 'match', message: text.match },
      ],
       images: {
         main: 'https://images.unsplash.com/photo-1494412651409-ae4bee50a54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
         thumbnails: [
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=60',
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=60',
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=60',
            'https://images.unsplash.com/photo-1494412651409-ae4bee50a54b?auto=format&fit=crop&w=300&q=60',
            'https://images.unsplash.com/photo-1494412651409-ae4bee50a54b?auto=format&fit=crop&w=300&q=60',
            'https://images.unsplash.com/photo-1626264157006-425a3eb2790b?auto=format&fit=crop&w=300&q=60'
         ]
      }
    },
    { 
      id: 5, name: 'Cổng ra 05', time: '05:07', status: 'Không tìm thấy lệnh', vehicle: '30C-57145', type: 'out', state: 'error', vehicleClass: 'text-emerald-600',
      containerInput: 'TCLU482910',
      orderInfo: { session: '---', time: '---', pin: '---', seal: '---', vgm: '---', note: 'Chưa có lệnh hạ', returnEmpty: false },
      comparison: [
         { label: 'Số container', ocr: 'TCLU482910', order: '---', status: 'mismatch', message: 'Không có dữ liệu' }
      ],
      images: {
         main: 'https://images.unsplash.com/photo-1519923041107-e462998110f1?auto=format&fit=crop&w=2000&q=80',
         thumbnails: Array(6).fill('https://images.unsplash.com/photo-1519923041107-e462998110f1?auto=format&fit=crop&w=300&q=60')
      }
    },
    { 
      id: 6, name: 'Cổng ra 06', time: '00:17', status: 'Chờ giám định', vehicle: '30C-24468', type: 'out', state: 'warning', vehicleClass: 'text-emerald-600',
      containerInput: 'WHLU213921',
      orderInfo: { session: 'SMG21102006', time: '16:20:00 21/10', pin: 'SMG-006', seal: 'DS1112', vgm: '22000', note: 'Cảnh báo seal', returnEmpty: false },
      comparison: [
         { label: 'Số seal', ocr: 'Mất dấu', order: 'DS1112', status: 'warning', message: 'Không đọc được seal' },
         { label: 'Container', ocr: 'WHLU213921', order: 'WHLU213921', status: 'match', message: text.match }
      ],
      images: {
         main: 'https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=2000&q=80',
         thumbnails: Array(6).fill('https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=300&q=60')
      }
    },
  ];

  // Get current selected lane data
  const currentLane = useMemo(() => 
    lanesData.find(l => l.id === selectedLaneId) || lanesData[0]
  , [selectedLaneId]);

  const isIdle = currentLane.state === 'idle';

  return (
    <div className="flex h-[calc(100vh-80px)] bg-slate-50 overflow-hidden text-sm">
      {/* Left Sidebar: Lane List */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <button onClick={onBack} className="hover:bg-slate-100 p-1 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </button>
          <h2 className="font-bold text-slate-700 text-lg">Danh sách cổng</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {lanesData.map((lane) => (
            <div 
              key={lane.id}
              onClick={() => setSelectedLaneId(lane.id)}
              className={`
                relative p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md
                ${selectedLaneId === lane.id 
                  ? 'bg-sky-50 border-sky-200 shadow-sm' 
                  : 'bg-white border-slate-200 hover:border-sky-200'}
              `}
            >
              {selectedLaneId === lane.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-sky-500 rounded-l-lg"></div>
              )}
              
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded ${selectedLaneId === lane.id ? 'bg-sky-200 text-sky-700' : 'bg-slate-100 text-slate-500'}`}>
                    <Box className="w-4 h-4" />
                  </div>
                  <span className={`font-bold ${selectedLaneId === lane.id ? 'text-sky-900' : 'text-slate-700'}`}>
                    {lane.name}
                  </span>
                </div>
                <span className="text-slate-400 text-xs font-medium">{lane.time}</span>
              </div>

              <div className="flex justify-between items-end mt-2">
                <div>
                   <div className="text-[10px] text-slate-400 uppercase font-semibold mb-0.5">Tình trạng</div>
                   <div className={`text-xs font-medium truncate max-w-[120px] ${
                     lane.state === 'error' ? 'text-red-500' : 
                     lane.state === 'warning' ? 'text-amber-600' : 'text-slate-400'
                   }`}>
                     {lane.status}
                   </div>
                </div>
                <div className="text-right">
                   <div className="text-[10px] text-slate-400 uppercase font-semibold mb-0.5">Số xe</div>
                   <div className={`font-bold font-mono ${lane.vehicleClass || 'text-slate-300'}`}>
                     {lane.vehicle}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Content: Details */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Upper Section: Visuals */}
        <div className="h-[55%] flex flex-col bg-white border-b border-slate-200 p-4">
           {/* Tabs */}
           <div className="flex gap-6 border-b border-slate-100 mb-4">
              <button 
                className={`pb-2 font-bold text-sm flex items-center gap-2 transition-colors ${activeTab === 'image' ? 'text-sky-600 border-b-2 border-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
                onClick={() => setActiveTab('image')}
              >
                 <ImageIcon className="w-4 h-4" /> {text.image}
              </button>
              <button 
                className={`pb-2 font-bold text-sm flex items-center gap-2 transition-colors ${activeTab === 'video' ? 'text-sky-600 border-b-2 border-sky-600' : 'text-slate-400 hover:text-slate-600'}`}
                onClick={() => setActiveTab('video')}
              >
                 <Video className="w-4 h-4" /> {text.video}
              </button>
           </div>

           {/* Main Viewer */}
           <div className="flex-1 flex gap-4 min-h-0">
              {/* Main Large Image */}
              <div className="flex-1 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center relative bg-slate-50 group overflow-hidden">
                 {isIdle ? (
                   <div className="text-slate-400 flex flex-col items-center gap-2">
                      <Video className="w-12 h-12 opacity-50" />
                      <span>{text.waiting}</span>
                   </div>
                 ) : (
                   <img 
                     src={currentLane.images?.main} 
                     alt="Container Main"
                     className="object-contain max-h-full max-w-full drop-shadow-2xl"
                   />
                 )}
                 
                 <button className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow hover:bg-white text-slate-600">
                   <ChevronLeft className="w-5 h-5" />
                 </button>
                 <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow hover:bg-white text-slate-600">
                   <ChevronRight className="w-5 h-5" />
                 </button>
                 <div className="absolute bottom-4 text-white text-xs font-mono bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                   {text.cam01}
                 </div>
              </div>
           </div>

           {/* Thumbnails Row (6 Items) */}
           <div className="h-24 mt-4 grid grid-cols-6 gap-4">
              {[
                { label: text.front, img: currentLane.images?.thumbnails[0] },
                { label: text.back, img: currentLane.images?.thumbnails[1] },
                { label: text.roof, img: currentLane.images?.thumbnails[2] },
                { label: text.left, img: currentLane.images?.thumbnails[3] },
                { label: text.right, img: currentLane.images?.thumbnails[4] },
                { label: text.detail, img: currentLane.images?.thumbnails[5] }, 
              ].map((item, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-1 bg-white flex flex-col gap-1 cursor-pointer hover:border-sky-500 transition-colors">
                   <div className="flex-1 bg-slate-100 overflow-hidden rounded relative flex items-center justify-center">
                      {isIdle ? (
                         <div className="w-full h-full bg-slate-100" />
                      ) : (
                         <>
                           <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-black/5 text-white flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                              <Search className="w-4 h-4 drop-shadow" />
                           </div>
                         </>
                      )}
                   </div>
                   <div className="text-[10px] text-center font-medium text-slate-500">{item.label}</div>
                </div>
              ))}
           </div>
        </div>

        {/* Lower Section: Inputs & Info */}
        <div className="flex-1 bg-slate-50 p-4 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Input Bar */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex gap-4 items-end">
               <div className="flex-1">
                 <label className="block text-xs font-semibold text-slate-500 mb-1 ml-1">{text.vehicleId}</label>
                 <input 
                   type="text" 
                   value={isIdle ? '' : currentLane.vehicle}
                   readOnly 
                   className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-800 font-bold focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                 />
               </div>
               <div className="flex-1">
                 <label className="block text-xs font-semibold text-slate-500 mb-1 ml-1">{text.containerId}</label>
                 <input 
                   type="text" 
                   placeholder={text.containerId}
                   value={currentLane.containerInput || ''}
                   readOnly
                   className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-800 font-bold focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                 />
               </div>
               <button className="px-6 py-2 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-md shadow-sm shadow-sky-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled={isIdle}>
                 {text.load}
               </button>
            </div>

            {/* Info & Compare Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Order Info Card */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                 <div className="px-4 py-3 border-b border-slate-100 font-bold text-slate-700 flex items-center gap-2 bg-slate-50/50">
                    {text.orderInfo}
                 </div>
                 <div className="p-4 space-y-4">
                    {isIdle || !currentLane.orderInfo ? (
                       <div className="text-center py-8 text-slate-400 italic">{text.waiting}</div>
                    ) : (
                    <>
                      <div className="flex justify-between items-start">
                        <div>
                            <span className="text-xs text-slate-400 block mb-0.5">{text.session}</span>
                            <span className="font-bold text-slate-800">{currentLane.orderInfo.session}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-slate-400 block mb-0.5">Time</span>
                            <span className="font-bold text-slate-800">{currentLane.orderInfo.time}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                          <div>
                            <span className="text-xs text-slate-400 block mb-0.5">{text.pin}</span>
                            <span className="font-bold text-slate-800">{currentLane.orderInfo.pin}</span>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400 block mb-0.5">{text.seal}</span>
                            <span className="font-bold text-slate-800">{currentLane.orderInfo.seal}</span>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400 block mb-0.5">{text.vgm}</span>
                            <span className="font-bold text-slate-800">{currentLane.orderInfo.vgm}</span>
                          </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div>
                            <span className="text-xs text-slate-400 block mb-0.5">{text.note}</span>
                            <span className={`font-bold ${currentLane.state === 'error' ? 'text-red-500' : 'text-slate-700'}`}>
                              {currentLane.orderInfo.note}
                            </span>
                        </div>
                        {currentLane.orderInfo.returnEmpty && (
                          <div className="font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded text-xs">
                            {text.returnEmpty}
                          </div>
                        )}
                      </div>
                    </>
                    )}
                 </div>
              </div>

              {/* Comparison & Action Card */}
              <div className="flex flex-col gap-4">
                 <div className="flex justify-end">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-sky-500 text-white text-xs font-bold rounded hover:bg-sky-600 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed" disabled={isIdle}>
                       <Edit className="w-3 h-3" /> {text.adjust}
                    </button>
                 </div>

                 <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex-1">
                    <div className="px-4 py-3 border-b border-slate-100 font-bold text-slate-700 bg-slate-50/50">
                       {text.compareInfo}
                    </div>
                    
                    {/* Table */}
                    <table className="w-full text-xs">
                       <thead>
                          <tr className="bg-sky-600 text-white">
                             <th className="p-2 text-left font-semibold uppercase tracking-wider w-1/4">{text.criteria}</th>
                             <th className="p-2 text-left font-semibold uppercase tracking-wider w-1/4">{text.ocrInfo}</th>
                             <th className="p-2 text-left font-semibold uppercase tracking-wider bg-sky-700 w-1/4">{text.orderData}</th>
                             <th className="p-2 text-left font-semibold uppercase tracking-wider w-1/4">{text.statusResult}</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-100">
                          {isIdle || !currentLane.comparison ? (
                             <tr>
                               <td colSpan={4} className="p-4 text-center text-slate-400 italic">{text.waiting}</td>
                             </tr>
                          ) : (
                             currentLane.comparison.map((row, idx) => (
                               <tr key={idx} className="hover:bg-slate-50">
                                 <td className="p-3 text-slate-500 font-medium">{row.label}</td>
                                 <td className="p-3 font-bold text-slate-700">{row.ocr}</td>
                                 <td className={`p-3 font-bold ${row.status === 'mismatch' ? 'text-red-600 bg-red-50/50' : 'text-slate-700'}`}>
                                   {row.order}
                                 </td>
                                 <td className="p-3">
                                   <div className="flex items-center gap-1">
                                      {row.status === 'match' && <Check className="w-3 h-3 text-green-500" />}
                                      {row.status === 'mismatch' && <AlertCircle className="w-3 h-3 text-red-500" />}
                                      {row.status === 'warning' && <AlertTriangle className="w-3 h-3 text-amber-500" />}
                                      <span className={`font-semibold ${
                                        row.status === 'match' ? 'text-green-600' : 
                                        row.status === 'mismatch' ? 'text-red-500' : 'text-amber-600'
                                      }`}>
                                        {row.message}
                                      </span>
                                   </div>
                                 </td>
                               </tr>
                             ))
                          )}
                       </tbody>
                    </table>
                 </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AutoGate;
