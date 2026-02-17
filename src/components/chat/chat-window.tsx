import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Send, Paperclip, ArrowLeft, FileText, X } from "lucide-react";
import { MessageBubble } from "./message-bubble";
import type { Ticket, Message } from "../../types";

interface ChatWindowProps {
  ticket: Ticket;
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  onBack: () => void;
}

export function ChatWindow({ ticket, messages, isLoading, onSendMessage, onBack }: ChatWindowProps) {
  const [inputText, setInputText] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null); 
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

 const handleSend = () => {
    if (!inputText.trim() && !attachment) return;

    let finalMessage = inputText;
    if (attachment) {
      finalMessage = attachment.name + (inputText ? `\n${inputText}` : ""); 
    }

    onSendMessage(finalMessage);
    setInputText("");
    setAttachment(null);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };


  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Aberto': return 'bg-green-100 text-green-700 border-green-200 hover:bg-green-100';
      case 'Pendente': return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100';
      case 'Fechado': return 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-100';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-4 md:px-6 justify-between shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3 overflow-hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden shrink-0 -ml-2 text-gray-500 hover:text-gray-700" 
            onClick={onBack}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div className="min-w-0">
            <h2 className="font-semibold text-lg text-gray-900 truncate">{ticket.customerName}</h2>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              Ticket ID: <span className="font-mono">{ticket.id}</span>
            </span>
          </div>
        </div>
        <Badge variant="outline" className={`uppercase text-[10px] shrink-0 ${getStatusStyles(ticket.status)}`}>
          {ticket.status}
        </Badge>
      </header>

      <ScrollArea className="flex-1 w-full bg-gray-50/50 overflow-y-auto">
        <div className="flex flex-col p-6 space-y-6">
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
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileSelect} 
          className="hidden" 
        />

        {attachment && (
          <div className="flex items-center gap-2 mb-3 bg-blue-50 border border-blue-100 p-2 rounded-lg w-fit animate-in fade-in slide-in-from-bottom-2">
            <div className="bg-white p-1.5 rounded-md shadow-sm">
              <FileText className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-blue-900 truncate max-w-[200px]">
                {attachment.name}
              </span>
              <span className="text-[10px] text-blue-600">
                {(attachment.size / 1024).toFixed(1)} KB
              </span>
            </div>
            <button 
              onClick={removeAttachment}
              className="ml-2 p-1 hover:bg-blue-200 rounded-full transition-colors"
            >
              <X className="w-3 h-3 text-blue-700" />
            </button>
          </div>
        )}

        <form
          className="flex items-center gap-2 max-w-4xl mx-auto bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all shadow-sm"
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon"
                  className="text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full h-10 w-10 shrink-0"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent><p>Anexar arquivo</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Input
            className="flex-1 bg-transparent border-0 shadow-none focus-visible:ring-0 text-gray-700 placeholder:text-gray-400 h-10 px-2"
            placeholder="Digite sua mensagem..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={ticket.status === "Fechado"}
            autoComplete="off"
          />

          <Button 
            type="submit" 
            size="icon" 
            className="h-10 w-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm shrink-0" 
            disabled={(!inputText && !attachment) || ticket.status === "Fechado"}
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}