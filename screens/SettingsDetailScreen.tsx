
import React, { useState } from 'react';
import { View } from '../types';

// Helper components for clean structure
const Section = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="space-y-4 mb-8 last:mb-0">
    <h4 className="px-2 text-[11px] font-extrabold text-charcoal/30 uppercase tracking-[0.2em]">{title}</h4>
    <div className="bg-white/50 backdrop-blur-sm rounded-[2rem] overflow-hidden border border-surface-warm shadow-sm transition-all">
      {children}
    </div>
  </div>
);

const ToggleRow = ({ label, desc, active, onToggle, icon }: any) => (
  <div className="flex items-center justify-between p-5 border-b border-surface-warm/50 last:border-none group">
    <div className="flex items-center gap-4 flex-1 pr-4">
      {icon && <span className="material-icons-round text-sage/60 group-hover:text-sage transition-colors">{icon}</span>}
      <div className="flex-1">
        <p className="text-[15px] font-bold text-charcoal">{label}</p>
        {desc && <p className="text-[12px] text-charcoal/40 mt-0.5 leading-tight">{desc}</p>}
      </div>
    </div>
    <button 
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none ${active ? 'bg-sage' : 'bg-charcoal/10'}`}
    >
      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-300 ease-in-out ${active ? 'translate-x-5' : 'translate-x-0'}`}></span>
    </button>
  </div>
);

const ActionRow = ({ label, value, icon, onClick }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-5 hover:bg-surface-warm/50 active:bg-surface-warm transition-all border-b border-surface-warm/50 last:border-none group"
  >
    <div className="flex items-center gap-4">
      {icon && <span className="material-icons-round text-sage/60 group-hover:text-sage transition-colors">{icon}</span>}
      <p className="text-[15px] font-bold text-charcoal">{label}</p>
    </div>
    <div className="flex items-center gap-2">
      {value && <span className="text-xs text-charcoal/30 font-bold bg-surface-warm px-2 py-1 rounded-lg">{value}</span>}
      <span className="material-icons-round text-charcoal/20 group-hover:translate-x-1 transition-transform">chevron_right</span>
    </div>
  </button>
);

const COLOR_STYLES = [
  { id: 'sage', name: '森林之息', bg: '#f4f7f4', bubble: '#8aa682', text: '#ffffff', secondary: '#e7eee8' },
  { id: 'terracotta', name: '落日红泥', bg: '#fdf6f3', bubble: '#c55a3c', text: '#ffffff', secondary: '#faece7' },
  { id: 'sand', name: '荒漠暖沙', bg: '#fdfcf9', bubble: '#d4a34b', text: '#ffffff', secondary: '#f1ede4' },
  { id: 'olive', name: '古道苍翠', bg: '#f5f5f0', bubble: '#7c844a', text: '#ffffff', secondary: '#e6e8d2' },
  { id: 'charcoal', name: '暗影之石', bg: '#2D312E', bubble: '#4A504C', text: '#ffffff', secondary: '#3a3f3b' },
  { id: 'cream', name: '极简奶咖', bg: '#F9F8F6', bubble: '#C5D3C1', text: '#2c2c2c', secondary: '#F2F0EB' },
];

interface SettingsDetailScreenProps {
  type: 'privacy' | 'notifications' | 'wallpaper' | 'chat-history' | 'help' | 'about';
  onBack: () => void;
}

export const SettingsDetailScreen: React.FC<SettingsDetailScreenProps> = ({ type, onBack }) => {
  const [switches, setSwitches] = useState<Record<string, boolean>>({
    '2fa': true,
    'last-seen': false,
    'msg-notif': true,
    'grp-notif': true,
    'show-preview': true,
    'auto-save': true,
    'encryption': true
  });

  const [activeColorId, setActiveColorId] = useState('sage');

  const toggleSwitch = (id: string) => {
    setSwitches(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const titles: Record<string, string> = {
    'privacy': '隐私与安全',
    'notifications': '通知设置',
    'wallpaper': '聊天主题',
    'chat-history': '存档消息',
    'help': '帮助中心',
    'about': '关于应用'
  };

  const selectedStyle = COLOR_STYLES.find(s => s.id === activeColorId) || COLOR_STYLES[0];

  const renderContent = () => {
    switch (type) {
      case 'privacy':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Section title="账号安全">
              <ToggleRow 
                icon="verified_user"
                label="两步验证" 
                desc="为您的账号提供额外的安全层" 
                active={switches['2fa']} 
                onToggle={() => toggleSwitch('2fa')} 
              />
              <ToggleRow 
                icon="lock"
                label="端到端加密" 
                desc="所有消息均经过高强度加密处理" 
                active={switches['encryption']} 
                onToggle={() => toggleSwitch('encryption')} 
              />
              <ToggleRow 
                icon="visibility"
                label="显示在线状态" 
                desc="允许联系人查看您的最后上线时间" 
                active={switches['last-seen']} 
                onToggle={() => toggleSwitch('last-seen')} 
              />
            </Section>
            <Section title="隐私范围">
              <ActionRow label="谁可以查看我的头像" value="所有人" icon="account_circle" />
              <ActionRow label="群组邀请权限" value="仅联系人" icon="group_add" />
              <ActionRow label="黑名单列表" value="无" icon="block" />
            </Section>
          </div>
        );
      case 'notifications':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Section title="推送提醒">
              <ToggleRow 
                icon="chat"
                label="私人消息通知" 
                active={switches['msg-notif']} 
                onToggle={() => toggleSwitch('msg-notif')} 
              />
              <ToggleRow 
                icon="groups"
                label="群组消息通知" 
                active={switches['grp-notif']} 
                onToggle={() => toggleSwitch('grp-notif')} 
              />
            </Section>
            <Section title="显示详情">
              <ToggleRow 
                icon="preview"
                label="显示消息预览" 
                desc="在锁屏界面显示发送者和文字内容"
                active={switches['show-preview']} 
                onToggle={() => toggleSwitch('show-preview')} 
              />
              <ActionRow label="提示音设置" value="清脆 (默认)" icon="volume_up" />
              <ActionRow label="震动模式" value="短促" icon="vibration" />
            </Section>
          </div>
        );
      case 'wallpaper':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             {/* Dynamic Chat Preview */}
             <div 
               className="aspect-[9/14] w-56 mx-auto rounded-[2.5rem] border-[10px] border-white shadow-2xl overflow-hidden relative mb-10 ring-1 ring-charcoal/5 transition-colors duration-500"
               style={{ backgroundColor: selectedStyle.bg }}
             >
                <div className="absolute inset-x-0 top-0 h-16 border-b backdrop-blur-md z-10 opacity-30" style={{ borderColor: selectedStyle.bubble }}></div>
                <div className="relative p-5 pt-20 space-y-4">
                   <div className="flex flex-col items-start animate-in slide-in-from-left duration-300">
                      <div className="h-9 px-4 flex items-center rounded-2xl rounded-bl-none shadow-sm transition-colors duration-500 max-w-[80%]" style={{ backgroundColor: selectedStyle.secondary }}>
                        <div className="h-2 w-24 rounded-full opacity-20" style={{ backgroundColor: selectedStyle.text === '#ffffff' ? '#000' : '#000' }}></div>
                      </div>
                      <span className="text-[9px] font-bold opacity-30 mt-1 ml-1" style={{ color: selectedStyle.id === 'charcoal' ? '#fff' : '#000' }}>10:42 AM</span>
                   </div>
                   
                   <div className="flex flex-col items-end animate-in slide-in-from-right duration-500">
                      <div className="h-9 px-4 flex items-center rounded-2xl rounded-br-none shadow-sm transition-colors duration-500 max-w-[80%]" style={{ backgroundColor: selectedStyle.bubble }}>
                        <div className="h-2 w-16 rounded-full opacity-40" style={{ backgroundColor: selectedStyle.text }}></div>
                      </div>
                      <div className="flex items-center gap-1 mt-1 mr-1">
                        <span className="text-[9px] font-bold opacity-30" style={{ color: selectedStyle.id === 'charcoal' ? '#fff' : '#000' }}>10:45 AM</span>
                        <span className="material-icons-round text-[12px] opacity-30" style={{ color: selectedStyle.id === 'charcoal' ? '#fff' : '#000' }}>done_all</span>
                      </div>
                   </div>

                   <div className="flex flex-col items-start animate-in slide-in-from-left duration-700">
                      <div className="h-12 px-4 flex items-center rounded-2xl rounded-bl-none shadow-sm transition-colors duration-500 max-w-[90%]" style={{ backgroundColor: selectedStyle.secondary }}>
                        <div className="space-y-1.5">
                           <div className="h-2 w-32 rounded-full opacity-20" style={{ backgroundColor: selectedStyle.text === '#ffffff' ? '#000' : '#000' }}></div>
                           <div className="h-2 w-20 rounded-full opacity-10" style={{ backgroundColor: selectedStyle.text === '#ffffff' ? '#000' : '#000' }}></div>
                        </div>
                      </div>
                   </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 border-t backdrop-blur-sm opacity-20" style={{ borderColor: selectedStyle.bubble }}></div>
             </div>

             <Section title="配色方案">
                <div className="grid grid-cols-2 gap-3 p-4">
                   {COLOR_STYLES.map((style) => (
                     <button 
                       key={style.id}
                       onClick={() => setActiveColorId(style.id)}
                       className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all active:scale-95 ${activeColorId === style.id ? 'border-sage bg-sage/5 shadow-sm' : 'border-transparent bg-white/40 hover:bg-white'}`}
                     >
                        <div 
                          className="w-10 h-10 rounded-xl shadow-inner border border-black/5 shrink-0" 
                          style={{ backgroundColor: style.bubble }}
                        ></div>
                        <div className="text-left overflow-hidden">
                          <p className="text-[13px] font-bold text-charcoal truncate">{style.name}</p>
                          <div className="flex gap-1 mt-0.5">
                            <div className="w-2 h-2 rounded-full opacity-40" style={{ backgroundColor: style.bg }}></div>
                            <div className="w-2 h-2 rounded-full opacity-40" style={{ backgroundColor: style.secondary }}></div>
                          </div>
                        </div>
                     </button>
                   ))}
                </div>
             </Section>
             
             <div className="px-2 pb-6">
                <button className="w-full py-4 bg-sage text-cream font-bold rounded-3xl shadow-lg shadow-sage/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                   <span className="material-icons-round">check_circle</span>
                   <span>应用主题色</span>
                </button>
             </div>
          </div>
        );
      case 'chat-history':
        return (
          <div className="flex flex-col items-center justify-center py-24 text-center opacity-30 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-surface-warm rounded-full flex items-center justify-center mb-6">
              <span className="material-icons-round text-5xl">inventory_2</span>
            </div>
            <p className="font-extrabold text-charcoal text-lg">暂无存档</p>
            <p className="text-sm mt-2 max-w-[200px] leading-relaxed">向左滑动聊天列表中的对话即可进行归档</p>
          </div>
        );
      case 'help':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Section title="自助支持">
               <ActionRow label="常见问题手册" icon="auto_stories" />
               <ActionRow label="新手引导" icon="explore" />
               <ActionRow label="安全建议" icon="security" />
             </Section>
             <Section title="联系我们">
               <ActionRow label="在线人工客服" icon="headset_mic" value="24h" />
               <ActionRow label="提交功能反馈" icon="rate_review" />
             </Section>
          </div>
        );
      case 'about':
        return (
          <div className="flex flex-col items-center py-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="relative">
                <div className="absolute -inset-4 bg-sage/20 blur-2xl rounded-full"></div>
                <div className="relative w-28 h-28 bg-sage rounded-[2.5rem] flex items-center justify-center shadow-xl rotate-3">
                   <span className="material-symbols-outlined text-cream text-6xl">chat</span>
                </div>
             </div>
             <div className="text-center space-y-2">
                <h3 className="text-2xl font-black text-charcoal tracking-tight">EarthTone Chat</h3>
                <div className="inline-block px-3 py-1 bg-surface-warm rounded-full">
                  <p className="text-[11px] text-charcoal/60 font-bold uppercase tracking-widest">Version 2.4.0 (Gold)</p>
                </div>
             </div>
             <div className="w-full px-2">
               <Section title="应用信息">
                  <ActionRow label="检查版本更新" value="最新版" icon="update" />
                  <ActionRow label="访问官方网站" value="earthtone.chat" icon="language" />
                  <ActionRow label="开源许可协议" icon="gavel" />
               </Section>
             </div>
             <p className="text-[10px] text-charcoal/20 font-bold uppercase tracking-[0.3em]">Made with Peace in Mind</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-cream animate-in slide-in-from-right duration-400">
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-earth-surface/60 ios-blur bg-earth-bg/80">
        <button onClick={onBack} className="p-2 text-earth-accent hover:bg-earth-sage/20 rounded-full transition-colors">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h2 className="text-[17px] font-bold text-charcoal">{titles[type]}</h2>
        <div className="w-10"></div>
      </header>
      <main className="flex-1 overflow-y-auto px-6 py-10 message-area pb-safe">
        {renderContent()}
      </main>
    </div>
  );
};
