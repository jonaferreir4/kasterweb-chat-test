import type { Message } from '../../types';
import { cn } from '../../utils/cn';

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
}

export function MessageBubble({ message, isMe }: MessageBubbleProps) {
  return (
    <div className={cn("flex w-full", isMe ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[70%] px-4 py-2 rounded-2xl text-sm shadow-sm",
          isMe 
            ? "bg-blue-600 text-white rounded-tr-sm" 
            : "bg-white text-gray-800 border border-gray-100 rounded-tl-sm"
        )}
      >
        <p className="leading-relaxed">{message.text}</p>
        <span className={cn(
          "text-[10px] block mt-1 text-right",
          isMe ? "text-blue-100" : "text-gray-400"
        )}>
          {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}