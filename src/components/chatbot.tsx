
"use client";

import { Button } from "./ui/button";
import { MessageSquare } from "lucide-react";

interface ChatbotProps {
  onShowChatbot: () => void;
}

export function Chatbot({ onShowChatbot }: ChatbotProps) {
  return (
    <Button onClick={onShowChatbot}>
      <MessageSquare className="mr-2 h-4 w-4" />
      Talk to AI CoFoundry
    </Button>
  );
}
