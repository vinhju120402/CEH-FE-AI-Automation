import React from 'react';
import { LogOut, Settings, ShieldCheck, User } from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  user: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  return (
    <aside className="w-full md:w-72 bg-white flex flex-col border-r border-slate-200 h-auto md:h-screen relative shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
      
      {/* Profile Section - Clean & Modern */}
      <div className="p-8 flex flex-col items-center border-b border-slate-100">
        <div className="relative mb-4 group cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 p-1 shadow-lg shadow-indigo-200">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                     <User className="w-10 h-10 text-slate-400" />
                     {/* Placeholder for real avatar image if available */}
                </div>
            </div>
            <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800">{user.fullName}</h3>
        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full mt-2">@{user.username}</span>
      </div>

      {/* User Details - Minimalist List */}
      <div className="flex-1 px-6 py-8 overflow-y-auto">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Thông tin liên hệ</h4>
        
        <div className="space-y-4">
            <div className="group">
                <label className="text-[10px] font-semibold text-slate-400 block mb-1">EMAIL</label>
                <div className="text-sm font-medium text-slate-700 break-all group-hover:text-indigo-600 transition-colors">
                    {user.email}
                </div>
            </div>

            <div className="group">
                <label className="text-[10px] font-semibold text-slate-400 block mb-1">SỐ ĐIỆN THOẠI</label>
                <div className="text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">
                    {user.phone}
                </div>
            </div>
            
             <div className="group">
                <label className="text-[10px] font-semibold text-slate-400 block mb-1">VAI TRÒ</label>
                <div className="text-sm font-medium text-indigo-600 bg-indigo-50 inline-block px-2 py-0.5 rounded">
                    Administrator
                </div>
            </div>
        </div>
      </div>

      {/* Bottom Actions - Clean Buttons */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex flex-col gap-2">
            <button className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600 hover:shadow-sm rounded-lg transition-all duration-200">
            <ShieldCheck className="w-4 h-4" />
            <span>Đổi mật khẩu</span>
            </button>
            
             <button className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600 hover:shadow-sm rounded-lg transition-all duration-200">
            <Settings className="w-4 h-4" />
            <span>Cài đặt</span>
            </button>

            <button className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all duration-200 mt-2">
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
            </button>
        </div>
        <div className="mt-4 text-center">
             <span className="text-[10px] text-slate-300 font-mono">v1.2.0-stable</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;