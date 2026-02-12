
import React, { useState } from 'react';
import { LoginScreen } from './screens/LoginScreen';
import { ChatListScreen } from './screens/ChatListScreen';
import { ChatRoomScreen } from './screens/ChatRoomScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NewChatScreen } from './screens/NewChatScreen';
import { NewContactScreen } from './screens/NewContactScreen';
import { SettingsDetailScreen } from './screens/SettingsDetailScreen';
import { View, ChatThread } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>('login');
  const [activeChat, setActiveChat] = useState<ChatThread | null>(null);

  const handleLogin = () => setView('chats');
  const handleSelectChat = (chat: ChatThread) => {
    setActiveChat(chat);
    setView('room');
  };
  const handleBackToChats = () => setView('chats');
  const handleLogout = () => {
    setView('login');
    setActiveChat(null);
  };

  const handleNewChatClick = () => setView('new-chat');
  const handleNewContactClick = () => setView('new-contact');

  return (
    <div className="flex justify-center items-center w-full h-full md:p-4 bg-cream-200">
      <div className="relative w-full h-full md:max-w-[430px] md:h-[844px] bg-earth-bg md:border md:border-earth-surface md:shadow-2xl overflow-hidden flex flex-col md:rounded-[3rem]">
        {/* 顶部状态栏仿真 */}
        <div className="hidden md:flex h-11 justify-between items-center px-8 shrink-0 text-earth-text-dark/80 bg-inherit z-50">
          <span className="text-xs font-semibold">9:41</span>
          <div className="flex items-center space-x-1.5">
            <span className="material-icons-round text-[14px]">signal_cellular_alt</span>
            <span className="material-icons-round text-[14px]">wifi</span>
            <span className="material-icons-round text-[18px]">battery_full</span>
          </div>
        </div>

        {/* 动态页面视图 */}
        <div className="flex-1 overflow-hidden relative">
          {view === 'login' && <LoginScreen onLogin={handleLogin} />}
          
          {(view === 'chats' || view === 'contacts' || view === 'calls' || view === 'settings') && (
            <ChatListScreen 
              onSelectChat={handleSelectChat} 
              onSettingsClick={() => setView('settings')}
              onContactsClick={() => setView('contacts')}
              onCallsClick={() => setView('calls')}
              onChatsClick={() => setView('chats')}
              onProfileClick={() => setView('profile')}
              onNewChatClick={handleNewChatClick}
              onNewContactClick={handleNewContactClick}
              activeTab={view as 'chats' | 'contacts' | 'calls' | 'settings'}
              onNavigateSettings={(target) => setView(target)}
            />
          )}

          {view === 'profile' && (
            <ProfileScreen onBack={() => setView('settings')} />
          )}

          {view === 'new-chat' && (
            <NewChatScreen onBack={handleBackToChats} onSelectContact={handleSelectChat} />
          )}

          {view === 'new-contact' && (
            <NewContactScreen onBack={() => setView('contacts')} />
          )}

          {view === 'room' && activeChat && (
            <ChatRoomScreen 
              chat={activeChat} 
              onBack={handleBackToChats} 
            />
          )}

          {/* 统一处理设置详情页 */}
          {['privacy', 'notifications', 'wallpaper', 'chat-history', 'help', 'about'].includes(view) && (
            <SettingsDetailScreen 
              type={view as any} 
              onBack={() => setView('settings')} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
