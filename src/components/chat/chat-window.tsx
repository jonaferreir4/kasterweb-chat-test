import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Send, Paperclip } from "lucide-react";
import { MessageBubble } from "./message-bubble";
import type { Ticket, Message } from "../../types";

interface ChatWindowProps {
  ticket: Ticket;
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
}

export function ChatWindow({ ticket, messages, isLoading, onSendMessage }: ChatWindowProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100';
      case 'closed': return 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-100';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 justify-between shrink-0 shadow-sm z-10">
        <div>
          <h2 className="font-semibold text-lg text-gray-900">{ticket.customerName}</h2>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            Ticket ID: <span className="font-mono">{ticket.id}</span>
          </span>
        </div>
        <Badge variant="outline" className={`uppercase text-[10px] ${getStatusStyles(ticket.status)}`}>
          {ticket.status}
        </Badge>
      </header>

      <ScrollArea className="flex-1 w-full bg-gray-50/50 overflow-y-auto">
        <div className="flex flex-col p-6 space-y-6 ">
          {isLoading ? (
            <div className="space-y-4 w-full">
              <Skeleton className="h-12 w-[60%] rounded-xl rounded-tl-none bg-gray-200" />
              <Skeleton className="h-12 w-[40%] rounded-xl rounded-tr-none bg-blue-100/50 self-end ml-auto" />
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} isMe={msg.senderId === "me"} />
              ))}
              <div ref={messagesEndRef} className="h-1" />
            </>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 bg-white border-t border-gray-200 shrink-0">
        <form
          className="flex items-center gap-2 max-w-4xl mx-auto bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all shadow-sm"
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent><p>Anexar arquivo</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <input
            className="flex-1 bg-transparent border-none focus:ring-0 text-gray-700 placeholder:text-gray-400 h-10 px-2 outline-none"
            placeholder="Digite sua mensagem..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={ticket.status === "closed"}
          />

          <Button type="submit" size="icon" className="h-10 w-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm" disabled={!inputText || ticket.status === "closed"}>
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}