import type { Ticket, Message, User } from '../types';

export const currentUser: User = {
  id: 'me',
  name: 'Jona Ferreira',
  avatarUrl: 'https://ui-avatars.com/api/?name=Jona+Ferreira&background=0D8ABC&color=fff'
};

export const mockTickets: Ticket[] = [
  {
    id: 't-101',
    customerName: 'Ana Silva',
    status: 'open',
    lastMessage: 'Acho que entendi, vou testar aqui.',
    unreadCount: 2,
    updatedAt: '2023-10-27T10:30:00Z',
  },
  {
    id: 't-102',
    customerName: 'Roberto Santos',
    status: 'closed',
    lastMessage: 'Obrigado pelo suporte!',
    unreadCount: 0,
    updatedAt: '2023-10-26T15:45:00Z',
  },
  {
    id: 't-103',
    customerName: 'Fernanda Oliveira',
    status: 'open',
    lastMessage: 'Qual o prazo de entrega para o CEP 01001-000?',
    unreadCount: 1,
    updatedAt: '2023-10-27T09:15:00Z',
  },
  {
    id: 't-104',
    customerName: 'Marcos Costa',
    status: 'pending',
    lastMessage: 'Estou aguardando o financeiro.',
    unreadCount: 0,
    updatedAt: '2023-10-25T14:20:00Z',
  },
  {
    id: 't-105',
    customerName: 'Juliana Lima',
    status: 'open',
    lastMessage: 'Não consigo redefinir minha senha.',
    unreadCount: 5,
    updatedAt: '2023-10-27T11:00:00Z',
  },
];

export const mockMessages: Message[] = [
  {
    id: 'm-1',
    ticketId: 't-101',
    senderId: 'customer',
    text: 'Olá, bom dia. Estou com dúvida na configuração do widget.',
    createdAt: '2023-10-27T10:00:00Z',
  },
  {
    id: 'm-2',
    ticketId: 't-101',
    senderId: 'me',
    text: 'Bom dia, Ana! Claro, em qual etapa você parou?',
    createdAt: '2023-10-27T10:05:00Z',
  },
  {
    id: 'm-3',
    ticketId: 't-101',
    senderId: 'customer',
    text: 'Na parte de colar o código no HTML.',
    createdAt: '2023-10-27T10:07:00Z',
  },
  {
    id: 'm-4',
    ticketId: 't-101',
    senderId: 'me',
    text: 'Você precisa colar antes da tag </body> de fechamento.',
    createdAt: '2023-10-27T10:10:00Z',
  },
  {
    id: 'm-5',
    ticketId: 't-101',
    senderId: 'customer',
    text: 'Acho que entendi, vou testar aqui.',
    createdAt: '2023-10-27T10:15:00Z',
  },

  {
    id: 'm-6',
    ticketId: 't-102',
    senderId: 'customer',
    text: 'Meu boleto venceu, pode atualizar?',
    createdAt: '2023-10-26T14:00:00Z',
  },
  {
    id: 'm-7',
    ticketId: 't-102',
    senderId: 'me',
    text: 'Segue o novo boleto em anexo.',
    createdAt: '2023-10-26T14:10:00Z',
  },
  {
    id: 'm-8',
    ticketId: 't-102',
    senderId: 'customer',
    text: 'Obrigado pelo suporte!',
    createdAt: '2023-10-26T14:15:00Z',
  },

  {
    id: 'm-9',
    ticketId: 't-103',
    senderId: 'customer',
    text: 'Qual o prazo de entrega para o CEP 01001-000?',
    createdAt: '2023-10-27T09:15:00Z',
  },
  
  {
    id: 'm-10',
    ticketId: 't-105',
    senderId: 'customer',
    text: 'Oi, preciso de ajuda urgente.',
    createdAt: '2023-10-27T10:50:00Z',
  },
  {
    id: 'm-11',
    ticketId: 't-105',
    senderId: 'customer',
    text: 'Minha senha não entra.',
    createdAt: '2023-10-27T10:51:00Z',
  },
  {
    id: 'm-12',
    ticketId: 't-105',
    senderId: 'customer',
    text: 'Já tentei o "esqueci minha senha" mas o email não chega.',
    createdAt: '2023-10-27T10:52:00Z',
  },
  {
    id: 'm-13',
    ticketId: 't-105',
    senderId: 'customer',
    text: 'Alguém?',
    createdAt: '2023-10-27T10:55:00Z',
  },
  {
    id: 'm-14',
    ticketId: 't-105',
    senderId: 'customer',
    text: 'Não consigo redefinir minha senha.',
    createdAt: '2023-10-27T11:00:00Z',
  },
];