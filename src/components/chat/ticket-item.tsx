import type { Ticket } from '../../types';
import { cn } from '../../utils/cn';
import { Trash2, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface TicketItemProps {
  ticket: Ticket;
  isSelected: boolean;
  onClick: () => void;
  deleteTicket: (id: string) => void;
}

export function TicketItem({ ticket, isSelected, onClick, deleteTicket }: TicketItemProps) {
  const statusColor = {
    Aberto: 'bg-green-500',
    Pendente: 'bg-yellow-500',
    Fechado: 'bg-gray-400'
  }[ticket.status];

  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative flex cursor-pointer gap-3 border-b border-gray-100 p-4 text-left transition-colors hover:bg-gray-50",
        isSelected && "bg-blue-50 border-l-4 border-l-blue-600 border-b-transparent"
      )}
    >
      <div className="relative shrink-0">
        <Avatar className="h-10 w-10">
          <AvatarImage src="" alt={ticket.customerName} />
          <AvatarFallback className="bg-gray-200 text-gray-600 font-bold">
            {ticket.customerName.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className={cn("absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white", statusColor)} />
      </div>

      <div className="flex-1 min-w-0 pr-1">
        <div className="mb-1 flex items-center justify-between">
          <span className={cn("truncate font-medium text-sm", isSelected ? "text-blue-700" : "text-gray-900")}>
            {ticket.customerName}
          </span>

          <div className="flex items-center gap-2 ml-2 shrink-0">
            
            {ticket.unreadCount > 0 && (
              <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] text-white flex items-center justify-center min-w-[1.25rem]">
                {ticket.unreadCount}
              </span>
            )}

            <div onClick={(e) => e.stopPropagation()}>
              <AlertDialog>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 text-gray-400 hover:text-gray-600 hover:bg-gray-200"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Opções</span>
                    </Button>
                  </DropdownMenuTrigger>
                  
                  <DropdownMenuContent align="end">
                    <AlertDialogTrigger asChild>
                      <DropdownMenuItem 
                        className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                        onSelect={(e) => e.preventDefault()}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Excluir conversa</span>
                      </DropdownMenuItem>
                    </AlertDialogTrigger>
                  </DropdownMenuContent>
                </DropdownMenu>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Excluir ticket?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta ação não pode ser desfeita. O histórico de mensagens com {ticket.customerName} será perdido permanentemente.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => deleteTicket(ticket.id)}
                    >
                      Sim, excluir
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
        
        <p className={cn(
          "truncate text-sm w-full max-w-[12rem]",
          ticket.unreadCount > 0 ? "font-medium text-gray-800" : "text-gray-500"
        )}>
          {ticket.lastMessage}
        </p>
      </div>
    </div>
  );
}