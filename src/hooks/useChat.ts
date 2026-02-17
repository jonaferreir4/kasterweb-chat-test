import { useState, useEffect } from "react";
import { chatService } from "../services/chat-service";
import type { Ticket, Message } from "../types";

export function useChat() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    chatService.getTickets().then((data) => {
      setTickets(data);
      setLoadingTickets(false);
    });
  }, []);

  useEffect(() => {
    if (!selectedTicket) return;

    if (selectedTicket.unreadCount > 0) {
      setTickets((prev) =>
        prev.map((t) =>
          t.id === selectedTicket.id ? { ...t, unreadCount: 0 } : t
        )
      );
      
      setSelectedTicket((prev) => prev ? { ...prev, unreadCount: 0 } : null);

      chatService.markAsRead(selectedTicket.id);
    }

    setLoadingMessages(true);
    chatService.getMessagesByTicketId(selectedTicket.id).then((data) => {
      setMessages(data);
      setLoadingMessages(false);
    });
  }, [selectedTicket?.id]);

  const sendMessage = async (text: string) => {
    if (!selectedTicket) return;

    const tempId = crypto.randomUUID();
    const optimisticMessage: Message = {
      id: tempId,
      ticketId: selectedTicket.id,
      senderId: "me",
      text,
      createdAt: new Date().toISOString(),
    };
    
    setMessages((prev) => [...prev, optimisticMessage]);

    setTickets((prevTickets) => {
        const updated = prevTickets.map(t => 
          t.id === selectedTicket.id 
            ? { ...t, lastMessage: text, updatedAt: new Date().toISOString() } 
            : t
        );
        return updated.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    });

    try {
        const serverMessage = await chatService.sendMessage(selectedTicket.id, text);
        setMessages((prev) => prev.map(m => m.id === tempId ? serverMessage : m));
    } catch (error) {
        setMessages((prev) => prev.filter(m => m.id !== tempId));
          
    }
  };

  const filteredTickets = tickets.filter(
    (t) =>
      t.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.includes(searchTerm),
  );

  const deleteTicket = async (ticketId: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket(null);
      setMessages([]);
    }
    
    await chatService.deleteTicket(ticketId);
  };

  return {
    tickets: filteredTickets,
    setSearchTerm,
    selectedTicket,
    setSelectedTicket,
    messages,
    loadingTickets,
    loadingMessages,
    sendMessage,
    deleteTicket,
  };
}