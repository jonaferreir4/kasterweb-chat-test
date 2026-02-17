import { MessageSquare } from "lucide-react";

export function ChatEmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-gray-50/30">
      <div className="bg-gray-100 p-6 rounded-full mb-4">
        <MessageSquare className="w-12 h-12 text-gray-300" />
      </div>
      <h3 className="text-lg font-semibold text-gray-600">Nenhum ticket selecionado</h3>
      <p className="text-sm">Selecione uma conversa na lista para iniciar o atendimento</p>
    </div>
  );
}