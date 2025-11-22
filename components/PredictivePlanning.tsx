
import React, { useState, useMemo } from 'react';
import { ArrowLeft, TrendingUp, Calendar, Ship, Layers, ArrowRight, X, Anchor, MapPin, Box, Thermometer, AlertTriangle, Container, CheckCircle, Clock, Filter } from 'lucide-react';
import { Language } from '../types';

interface Props {
  onBack: () => void;
  lang: Language;
}

interface ShipData {
  id: string;
  name: string;
  eta: string;
  status: string;
  type: string;
  // Detail fields
  imo: string;
  callSign: string;
  flag: string;
  origin: string;
  nextPort: string;
  capacity: string;
  cargo: {
    total: number;
    import: number;
    export: number;
    reefer: number; // Hàng lạnh
    dg: number; // Hàng nguy hiểm
    transshipment: number; // Trung chuyển
  };
  delayReason?: string;
}

const PredictivePlanning: React.FC<Props> = ({ onBack, lang }) => {
  const [selectedShip, setSelectedShip] = useState<ShipData | null>(null);
  const [selectedShift, setSelectedShift] = useState<'all' | '1' | '2' | '3'>('all');
  
  const t = {
    vi: {
      title: 'Kế hoạch Dự báo',
      subtitle: 'Tối ưu hóa nguồn lực và dự báo luồng hàng bằng AI.',
      throughput: 'Sản lượng dự kiến',
      kpiOnTime: 'Tàu đúng giờ',
      kpiDelayed: 'Tàu đến trễ',
      kpiEarly: 'Tàu đến sớm',
      schedule: 'Lịch tàu đến',
      viewSchedule: 'Xem lịch chi tiết',
      delayed: 'Trễ',
      onTime: 'Đúng giờ',
      early: 'Sớm',
      filterShift: 'Lọc theo ca',
      allShifts: 'Tất cả các ca',
      shift1: 'Ca 1 (06:00 - 14:00)',
      shift2: 'Ca 2 (14:00 - 22:00)',
      shift3: 'Ca 3 (22:00 - 06:00)',
      // Detail Modal
      shipDetails: 'Thông tin Tàu & Hàng hóa',
      vesselInfo: 'Thông tin Tàu',
      cargoManifest: 'Thông tin Hàng hóa',
      imo: 'Số IMO',
      callSign: 'Hô hiệu',
      flag: 'Quốc tịch',
      route: 'Hải trình',
      capacity: 'Trọng tải',
      totalTeu: 'Tổng TEU',
      import: 'Nhập',
      export: 'Xuất',
      specialCargo: 'Hàng đặc biệt',
      reefer: 'Container Lạnh',
      dg: 'Hàng Nguy Hiểm (DG)',
      close: 'Đóng',
      congestion: 'Tắc nghẽn luồng',
      badWeather: 'Thời tiết xấu'
    },
    en: {
      title: 'Predictive Planning',
      subtitle: 'AI-driven resource optimization and flow prediction.',
      throughput: 'Predicted Throughput',
      kpiOnTime: 'On-Time Vessels',
      kpiDelayed: 'Delayed Vessels',
      kpiEarly: 'Early Vessels',
      schedule: 'Arrival Schedule',
      viewSchedule: 'View Full Schedule',
      delayed: 'Delayed',
      onTime: 'On Time',
      early: 'Early',
      filterShift: 'Filter by Shift',
      allShifts: 'All Shifts',
      shift1: 'Shift 1 (06:00 - 14:00)',
      shift2: 'Shift 2 (14:00 - 22:00)',
      shift3: 'Shift 3 (22:00 - 06:00)',
      // Detail Modal
      shipDetails: 'Vessel & Cargo Details',
      vesselInfo: 'Vessel Information',
      cargoManifest: 'Cargo Manifest',
      imo: 'IMO Number',
      callSign: 'Call Sign',
      flag: 'Flag',
      route: 'Route',
      capacity: 'Capacity',
      totalTeu: 'Total TEU',
      import: 'Import',
      export: 'Export',
      specialCargo: 'Special Cargo',
      reefer: 'Reefer',
      dg: 'Dangerous Goods',
      close: 'Close',
      congestion: 'Channel Congestion',
      badWeather: 'Bad Weather'
    }
  };

  const text = t[lang];

  const shipList: ShipData[] = [
    { 
      id: '1', name: 'MAERSK HANOI', eta: '08:30', status: text.onTime, type: 'Container',
      imo: '9821234', callSign: '3FGH2', flag: 'Singapore', origin: 'Hong Kong', nextPort: 'Singapore', capacity: '18,000 DWT',
      cargo: { total: 2450, import: 1200, export: 1250, reefer: 150, dg: 24, transshipment: 400 }
    },
    { 
      id: '2', name: 'EVER GIVEN', eta: '16:45', status: text.delayed, type: 'Container',
      imo: '9811000', callSign: 'H3RC', flag: 'Panama', origin: 'Kaohsiung', nextPort: 'Rotterdam', capacity: '220,000 DWT',
      cargo: { total: 5100, import: 3000, export: 2100, reefer: 400, dg: 85, transshipment: 1200 },
      delayReason: text.congestion
    },
    { 
      id: '3', name: 'MSC ALICE', eta: '19:00', status: text.onTime, type: 'Feeder',
      imo: '9123456', callSign: '9V22', flag: 'Liberia', origin: 'Cai Mep', nextPort: 'Hai Phong', capacity: '35,000 DWT',
      cargo: { total: 850, import: 400, export: 450, reefer: 20, dg: 0, transshipment: 0 }
    },
    { 
      id: '4', name: 'ONE HARBOUR', eta: '23:15', status: text.early, type: 'Container',
      imo: '9708882', callSign: 'JP88', flag: 'Japan', origin: 'Busan', nextPort: 'Laem Chabang', capacity: '98,000 DWT',
      cargo: { total: 1800, import: 900, export: 900, reefer: 80, dg: 12, transshipment: 300 }
    },
     { 
      id: '5', name: 'CMA CGM BLUE', eta: '10:15', status: text.onTime, type: 'Container',
      imo: '9451233', callSign: 'FR44', flag: 'France', origin: 'Shanghai', nextPort: 'Cat Lai', capacity: '120,000 DWT',
      cargo: { total: 3200, import: 1500, export: 1700, reefer: 200, dg: 50, transshipment: 600 }
    },
  ];

  // Helper to determine shift from time string (HH:mm)
  const getShiftFromTime = (timeStr: string) => {
    const hour = parseInt(timeStr.split(':')[0], 10);
    if (hour >= 6 && hour < 14) return '1';
    if (hour >= 14 && hour < 22) return '2';
    return '3'; // 22:00 to 06:00
  };

  // Filter Logic
  const filteredShips = useMemo(() => {
    if (selectedShift === 'all') return shipList;
    return shipList.filter(ship => getShiftFromTime(ship.eta) === selectedShift);
  }, [selectedShift, shipList]);

  // Calculate stats based on FILTERED data
  const stats = {
    onTime: filteredShips.filter(s => s.status === text.onTime).length,
    delayed: filteredShips.filter(s => s.status === text.delayed).length,
    early: filteredShips.filter(s => s.status === text.early).length,
    totalTeu: filteredShips.reduce((sum, ship) => sum + ship.cargo.total, 0)
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* KPI Cards */}
        
        {/* Throughput */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-40 relative overflow-hidden transition-all">
           <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-2">
               <TrendingUp className="w-4 h-4 text-indigo-500" /> {text.throughput}
             </div>
             <div className="text-3xl font-bold text-slate-800">{stats.totalTeu.toLocaleString()} <span className="text-lg font-normal text-slate-400">TEU</span></div>
           </div>
           <div className="relative z-10 text-xs text-green-600 font-semibold flex items-center gap-1">
             {selectedShift !== 'all' ? (lang === 'vi' ? `Dự kiến trong Ca ${selectedShift}` : `Estimated for Shift ${selectedShift}`) : (lang === 'vi' ? 'Tổng dự kiến hôm nay' : 'Total estimated today')}
           </div>
        </div>

        {/* On Time */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-40 relative overflow-hidden transition-all">
           <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-2">
               <CheckCircle className="w-4 h-4 text-emerald-500" /> {text.kpiOnTime}
             </div>
             <div className="text-3xl font-bold text-slate-800">{stats.onTime}</div>
           </div>
           <div className="relative z-10 text-xs text-emerald-600 font-semibold flex items-center gap-1">
             {lang === 'vi' ? 'Vận hành ổn định' : 'Stable operation'}
           </div>
        </div>

        {/* Delayed */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-40 relative overflow-hidden transition-all">
           <div className="absolute right-0 top-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-2">
               <AlertTriangle className="w-4 h-4 text-red-500" /> {text.kpiDelayed}
             </div>
             <div className="text-3xl font-bold text-slate-800">{stats.delayed}</div>
           </div>
           <div className="relative z-10 text-xs text-red-500 font-semibold flex items-center gap-1">
             {lang === 'vi' ? 'Cần chú ý' : 'Attention needed'}
           </div>
        </div>

         {/* Early */}
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-40 relative overflow-hidden transition-all">
           <div className="absolute right-0 top-0 w-24 h-24 bg-sky-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-2">
               <Clock className="w-4 h-4 text-sky-500" /> {text.kpiEarly}
             </div>
             <div className="text-3xl font-bold text-slate-800">{stats.early}</div>
           </div>
           <div className="relative z-10 text-xs text-sky-600 font-semibold flex items-center gap-1">
             {lang === 'vi' ? 'Sẵn sàng đón' : 'Ready to berth'}
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-6">
         {/* Incoming Schedule */}
         <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-0 overflow-hidden">
             <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
               <h3 className="font-bold text-slate-800 flex items-center gap-2">
                 <Calendar className="w-4 h-4 text-slate-400" /> {text.schedule}
               </h3>
               
               {/* Shift Filter Dropdown */}
               <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select 
                    value={selectedShift}
                    onChange={(e) => setSelectedShift(e.target.value as any)}
                    className="text-xs font-medium bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="all">{text.allShifts}</option>
                    <option value="1">{text.shift1}</option>
                    <option value="2">{text.shift2}</option>
                    <option value="3">{text.shift3}</option>
                  </select>
               </div>
             </div>
             
             <div className="divide-y divide-slate-100 min-h-[200px]">
                {filteredShips.length === 0 ? (
                   <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                      <Ship className="w-10 h-10 mb-2 opacity-20" />
                      <span className="text-sm">No vessels scheduled for this shift</span>
                   </div>
                ) : (
                  filteredShips.map((ship, idx) => (
                    <div 
                      key={ship.id} 
                      onClick={() => setSelectedShip(ship)}
                      className="p-4 grid grid-cols-12 gap-4 items-center hover:bg-indigo-50 cursor-pointer transition-all group border-l-4 border-transparent hover:border-indigo-500"
                    >
                       {/* Ship Info - Spans 5 columns */}
                       <div className="col-span-12 md:col-span-5">
                         <div className="font-bold text-slate-700 text-sm group-hover:text-indigo-700 flex items-center gap-2">
                           <Ship className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                           {ship.name}
                         </div>
                         <div className="text-xs text-slate-400 flex items-center gap-2 mt-1 ml-6">
                            <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">{ship.type}</span>
                            <span className="text-[10px]">• {ship.origin} → {ship.nextPort}</span>
                         </div>
                       </div>

                       {/* Delay Reason - Spans 4 columns - Visible as a column */}
                       <div className="col-span-12 md:col-span-4 min-h-[24px] flex items-center">
                          {ship.status === text.delayed && ship.delayReason && (
                            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50/80 px-2.5 py-1 rounded-full border border-red-100 animate-in fade-in duration-300">
                                <AlertTriangle className="w-3 h-3" />
                                <span className="font-medium">{ship.delayReason}</span>
                            </div>
                          )}
                       </div>

                       {/* Time & Status - Spans 3 columns - Right aligned */}
                       <div className="col-span-12 md:col-span-3 text-left md:text-right flex md:block items-center justify-between md:justify-end mt-2 md:mt-0">
                         <div className="font-mono font-bold text-slate-800">{ship.eta}</div>
                         <div className={`text-[10px] font-semibold ${ship.status === text.delayed ? 'text-red-500' : ship.status === text.early ? 'text-sky-600' : 'text-green-600'}`}>
                           {ship.status}
                         </div>
                       </div>
                    </div>
                  ))
                )}
             </div>
             <div className="p-3 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center text-xs text-slate-400 px-4">
                <span>Showing {filteredShips.length} vessels</span>
                <button className="font-semibold text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-1">
                   {text.viewSchedule} <ArrowRight className="w-3 h-3" />
                </button>
             </div>
         </div>
      </div>

      {/* Ship Detail Modal / Overlay */}
      {selectedShip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Ship className="w-6 h-6" />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-slate-800">{selectedShip.name}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                       <span className={`w-2 h-2 rounded-full ${selectedShip.status === text.delayed ? 'bg-red-500' : 'bg-green-500'}`}></span>
                       {selectedShip.status} - ETA: {selectedShip.eta}
                    </p>
                 </div>
              </div>
              <button 
                onClick={() => setSelectedShip(null)}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Vessel Info */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
                  <Anchor className="w-3 h-3" /> {text.vesselInfo}
                </h4>
                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                   <div className="flex justify-between">
                      <span className="text-sm text-slate-500">{text.imo}</span>
                      <span className="text-sm font-bold text-slate-800 font-mono">{selectedShip.imo}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-sm text-slate-500">{text.callSign}</span>
                      <span className="text-sm font-bold text-slate-800 font-mono">{selectedShip.callSign}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-sm text-slate-500">{text.flag}</span>
                      <span className="text-sm font-bold text-slate-800">{selectedShip.flag}</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-sm text-slate-500">{text.capacity}</span>
                      <span className="text-sm font-bold text-slate-800">{selectedShip.capacity}</span>
                   </div>
                   <div className="pt-2 mt-2 border-t border-slate-200">
                      <div className="text-xs text-slate-400 mb-1">{text.route}</div>
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                         <MapPin className="w-4 h-4 text-indigo-500" />
                         {selectedShip.origin} 
                         <ArrowRight className="w-3 h-3 text-slate-300" />
                         {selectedShip.nextPort}
                      </div>
                   </div>
                </div>
              </div>

              {/* Right: Cargo Info */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
                  <Box className="w-3 h-3" /> {text.cargoManifest}
                </h4>
                
                {/* Total Stats */}
                <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100 mb-3">
                   <div className="text-xs text-indigo-600 font-semibold uppercase mb-1">{text.totalTeu}</div>
                   <div className="text-3xl font-bold text-indigo-900">{selectedShip.cargo.total.toLocaleString()}</div>
                   <div className="flex gap-4 mt-2 text-xs font-medium">
                      <span className="text-emerald-600 flex items-center gap-1"><ArrowRight className="w-3 h-3 rotate-45" /> {text.import}: {selectedShip.cargo.import}</span>
                      <span className="text-blue-600 flex items-center gap-1"><ArrowRight className="w-3 h-3 -rotate-45" /> {text.export}: {selectedShip.cargo.export}</span>
                   </div>
                </div>

                {/* Special Cargo Breakdown */}
                <div className="space-y-2">
                   <h5 className="text-[10px] font-bold text-slate-400 uppercase mt-4 mb-2">{text.specialCargo}</h5>
                   
                   <div className="flex items-center justify-between p-2 bg-sky-50 rounded-lg border border-sky-100">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-white rounded shadow-sm text-sky-500"><Thermometer className="w-4 h-4" /></div>
                        <span className="text-sm font-medium text-slate-700">{text.reefer}</span>
                      </div>
                      <span className="font-bold text-slate-800">{selectedShip.cargo.reefer}</span>
                   </div>

                   <div className="flex items-center justify-between p-2 bg-amber-50 rounded-lg border border-amber-100">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-white rounded shadow-sm text-amber-500"><AlertTriangle className="w-4 h-4" /></div>
                        <span className="text-sm font-medium text-slate-700">{text.dg}</span>
                      </div>
                      <span className="font-bold text-slate-800">{selectedShip.cargo.dg}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
               <button 
                  onClick={() => setSelectedShip(null)}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 shadow-sm transition-colors"
               >
                  {text.close}
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictivePlanning;
