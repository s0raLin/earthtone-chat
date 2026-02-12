
import React, { useState } from 'react';

interface NewContactScreenProps {
  onBack: () => void;
}

export const NewContactScreen: React.FC<NewContactScreenProps> = ({ onBack }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSave = () => {
    if (!name.trim()) return;
    alert(`联系人 ${name} 已添加！`);
    onBack();
  };

  return (
    <div className="h-full flex flex-col bg-cream animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b border-earth-surface/60 ios-blur bg-earth-bg/80">
        <button onClick={onBack} className="p-2 text-earth-accent hover:bg-earth-sage/20 rounded-full transition-colors">
          <span className="material-icons">close</span>
        </button>
        <h2 className="text-lg font-bold text-charcoal">添加联系人</h2>
        <button 
          onClick={handleSave}
          disabled={!name.trim()}
          className={`px-4 py-1 text-sm font-bold rounded-full shadow-sm transition-all ${name.trim() ? 'bg-sage text-cream hover:bg-sage-600' : 'bg-surface-warm text-charcoal/20 cursor-not-allowed'}`}
        >
          完成
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-10 space-y-8 pb-safe">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-surface-warm border-2 border-dashed border-charcoal/10 flex flex-col items-center justify-center text-charcoal/30 cursor-pointer hover:bg-surface-warm/80 transition-colors">
             <span className="material-icons-round text-3xl">add_a_photo</span>
             <span className="text-[10px] font-bold mt-1">添加照片</span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest ml-1">全名</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30">person</span>
              <input 
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="必填项"
                className="w-full pl-12 pr-4 py-4 bg-white/60 border-2 border-transparent focus:border-sage-200 focus:bg-white rounded-3xl transition-all font-semibold text-charcoal"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest ml-1">电话号码</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30">call</span>
              <input 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="选填项"
                type="tel"
                className="w-full pl-12 pr-4 py-4 bg-white/60 border-2 border-transparent focus:border-sage-200 focus:bg-white rounded-3xl transition-all font-semibold text-charcoal"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest ml-1">电子邮箱</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30">alternate_email</span>
              <input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="选填项"
                type="email"
                className="w-full pl-12 pr-4 py-4 bg-white/60 border-2 border-transparent focus:border-sage-200 focus:bg-white rounded-3xl transition-all font-semibold text-charcoal"
              />
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-charcoal/30 px-8">
          新联系人将同步到连接至此社区的所有设备。
        </p>
      </div>
    </div>
  );
};
