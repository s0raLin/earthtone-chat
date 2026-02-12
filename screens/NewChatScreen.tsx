
import React, { useState } from 'react';
import { ChatThread } from '../types';

interface NewChatScreenProps {
  onBack: () => void;
  onSelectContact: (chat: ChatThread) => void;
}

const SUGGESTED_CONTACTS: ChatThread[] = [
  {
    id: '2',
    name: 'Alex Rivers',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9LYtTcXN6DU1il5Yp18FA0wE_smm2_SSCeqCSoENcCF-2MwwU4DNNX-F5WhuR8AjHLHdz2Yh1F7kd-4fcCCGag4ZtsjhG9ySBExYBYTRdKggkIfyW76skL4IBAiNDvX9wHvgq7zyEkKpBH3X7s1Yn0e1ANhcSiAS2Zig0OcjNdj3ovzWYiKad-dyPf8ZeQ8JfL9RJdrfdCvvv-YXCw85i3ex8dqnUoJzy81lkk-RPlzLimsceKoX7NX2ENHxL1x7HtIuqdTx8vFE',
    lastMessage: '',
    lastTime: '',
    online: true,
    type: 'individual',
    color: 'border-terracotta'
  },
  {
    id: '3',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/200/200',
    lastMessage: '',
    lastTime: '',
    type: 'individual',
    color: 'border-mustard'
  }
];

export const NewChatScreen: React.FC<NewChatScreenProps> = ({ onBack, onSelectContact }) => {
  const [query, setQuery] = useState('');

  return (
    <div className="h-full flex flex-col bg-cream animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b border-earth-surface/60 ios-blur bg-earth-bg/80">
        <button onClick={onBack} className="p-2 text-earth-accent hover:bg-earth-sage/20 rounded-full transition-colors">
          <span className="material-icons">close</span>
        </button>
        <h2 className="text-lg font-bold text-charcoal">新消息</h2>
        <div className="w-10"></div>
      </header>

      <div className="px-6 pt-6 overflow-y-auto pb-safe">
        <div className="flex items-center gap-3 bg-surface-warm/50 rounded-2xl px-4 py-2 mb-8 focus-within:bg-white transition-colors border border-transparent focus-within:border-sage/20">
          <span className="text-charcoal/40 font-bold text-sm">至:</span>
          <input 
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-semibold text-charcoal"
            placeholder="搜索姓名或群组..."
          />
        </div>

        <div className="space-y-6">
          <h3 className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest ml-1">推荐</h3>
          <div className="space-y-1">
            {SUGGESTED_CONTACTS.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map(contact => (
              <div 
                key={contact.id}
                onClick={() => onSelectContact(contact)}
                className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-warm transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-sage/20 group-hover:border-sage transition-colors">
                   <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-charcoal">{contact.name}</h4>
                  <p className="text-xs text-charcoal/40">{contact.online ? '在线' : '最近活跃'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-4">
           <button className="w-full flex items-center gap-4 p-4 bg-sage/5 rounded-2xl text-sage hover:bg-sage/10 transition-colors">
              <span className="material-icons-round">group</span>
              <span className="font-bold">创建新群聊</span>
           </button>
           <button className="w-full flex items-center gap-4 p-4 bg-terracotta/5 rounded-2xl text-terracotta hover:bg-terracotta/10 transition-colors">
              <span className="material-icons-round">smart_toy</span>
              <span className="font-bold">新建 AI 助手房间</span>
           </button>
        </div>
      </div>
    </div>
  );
};
