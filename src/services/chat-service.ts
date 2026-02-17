import type { Ticket, Message, TicketStatus } from '../types';
import initialData from '../data/mock-data.json'; 

const simulateDelay = () => {
  const ms = Math.floor(Math.random() * 400) + 200;
  return new Promise(resolve => setTimeout(resolve, ms));
};

let localTickets: Ticket[] = [...initialData.tickets] as Ticket[];
let localMessages: Message[] = [...initialData.messages] as Message[];
const currentUser = initialData.currentUser;

export const chatService = {

  getTickets: async (): Promise<Ticket[]> => {
    await simulateDelay();
    return [...localTickets].sort((a, b) => {
      if (b.unreadCount !== a.unreadCount) return b.unreadCount - a.unreadCount;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  },

  getMessagesByTicketId: async (ticketId: string): Promise<Message[]> => {
    await simulateDelay();
    return localMessages.filter(msg => msg.ticketId === ticketId);
  },

  deleteTicket: async (ticketId: string): Promise<void> => {
    await simulateDelay();
    localTickets = localTickets.filter(t => t.id !== ticketId);
    localMessages = localMessages.filter(m => m.ticketId !== ticketId);
  },

  sendMessage: async (ticketId: string, text: string): Promise<Message> => {
    await simulateDelay();

    const newMessage: Message = {
      id: crypto.randomUUID(),
      ticketId,
      senderId: currentUser.id,
      text,
      createdAt: new Date().toISOString(),
    };

    localMessages.push(newMessage);

    const ticketIndex = localTickets.findIndex(t => t.id === ticketId);
    if (ticketIndex > -1) {
      localTickets[ticketIndex] = {
        ...localTickets[ticketIndex],
        lastMessage: text,
        updatedAt: new Date().toISOString(),
        unreadCount: 0 
      };
    }

    return newMessage;
  },

  markAsRead: async (ticketId: string): Promise<void> => {
    const ticketIndex = localTickets.findIndex(t => t.id === ticketId);
    if (ticketIndex > -1) {
      localTickets[ticketIndex].unreadCount = 0;
    }
  },

  updateTicketStatus: async (ticketId: string, status: TicketStatus): Promise<void> => {
    await simulateDelay();
    const ticketIndex = localTickets.findIndex(t => t.id === ticketId);
    if (ticketIndex > -1) {
      localTickets[ticketIndex].status = status;
    }
  }
};