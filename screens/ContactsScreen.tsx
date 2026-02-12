
import React, { useMemo } from 'react';
import { Contact } from '../types';

const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Alex Rivers', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9LYtTcXN6DU1il5Yp18FA0wE_smm2_SSCeqCSoENcCF-2MwwU4DNNX-F5WhuR8AjHLHdz2Yh1F7kd-4fcCCGag4ZtsjhG9ySBExYBYTRdKggkIfyW76skL4IBAiNDvX9wHvgq7zyEkKpBH3X7s1Yn0e1ANhcSiAS2Zig0OcjNdj3ovzWYiKad-dyPf8ZeQ8JfL9RJdrfdCvvv-YXCw85i3ex8dqnUoJzy81lkk-RPlzLimsceKoX7NX2ENHxL1x7HtIuqdTx8vFE', status: '设计就是生命 🌿', online: true },
  { id: '2', name: 'Bella Thorne', avatar: 'https://picsum.photos/seed/bella/200/200', status: '空闲', online: false },
  { id: '3', name: 'Charlie Dean', avatar: 'https://picsum.photos/seed/charlie/200/200', status: '忙碌中', online: true },
  { id: '4', name: 'David Miller', avatar: 'https://picsum.photos/seed/david/200/200', status: '工作中', online: false },
  { id: '5', name: 'Elena Gilbert', avatar: 'https://picsum.photos/seed/elena/200/200', status: '你好！', online: true },
];

interface ContactsScreenProps {
  onNewContactClick?: () => void;
  onNewChatClick?: () => void;
  searchQuery?: string;
}

export const ContactsScreen: React.FC<ContactsScreenProps> = ({ onNewContactClick, onNewChatClick, searchQuery = '' }) => {
  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_CONTACTS;
    return MOCK_CONTACTS.filter(contact => 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      contact.status.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="px-4 pb-24 animate-in slide-in-from-bottom-2 duration-400">
      <div className="grid grid-cols-2 gap-3 mb-8 mt-2">
        <button 
          onClick={onNewContactClick}
          className="flex flex-col items-center justify-center gap-2 p-5 bg-surface-warm/40 rounded-[2rem] text-sage hover:bg-surface-warm transition-all border border-transparent active:scale-95"
        >
          <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center">
             <span className="material-icons-round text-2xl">person_add</span>
          </div>
          <span className="text-xs font-bold text-charcoal/60">添加联系人</span>
        </button>
        <button 
          onClick={() => alert('新群聊功能即将上线！')}
          className="flex flex-col items-center justify-center gap-2 p-5 bg-surface-warm/40 rounded-[2rem] text-sage hover:bg-surface-warm transition-all border border-transparent active:scale-95"
        >
          <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center">
             <span className="material-icons-round text-2xl">group_add</span>
          </div>
          <span className="text-xs font-bold text-charcoal/60">新建群组</span>
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="px-2 text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.2em] mb-4">
          {searchQuery ? `搜索结果 (${filteredContacts.length})` : '首字母排序'}
        </h2>
        {filteredContacts.length > 0 ? (
          filteredContacts.sort((a,b) => a.name.localeCompare(b.name)).map(contact => (
            <div key={contact.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-warm cursor-pointer transition-colors group">
              <div className="relative">
                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover border-2 border-sage-100 group-hover:border-sage transition-colors" />
                {contact.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-sage border-2 border-cream rounded-full shadow-sm"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-charcoal truncate text-[15px]">{contact.name}</h3>
                <p className="text-xs text-charcoal/40 truncate">{contact.status}</p>
              </div>
              <button className="p-3 bg-surface-warm/60 rounded-full text-sage/60 hover:text-sage hover:bg-white transition-all">
                 <span className="material-icons-round text-[20px]">chat</span>
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-10 opacity-30 text-sm">找不到联系人</div>
        )}
      </div>
    </div>
  );
};
