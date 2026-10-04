import { createContext, useContext, useState, ReactNode } from "react";

type ActiveAssistant = "none" | "chatbot" | "voice";

interface AssistantStateContextType {
  activeAssistant: ActiveAssistant;
  openChatbot: () => void;
  openVoiceAssistant: () => void;
  closeAll: () => void;
}

const AssistantStateContext = createContext<AssistantStateContextType | undefined>(undefined);

export const AssistantStateProvider = ({ children }: { children: ReactNode }) => {
  const [activeAssistant, setActiveAssistant] = useState<ActiveAssistant>("none");

  const openChatbot = () => setActiveAssistant("chatbot");
  const openVoiceAssistant = () => setActiveAssistant("voice");
  const closeAll = () => setActiveAssistant("none");

  return (
    <AssistantStateContext.Provider value={{ activeAssistant, openChatbot, openVoiceAssistant, closeAll }}>
      {children}
    </AssistantStateContext.Provider>
  );
};

export const useAssistantState = () => {
  const context = useContext(AssistantStateContext);
  if (!context) {
    throw new Error("useAssistantState must be used within AssistantStateProvider");
  }
  return context;
};
