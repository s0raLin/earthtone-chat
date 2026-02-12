
import React, { useState, useMemo } from 'react';
import { CallRecord } from '../types';

const MOCK_CALLS: CallRecord[] = [
  { id: '1', name: 'Alex Rivers', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9LYtTcXN6DU1il5Yp18FA0wE_smm2_SSCeqCSoENcCF-2MwwU4DNNX-F5WhuR8AjHLHdz2Yh1F7kd-4fcCCGag4ZtsjhG9ySBExYBYTRdKggkIfyW76skL4IBAiNDvX9wHvgq7zyEkKpBH3X7s1Yn0e1ANhcSiAS2Zig0OcjNdj3ovzWYiKad-dyPf8ZeQ8JfL9RJdrfdCvvv-YXCw85i3ex8dqnUoJzy81lkk-RPlzLimsceKoX7NX2ENHxL1x7HtIuqdTx8vFE', type: 'incoming', time: '10:15 AM' },
  { id: '2', name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/200/200', type: 'missed', time: '昨天' },
  { id: '3', name: 'Jordan Smith', avatar: 'https://picsum.photos/seed/jordan/200/200', type: 'outgoing', time: '10月12日' }
];

interface CallsScreenProps {
  searchQuery?: string;
}

export const CallsScreen: React.FC<CallsScreenProps> = ({ searchQuery = '' }) => {
  const [activeFilter, setActiveFilter] = useState<'recent' | 'missed'>('recent');

  const filteredCalls = useMemo(() => {
    let result = MOCK_CALLS.filter(call => activeFilter === 'recent' || call.type === 'missed');
    if (searchQuery.trim()) {
      result = result.filter(call => call.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [activeFilter, searchQuery]);

  return (
    <div className="px-4 pb-24 animate-in slide-in-from-bottom-2 duration-400">
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-4 mt-2 px-1">
        <button 
          onClick={() => setActiveFilter('recent')}
          className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeFilter === 'recent' ? 'bg-sage text-cream shadow-lg shadow-sage/20 scale-105 active:scale-95' : 'bg-surface-warm/60 text-charcoal/50 hover:bg-surface-warm/80 active:scale-95'}`}
        >
          <span className="material-icons-round text-[16px] leading-none">schedule</span>
          <span className="whitespace-nowrap leading-none">最近通话</span>
        </button>
        <button 
          onClick={() => setActiveFilter('missed')}
          className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeFilter === 'missed' ? 'bg-terracotta text-cream shadow-lg shadow-terracotta/20 scale-105 active:scale-95' : 'bg-surface-warm/60 text-charcoal/50 hover:bg-surface-warm/80 active:scale-95'}`}
        >
          <span className="material-icons-round text-[16px] leading-none">phone_missed</span>
          <span className="whitespace-nowrap leading-none">未接来电</span>
        </button>
      </div>

      <div className="space-y-3 mt-2">
        {filteredCalls.length > 0 ? (
          filteredCalls.map(call => (
            <div key={call.id} className="flex items-center gap-4 p-4 rounded-[2rem] bg-white/40 hover:bg-white shadow-sm transition-all border border-surface-warm/50 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-warm group-hover:border-sage/30 transition-colors">
                 <img src={call.avatar} alt={call.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                 <h3 className={`font-bold truncate text-[15px] ${call.type === 'missed' ? 'text-terracotta-500' : 'text-charcoal'}`}>{call.name}</h3>
                 <div className="flex items-center gap-1 mt-0.5">
                    <span className={`material-icons-round text-[14px] ${call.type === 'missed' ? 'text-terracotta-400' : 'text-sage'}`}>
                       {call.type === 'incoming' ? 'call_received' : call.type === 'outgoing' ? 'call_made' : 'call_missed'}
                    </span>
                    <span className="text-[10px] font-bold text-charcoal/30 tracking-wider uppercase">{call.time}</span>
                 </div>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-surface-warm flex items-center justify-center text-sage/60 hover:text-sage hover:bg-white transition-all shadow-sm">
                   <span className="material-icons-round text-[20px]">call</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-surface-warm flex items-center justify-center text-sage/60 hover:text-sage hover:bg-white transition-all shadow-sm">
                   <span className="material-icons-round text-[20px]">videocam</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 opacity-30 text-sm">无通话记录</div>
        )}
      </div>
    </div>
  );
};
