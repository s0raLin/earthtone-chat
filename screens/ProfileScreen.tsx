
import React, { useState } from 'react';

interface ProfileScreenProps {
  onBack: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onBack }) => {
  const [name, setName] = useState('Alex Rivers');
  const [bio, setBio] = useState('专业设计师 & 自然爱好者 🌿');
  const [status, setStatus] = useState('在线');

  const handleSave = () => {
    alert('个人资料已更新！');
    onBack();
  };

  const statusOptions = [
    { label: '在线', id: '在线', icon: 'circle', color: 'text-sage' },
    { label: '忙碌', id: '忙碌', icon: 'do_not_disturb_on', color: 'text-terracotta' },
    { label: '工作中', id: '工作中', icon: 'work', color: 'text-mustard' },
    { label: '隐身', id: '隐身', icon: 'visibility_off', color: 'text-charcoal/40' }
  ];

  return (
    <div className="h-full flex flex-col bg-earth-bg animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b border-earth-surface/60 ios-blur bg-earth-bg/80">
        <button onClick={onBack} className="p-2 text-earth-accent hover:bg-earth-sage/20 rounded-full transition-colors">
          <span className="material-icons-round">chevron_left</span>
        </button>
        <h2 className="text-[17px] font-bold text-charcoal">编辑资料</h2>
        <button onClick={handleSave} className="px-5 py-2 text-sm font-bold bg-sage text-cream rounded-full shadow-lg shadow-sage/20 hover:scale-105 active:scale-95 transition-all">
          保存
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 message-area pb-safe">
        <div className="flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2.5rem] border-4 border-earth-sage p-1.5 shadow-xl shadow-earth-sage/20 overflow-hidden bg-cream rotate-3 group-hover:rotate-0 transition-transform">
              <img src="https://picsum.photos/seed/user/400/400" className="w-full h-full rounded-[2.2rem] object-cover" />
            </div>
            <button className="absolute -bottom-2 -right-2 w-11 h-11 bg-sage text-cream rounded-2xl border-4 border-earth-bg flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg">
               <span className="material-icons-round text-[22px]">photo_camera</span>
            </button>
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-extrabold text-charcoal">{name}</h3>
            <p className="text-earth-accent font-bold text-xs uppercase tracking-[0.2em] mt-1">设计总监</p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.2em] ml-2">显示名称</label>
            <div className="relative">
              <span className="material-icons-round absolute left-5 top-1/2 -translate-y-1/2 text-charcoal/20">badge</span>
              <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white/40 border-2 border-transparent focus:border-sage focus:bg-white rounded-[1.75rem] transition-all font-bold text-charcoal shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.2em] ml-2">个人简介</label>
            <div className="relative">
              <span className="material-icons-round absolute left-5 top-5 text-charcoal/20">description</span>
              <textarea 
                value={bio}
                rows={3}
                onChange={(e) => setBio(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-white/40 border-2 border-transparent focus:border-sage focus:bg-white rounded-[1.75rem] transition-all font-bold text-charcoal resize-none shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.2em] ml-2">当前状态</label>
            <div className="grid grid-cols-2 gap-3">
              {statusOptions.map((opt) => (
                <button 
                  key={opt.id}
                  onClick={() => setStatus(opt.id)}
                  className={`flex items-center gap-3 p-4 rounded-3xl border-2 transition-all active:scale-95 ${status === opt.id ? 'bg-sage border-sage text-white shadow-lg shadow-sage/20' : 'bg-white/40 border-transparent text-charcoal/60 hover:bg-white'}`}
                >
                  <span className={`material-icons-round text-[18px] ${status === opt.id ? 'text-white' : opt.color}`}>{opt.icon}</span>
                  <span className="font-bold text-sm">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 pb-12">
           <button className="w-full py-4 text-charcoal/30 font-bold text-sm hover:text-charcoal transition-colors uppercase tracking-widest">
              重置设置
           </button>
        </div>
      </div>
    </div>
  );
};
