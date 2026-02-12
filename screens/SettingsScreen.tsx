
import React, { useMemo } from 'react';
import { View } from '../types';

interface SettingsScreenProps {
  searchQuery?: string;
  onNavigate: (target: View) => void;
  onProfileClick: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ searchQuery = '', onNavigate, onProfileClick }) => {
  const sections = useMemo(() => [
    { title: '账户', items: [
      { icon: 'person', label: '个人资料信息', color: 'text-sage', target: 'profile' as View },
      { icon: 'lock', label: '隐私与安全', color: 'text-sage', target: 'privacy' as View },
      { icon: 'notifications', label: '通知设置', color: 'text-sage', target: 'notifications' as View },
    ]},
    { title: '聊天设置', items: [
      { icon: 'wallpaper', label: '聊天壁纸', color: 'text-mustard', target: 'wallpaper' as View },
      { icon: 'history', label: '存档消息', color: 'text-mustard', target: 'chat-history' as View },
    ]},
    { title: '更多', items: [
      { icon: 'help', label: '帮助中心', color: 'text-charcoal/60', target: 'help' as View },
      { icon: 'info', label: '应用信息', color: 'text-charcoal/60', target: 'about' as View },
      { icon: 'logout', label: '退出登录', color: 'text-terracotta-500', action: () => alert('退出操作') },
    ]}
  ], []);

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    return sections.map(section => ({
      ...section,
      items: section.items.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
    })).filter(section => section.items.length > 0);
  }, [sections, searchQuery]);

  return (
    <div className="px-6 pb-24 animate-in slide-in-from-bottom-2 duration-400">
      {!searchQuery && (
        <div 
          className="flex flex-col items-center py-8 bg-surface-warm/30 rounded-3xl mb-8 transition-colors"
        >
          <div className="w-20 h-20 rounded-full border-4 border-sage p-1 mb-2 shadow-lg shadow-sage/10">
             <img src="https://picsum.photos/seed/user/200/200" className="w-full h-full rounded-full object-cover" />
          </div>
          <h2 className="text-xl font-bold text-charcoal">Alex Rivers</h2>
          <p className="text-sm text-charcoal/40 font-medium">@arivers_design</p>
        </div>
      )}

      <div className="space-y-8">
        {filteredSections.length > 0 ? (
          filteredSections.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="px-2 text-[10px] font-bold text-charcoal/40 uppercase tracking-[0.2em]">{section.title}</h3>
              <div className="bg-white/40 rounded-3xl overflow-hidden shadow-sm border border-surface-warm">
                {section.items.map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => {
                      if (item.action) item.action();
                      else if (item.target) onNavigate(item.target);
                    }}
                    className={`w-full flex items-center justify-between p-4 hover:bg-surface-warm transition-colors group active:bg-surface-warm/80 ${i !== section.items.length - 1 ? 'border-b border-surface-warm/50' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                        <span className={`material-icons-round ${item.color}`}>{item.icon}</span>
                      </div>
                      <span className="text-[15px] font-bold text-charcoal">{item.label}</span>
                    </div>
                    <span className="material-icons-round text-charcoal/20 group-hover:translate-x-1 transition-transform">chevron_right</span>
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-30 text-sm">找不到相关设置</div>
        )}
      </div>
    </div>
  );
};
