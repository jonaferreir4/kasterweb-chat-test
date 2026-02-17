import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, MessageSquare } from "lucide-react";
import { TicketItem } from "./ticket-item";
import type { Ticket } from "../../types";

interface ChatSidebarProps {
  tickets: Ticket[];
  selectedTicketId?: string;
  onSelectTicket: (ticket: Ticket) => void;
  onDeleteTicket: (id: string) => void;
  isLoading: boolean;
  onSearch: (term: string) => void;
}

export function ChatSidebar({
  tickets,
  selectedTicketId,
  onSelectTicket,
  onDeleteTicket,
  isLoading,
  onSearch,
}: ChatSidebarProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-white shrink-0">
        <h1 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <MessageSquare className="text-blue-600" /> Kaster-Chat
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar tickets..."
            className="pl-9 bg-gray-50 border-gray-200 focus-visible:ring-blue-500"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <ScrollArea className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col w-full">
            {tickets.map((ticket) => (
              <TicketItem
                key={ticket.id}
                ticket={ticket}
                isSelected={selectedTicketId === ticket.id}
                onClick={() => onSelectTicket(ticket)}
                deleteTicket={onDeleteTicket}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}