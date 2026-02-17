export type TicketStatus = 'Aberto' | 'Fechado' | 'Pendente';

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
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
  status: TicketStatus;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
}