
export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'them';
  timestamp: string;
  image?: string;
  status?: 'sent' | 'delivered' | 'read';
}

export interface ChatThread {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  unreadCount?: number;
  online?: boolean;
  type: 'individual' | 'group';
  color?: string; // For border decoration as seen in designs
}

export type View = 
  | 'login' | 'chats' | 'room' | 'contacts' | 'calls' | 'settings' | 'profile' 
  | 'new-chat' | 'new-contact' | 'privacy' | 'notifications' | 'wallpaper' 
  | 'chat-history' | 'help' | 'about';

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: string;
  online: boolean;
}

export interface CallRecord {
  id: string;
  name: string;
  avatar: string;
  type: 'incoming' | 'outgoing' | 'missed';
  time: string;
}
