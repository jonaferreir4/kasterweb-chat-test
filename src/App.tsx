import { useChat } from "./hooks/useChat";
import { ChatLayout } from "./layouts/chat-layout";
import { ChatSidebar } from "./components/chat/chat-sidebar";
import { ChatWindow } from "./components/chat/chat-window";
import { ChatEmptyState } from "./components/chat/chat-empty-state";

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
    deleteTicket,
  } = useChat();

  return (
    <ChatLayout
      sidebar={
        <ChatSidebar
          tickets={tickets}
          selectedTicketId={selectedTicket?.id}
          onSelectTicket={setSelectedTicket}
          onDeleteTicket={deleteTicket}
          isLoading={loadingTickets}
          onSearch={setSearchTerm}
        />
      }
      chatWindow={
        selectedTicket ? (
          <ChatWindow
            ticket={selectedTicket}
            messages={messages}
            isLoading={loadingMessages}
            onSendMessage={sendMessage}
          />
        ) : (
          <ChatEmptyState />
        )
      }
    />
  );
}

export default App;