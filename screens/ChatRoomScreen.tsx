
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChatThread, Message } from '../types';
import { GoogleGenAI } from "@google/genai";

interface ChatRoomScreenProps {
  chat: ChatThread;
  onBack: () => void;
}

export const ChatRoomScreen: React.FC<ChatRoomScreenProps> = ({ chat, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'them',
      text: "嘿！我们今天的下午设计评审还照常进行吗？我已经更新了 Figma 原型图。",
      timestamp: '10:24 AM'
    },
    {
      id: '2',
      sender: 'me',
      text: "没问题！我非常喜欢那种自然的大地色调。下午3点可以吗？",
      timestamp: '10:26 AM',
      status: 'read'
    },
    {
      id: '3',
      sender: 'them',
      text: "这是新色盘的预览，你觉得怎么样？",
      timestamp: '10:30 AM',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsl5am6p9NrWF0mgVtTRD7zYeaS9ktTwnpgQGBH0m9fD9NPQzrgiL-ReG6JrSVFTTO6NnlXl12AR9xPMQa9CaqRx8duM0Ms7gPTdD6SMWAvqj6QzqlFEGOcsIkdK1fUd2XEiTdp7u_BOofml_4nkNBwizmo4hCDQU1fffzVLudqd_UMXdXzKGchKCadxHqf9rmJdqGfIP6aGkOtd6uYaGIGyj_ekRW92OncqtXBoOJ-Bf_HQ7ucaIQVJGo7bdvVr14YzAy4eUZnl8'
    },
    {
      id: '4',
      sender: 'me',
      text: "对比效果很棒，这些有机纹理看起来让人很平静。🌿",
      timestamp: '10:32 AM',
      status: 'read'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && !isSearching) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isSearching]);

  const filteredMessages = useMemo(() => {
    if (!searchQuery.trim()) return messages;
    return messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [messages, searchQuery]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const myMessage: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setMessages(prev => [...prev, myMessage]);
    setInputText('');
    setIsTyping(true);

    if (chat.name.includes('Alex')) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: inputText,
          config: {
            systemInstruction: "你是 Alex Rivers，一个热爱大地色调的专业设计师。你友好、富有创意且对自然灵感的审美充满热情。请使用简短、自然的中文进行对话。"
          }
        });

        const reply: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'them',
          text: response.text || "听起来不错！让我们再详谈。",
          timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, reply]);
      } catch (error) {
        console.error("Gemini Error:", error);
        setTimeout(() => {
          const reply: Message = {
            id: (Date.now() + 1).toString(),
            sender: 'them',
            text: "太好了！我会研究一下你提到的那些纹理。",
            timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
          };
          setMessages(prev => [...prev, reply]);
        }, 1500);
      } finally {
        setIsTyping(false);
      }
    } else {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-earth-bg animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b border-earth-surface/60 ios-blur bg-earth-bg/80">
        <div className="flex items-center flex-1 min-w-0">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 text-earth-accent hover:bg-earth-sage/20 rounded-full transition-colors flex-shrink-0"
          >
            <span className="material-icons-round">chevron_left</span>
          </button>
          {!isSearching ? (
            <div className="flex items-center ml-1 overflow-hidden">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-earth-sage flex-shrink-0">
                <img alt={chat.name} className="w-full h-full object-cover" src={chat.avatar} />
              </div>
              <div className="ml-3 truncate">
                <h2 className="text-[15px] font-bold tracking-tight text-earth-text-dark truncate">{chat.name}</h2>
                <div className="flex items-center">
                  <span className={`w-2 h-2 ${chat.online ? 'bg-earth-accent' : 'bg-earth-text-dark/20'} rounded-full mr-1.5`}></span>
                  <span className="text-[11px] font-medium text-earth-text-dark/60">{chat.online ? '在线' : '离线'}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 ml-2 animate-in slide-in-from-right duration-300">
               <input 
                 autoFocus
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-earth-surface/60 border-none rounded-full px-4 py-2 text-sm focus:ring-earth-sage focus:bg-white transition-all text-earth-text-dark"
                 placeholder="在聊天中搜索..."
               />
            </div>
          )}
        </div>
        <div className="flex items-center space-x-1 ml-2">
          <button 
            onClick={() => {
              setIsSearching(!isSearching);
              if (isSearching) setSearchQuery('');
            }}
            className={`p-2 rounded-full transition-colors ${isSearching ? 'text-earth-accent bg-earth-sage/20' : 'text-earth-accent/80 hover:bg-earth-sage/20'}`}
          >
            <span className="material-icons-round text-[22px]">{isSearching ? 'close' : 'search'}</span>
          </button>
          {!isSearching && (
            <>
              <button className="p-2 text-earth-accent/80 hover:bg-earth-sage/20 rounded-full transition-colors">
                <span className="material-icons-round text-[22px]">videocam</span>
              </button>
              <button className="p-2 text-earth-accent/80 hover:bg-earth-sage/20 rounded-full transition-colors">
                <span className="material-icons-round text-[22px]">call</span>
              </button>
            </>
          )}
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto message-area p-4 space-y-6 flex flex-col">
        {isSearching && searchQuery && (
           <div className="text-center py-2">
              <span className="text-[10px] font-bold text-earth-accent uppercase px-3 py-1 bg-earth-sage/10 rounded-full">
                搜索结果: {filteredMessages.length} 条消息
              </span>
           </div>
        )}

        <div className="flex justify-center my-4">
          <span className="text-[10px] font-bold tracking-widest text-earth-text-dark/40 uppercase bg-earth-surface px-3 py-1 rounded-full">今天</span>
        </div>

        {filteredMessages.length > 0 ? filteredMessages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-end ${msg.sender === 'me' ? 'justify-end self-end' : 'space-x-2'} max-w-[85%]`}
          >
            <div className={`flex-1 ${msg.sender === 'me' ? 'flex flex-col items-end' : ''}`}>
              <div className={`${msg.sender === 'me' ? 'bg-earth-sage rounded-br-lg' : 'bg-earth-surface rounded-bl-lg'} text-earth-text-dark ${msg.image ? 'p-1.5' : 'px-4 py-3'} rounded-3xl shadow-sm`}>
                {msg.image && (
                  <div className="rounded-2xl overflow-hidden mb-2 aspect-video">
                    <img alt="图片附件" className="w-full h-full object-cover" src={msg.image} />
                  </div>
                )}
                {msg.text && (
                   <p className={`${msg.image ? 'px-2.5 pb-2' : ''} text-[14px] leading-relaxed`}>
                    {msg.text}
                  </p>
                )}
              </div>
              <div className="flex items-center mt-1 mr-1 ml-1">
                <span className="text-[10px] text-earth-text-dark/40 mr-1">{msg.timestamp}</span>
                {msg.sender === 'me' && (
                  <span className={`material-icons-round text-[14px] ${msg.status === 'read' ? 'text-earth-accent' : 'text-earth-text-dark/20'}`}>
                    {msg.status === 'read' ? 'done_all' : 'done'}
                  </span>
                )}
              </div>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 opacity-30 text-sm">找不到相关消息</div>
        )}

        {isTyping && !isSearching && (
          <div className="flex items-end space-x-2 max-w-[85%] animate-pulse">
            <div className="bg-earth-surface px-4 py-3 rounded-3xl rounded-bl-lg">
              <p className="text-[14px] text-earth-text-dark/60 italic">对方正在输入...</p>
            </div>
          </div>
        )}
        <div className="h-4"></div>
      </main>

      {!isSearching && (
        <footer className="p-4 bg-earth-bg border-t border-earth-surface pb-safe">
          <div className="flex items-center space-x-2">
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-earth-surface text-earth-text-dark/60 hover:text-earth-accent transition-colors">
              <span className="material-icons-round">add</span>
            </button>
            <div className="flex-1 relative flex items-center">
              <input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="w-full h-11 pl-4 pr-10 bg-earth-surface/50 border-none rounded-full text-[14px] focus:ring-2 focus:ring-earth-sage focus:bg-earth-surface transition-all text-earth-text-dark placeholder-earth-text-dark/30" 
                placeholder="输入消息..." 
                type="text"
              />
              <button className="absolute right-3 text-earth-text-dark/40 hover:text-earth-accent transition-colors">
                <span className="material-icons-round text-[20px]">mood</span>
              </button>
            </div>
            <button 
              onClick={handleSendMessage}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-earth-accent text-white shadow-lg shadow-earth-accent/20 hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="material-icons-round">send</span>
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
