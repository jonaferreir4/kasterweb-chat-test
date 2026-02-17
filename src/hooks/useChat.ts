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

    setLoadingMessages(true);
    chatService.getMessagesByTicketId(selectedTicket.id).then((data) => {
      setMessages(data);
      setLoadingMessages(false);
    });
  }, [selectedTicket]);

  const sendMessage = async (text: string) => {
    if (!selectedTicket) return;

    const newMessage = await chatService.sendMessage(selectedTicket.id, text);
    setMessages((prev) => [...prev, newMessage]);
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
