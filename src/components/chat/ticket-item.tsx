import type { Ticket } from '../../types';
import { cn } from '../../utils/cn';
import { Trash2 } from 'lucide-react';

interface TicketItemProps {
  ticket: Ticket;
  isSelected: boolean;
  onClick: () => void;
  deleteTicket: (id: string) => void;
}

export function TicketItem({ ticket, isSelected, onClick, deleteTicket }: TicketItemProps) {
  const statusColor = {
    open: 'bg-green-500',
    pending: 'bg-yellow-500',
    closed: 'bg-gray-400'
  }[ticket.status];

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative flex cursor-pointer gap-3 border-b border-gray-100 p-4 text-left transition-colors hover:bg-gray-50",
        isSelected && "bg-blue-50 border-l-4 border-l-blue-600 border-b-transparent"
      )}
    >
      <div className="relative">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200">
          <span className="font-semibold text-gray-500">
            {ticket.customerName.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className={cn("absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white", statusColor)} />
      </div>

      <div className="min-w-0 flex-1 pr-8">
        <div className="mb-1 flex items-baseline justify-between">
          <span className={cn("truncate font-medium", isSelected ? "text-blue-700" : "text-gray-900")}>
            {ticket.customerName}
          </span>
          {ticket.unreadCount > 0 && (
            <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] text-white">
              {ticket.unreadCount}
            </span>
          )}
        </div>
        <p className={cn("truncate text-sm", ticket.unreadCount > 0 ? "font-medium text-gray-800" : "text-gray-500")}>
          {ticket.lastMessage}
        </p>
      </div>

     <button
        onClick={(e) => {
          e.stopPropagation(); 
          if (confirm('Deseja excluir este ticket?')) {
            deleteTicket(ticket.id);
          }
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-gray-400 opacity-0 transition-all hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
        title="Excluir conversa"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}