
import React, { useState, useMemo } from 'react';
import { ChatThread, View } from '../types';
import { ContactsScreen } from './ContactsScreen';
import { CallsScreen } from './CallsScreen';
import { SettingsScreen } from './SettingsScreen';

const MOCK_CHATS: ChatThread[] = [
  {
    id: '1',
    name: '设计团队',
    avatar: 'https://picsum.photos/seed/design/200/200',
    lastMessage: 'Alex: 让我们审阅一下新组件...',
    lastTime: '10:45 AM',
    unreadCount: 3,
    type: 'group',
    color: 'border-olive'
  },
  {
    id: '2',
    name: 'Alex Rivers',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9LYtTcXN6DU1il5Yp18FA0wE_smm2_SSCeqCSoENcCF-2MwwU4DNNX-F5WhuR8AjHLHdz2Yh1F7kd-4fcCCGag4ZtsjhG9ySBExYBYTRdKggkIfyW76skL4IBAiNDvX9wHvgq7zyEkKpBH3X7s1Yn0e1ANhcSiAS2Zig0OcjNdj3ovzWYiKad-dyPf8ZeQ8JfL9RJdrfdCvvv-YXCw85i3ex8dqnUoJzy81lkk-RPlzLimsceKoX7NX2ENHxL1x7HtIuqdTx8vFE',
    lastMessage: '当然！我非常喜欢这种自然的大地色调。',
    lastTime: '10:26 AM',
    online: true,
    type: 'individual',
    color: 'border-terracotta'
  },
  {
    id: '3',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/200/200',
    lastMessage: '你看到最后的演示了吗？',
    lastTime: '周一',
    type: 'individual',
    color: 'border-mustard'
  },
  {
    id: '4',
    name: 'Jordan Smith',
    avatar: 'https://picsum.photos/seed/jordan/200/200',
    lastMessage: '🎤 语音消息 (0:14)',
    lastTime: '10月12日',
    type: 'individual',
    color: 'border-olive'
  },
  {
    id: '5',
    name: '产品战略部',
    avatar: 'https://picsum.photos/seed/strategy/200/200',
    lastMessage: 'Marcus 分享了一个链接: 2024路线图',
    lastTime: '10月10日',
    type: 'group',
    color: 'border-terracotta'
  }
];

interface ChatListScreenProps {
  onSelectChat: (chat: ChatThread) => void;
  onSettingsClick: () => void;
  onContactsClick: () => void;
  onCallsClick: () => void;
  onProfileClick: () => void;
  onChatsClick: () => void;
  onNewChatClick: () => void;
  onNewContactClick: () => void;
  activeTab: 'chats' | 'contacts' | 'calls' | 'settings';
  onNavigateSettings?: (target: View) => void;
}

export const ChatListScreen: React.FC<ChatListScreenProps> = ({ 
  onSelectChat, 
  onSettingsClick, 
  onContactsClick, 
  onCallsClick, 
  onProfileClick,
  onChatsClick,
  onNewChatClick,
  onNewContactClick,
  activeTab,
  onNavigateSettings
}) => {
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'unread' | 'groups' | 'archived'>('all');

  const tabTitle = {
    chats: '聊天',
    contacts: '联系人',
    calls: '通话',
    settings: '设置'
  }[activeTab];

  const filteredChats = useMemo(() => {
    let result = MOCK_CHATS;
    if (activeCategory === 'unread') {
      result = result.filter(c => (c.unreadCount ?? 0) > 0);
    } else if (activeCategory === 'groups') {
      result = result.filter(c => c.type === 'group');
    }
    
    if (searchQuery.trim()) {
      result = result.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div className="h-full flex flex-col bg-cream animate-in fade-in duration-500 relative">
      <header className="px-6 pt-4 pb-1 sticky top-0 bg-cream/90 backdrop-blur-md z-40 transition-all duration-300">
        <div className="flex justify-between items-center mb-6">
          {!searchVisible ? (
            <h1 className="text-3xl font-extrabold tracking-tight text-charcoal animate-in slide-in-from-left-4 duration-300">
              {tabTitle}
            </h1>
          ) : (
            <div className="flex-1 mr-4 animate-in slide-in-from-right-4 duration-300">
               <div className="relative">
                  <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40">search</span>
                  <input 
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`搜索${tabTitle}...`} 
                    className="w-full bg-surface-warm/50 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-sage focus:bg-white transition-all text-charcoal"
                  />
               </div>
            </div>
          )}
          <div className="flex gap-2">
            <button 
              onClick={() => {
                setSearchVisible(!searchVisible);
                if (searchVisible) setSearchQuery('');
              }}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${searchVisible ? 'bg-sage text-cream' : 'bg-surface-warm text-charcoal hover:bg-surface-warm/80'}`}
            >
              <span className="material-icons-round">{searchVisible ? 'close' : 'search'}</span>
            </button>
            <button 
              onClick={onProfileClick}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-warm overflow-hidden border border-surface-warm active:scale-90 transition-transform"
            >
              <img alt="头像" className="w-full h-full object-cover" src="https://picsum.photos/seed/user/100/100" />
            </button>
          </div>
        </div>

        {activeTab === 'chats' && (
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-3 px-1">
            {[
              { id: 'all', icon: 'chat_bubble', label: '全部' },
              { id: 'unread', icon: 'mark_chat_unread', label: '未读' },
              { id: 'groups', icon: 'groups', label: '群组' },
              { id: 'archived', icon: 'archive', label: '已归档' }
            ].map((cat) => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${activeCategory === cat.id ? 'bg-sage text-cream shadow-lg shadow-sage/20 scale-105 active:scale-95' : 'bg-surface-warm/60 text-charcoal/50 hover:bg-surface-warm/80 active:scale-95'}`}
              >
                <span className="material-icons-round text-[16px] leading-none">{cat.icon}</span>
                <span className="whitespace-nowrap leading-none">{cat.label}</span>
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 overflow-y-auto message-area pb-32">
        {activeTab === 'chats' && (
          <div className="px-4 mt-2">
            {filteredChats.length > 0 ? filteredChats.map((chat) => (
              <div 
                key={chat.id} 
                onClick={() => onSelectChat(chat)}
                className="flex items-center gap-4 p-3 mb-1 rounded-2xl hover:bg-surface-warm transition-colors cursor-pointer group"
              >
                <div className="relative">
                  <div className={`w-14 h-14 rounded-full border-2 ${chat.color || 'border-sage'} p-0.5 transition-transform group-hover:scale-105`}>
                    <img alt={chat.name} className="w-full h-full rounded-full object-cover" src={chat.avatar} />
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-sage border-2 border-cream rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0 border-b border-surface-warm pb-3">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className="font-bold truncate text-charcoal">{chat.name}</h3>
                    <span className="text-[10px] font-bold text-sage uppercase">{chat.lastTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className={`text-sm ${chat.unreadCount ? 'text-charcoal font-semibold' : 'text-charcoal/60'} truncate`}>
                      {chat.lastMessage}
                    </p>
                    {chat.unreadCount ? (
                      <div className="bg-sage text-cream text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        {chat.unreadCount}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
                <span className="material-icons-round text-5xl mb-4 text-charcoal/20">chat_bubble_outline</span>
                <p className="font-medium text-sm text-charcoal">暂无匹配内容</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'contacts' && <ContactsScreen onNewChatClick={onNewChatClick} onNewContactClick={onNewContactClick} searchQuery={searchQuery} />}
        {activeTab === 'calls' && <CallsScreen searchQuery={searchQuery} />}
        {activeTab === 'settings' && (
          <SettingsScreen 
            searchQuery={searchQuery} 
            onNavigate={(target) => onNavigateSettings?.(target)}
            onProfileClick={onProfileClick}
          />
        )}
      </main>

      <nav className="fixed md:absolute bottom-0 left-0 right-0 h-20 bg-cream/95 backdrop-blur-lg border-t border-surface-warm px-6 flex items-center justify-between z-40 pb-safe">
        {[
          { id: 'chats', icon: 'chat_bubble', label: '聊天', action: onChatsClick },
          { id: 'contacts', icon: 'people_alt', label: '联系人', action: onContactsClick },
          { id: 'calls', icon: 'call', label: '通话', action: onCallsClick },
          { id: 'settings', icon: 'settings', label: '设置', action: onSettingsClick }
        ].map((tab) => (
          <div 
            key={tab.id}
            onClick={tab.action} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${activeTab === tab.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
          >
            <div className={`px-5 py-1.5 rounded-full transition-colors ${activeTab === tab.id ? 'bg-sage-light text-charcoal scale-105' : ''}`}>
              <span className="material-icons-round text-[22px]">{tab.icon}</span>
            </div>
            <span className="text-[10px] font-bold text-charcoal tracking-wide">{tab.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};
