export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Message {
  id: string;
  ticketId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  customerName: string;
  status: 'open' | 'closed';
  lastMessage: string;
  unreadCount: number;
}