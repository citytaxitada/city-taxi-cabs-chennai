import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hello! How can I help you today? Ask me anything about our cab services!" }
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    setMessages(prev => [...prev, { role: "user", content: message }]);
    
    // Simple FAQ responses
    setTimeout(() => {
      let response = "Thank you for your question. Please call +91 84282 97982 for detailed assistance.";
      
      const lowerMessage = message.toLowerCase();
      if (lowerMessage.includes("book") || lowerMessage.includes("booking")) {
        response = "To book a cab, call +91 84282 97982 or use our WhatsApp booking. We're available 24/7!";
      } else if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("fare")) {
        response = "Our fares are competitive and transparent. Please call +91 84282 97982 for a detailed quote based on your route.";
      } else if (lowerMessage.includes("airport")) {
        response = "We provide 24/7 airport transfers with flight tracking and meet & greet services. Call +91 84282 97982 to book.";
      } else if (lowerMessage.includes("one way")) {
        response = "Yes! We offer one-way cab services at 50% savings. No return charges! Call +91 84282 97982 to book.";
      }
      
      setMessages(prev => [...prev, { role: "bot", content: response }]);
    }, 500);
    
    setMessage("");
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-4 md:right-6 z-50 w-16 h-16 rounded-full shadow-2xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all hover:scale-110"
          size="icon"
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-4 md:right-6 z-50 w-[350px] md:w-[400px] shadow-2xl animate-scale-in">
          <CardHeader className="bg-gradient-to-r from-primary to-secondary text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">City Cabs Assistant</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            {/* Messages */}
            <div className="h-[300px] overflow-y-auto mb-4 space-y-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button onClick={handleSend} size="icon" className="bg-primary">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
