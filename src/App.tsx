import { useState } from 'react';
import { useChat } from './hooks/useChat';
import { ChatLayout } from './layouts/chat-layout';
import { TicketItem } from './components/chat/ticket-item';
import { MessageBubble } from './components/chat/message-bubble';
import { Input } from './components/input';
import { Button } from './components/button';
import { Skeleton } from './components/skeleton';
import { Send, Search, MessageSquare } from 'lucide-react';

function App() {
  const { 
    tickets, 
    selectedTicket, 
    setSelectedTicket, 
    messages, 
    loadingTickets, 
    loadingMessages, 
    sendMessage,
    setSearchTerm,
    deleteTicket
  } = useChat();

  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  const SidebarContent = (
    <>
      <div className="p-4 border-b border-gray-200 bg-white">
        <h1 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
           <MessageSquare className="text-blue-600"/> K-Chat
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Buscar tickets..." 
            className="pl-9"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {loadingTickets ? (
           <div className="p-4 space-y-4">
             {[1,2,3].map(i => <div key={i} className="flex gap-3"><Skeleton className="h-10 w-10 rounded-full"/><div className="flex-1 space-y-2"><Skeleton className="h-4 w-20"/><Skeleton className="h-3 w-full"/></div></div>)}
           </div>
        ) : (
          tickets.map(ticket => (
            <TicketItem 
              key={ticket.id} 
              ticket={ticket} 
              isSelected={selectedTicket?.id === ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              deleteTicket={deleteTicket}
            />
          ))
        )}
      </div>
    </>
  );

  const ChatWindowContent = selectedTicket ? (
    <>
      <header className="h-16 border-b border-gray-200 bg-white flex items-center px-6 justify-between shrink-0">
        <div>
          <h2 className="font-semibold text-lg">{selectedTicket.customerName}</h2>
          <span className="text-xs text-gray-500">Ticket ID: {selectedTicket.id}</span>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            selectedTicket.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
        }`}>
            {selectedTicket.status.toUpperCase()}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
        {loadingMessages ? (
           <div className="space-y-4">
             <Skeleton className="h-12 w-[60%]"/>
             <Skeleton className="h-12 w-[40%] self-end ml-auto"/>
           </div>
        ) : (
          messages.map(msg => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isMe={msg.senderId === 'me'} 
            />
          ))
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-200 shrink-0">
        <form 
          className="flex gap-2 max-w-4xl mx-auto"
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <Input 
            placeholder="Digite sua mensagem..." 
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            disabled={selectedTicket.status === 'closed'}
          />
          <Button type="submit" disabled={!inputText || selectedTicket.status === 'closed'}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </>
  ) : (
    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/30">
      <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
      <p>Selecione um ticket para iniciar o atendimento</p>
    </div>
  );

  return <ChatLayout sidebar={SidebarContent} chatWindow={ChatWindowContent} />;
}

export default App;