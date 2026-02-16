import type { Ticket } from '../../types';
import { cn } from '../../utils/cn';

interface TicketItemProps {
  ticket: Ticket;
  isSelected: boolean;
  onClick: () => void;
}

export function TicketItem({ ticket, isSelected, onClick }: TicketItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 border-b border-gray-100 hover:bg-gray-100 transition-colors flex gap-3",
        isSelected && "bg-blue-50 border-l-4 border-l-blue-600 border-b-transparent"
      )}
    >
      <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
        <span className="font-semibold text-gray-500">
            {ticket.customerName.charAt(0)}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1">
          <span className={cn("font-medium truncate", isSelected ? "text-blue-700" : "text-gray-900")}>
            {ticket.customerName}
          </span>
          {ticket.unreadCount > 0 && (
            <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
              {ticket.unreadCount}
            </span>
          )}
        </div>
        <p className={cn("text-sm truncate", ticket.unreadCount > 0 ? "text-gray-800 font-medium" : "text-gray-500")}>
          {ticket.lastMessage}
        </p>
      </div>
    </button>
  );
}