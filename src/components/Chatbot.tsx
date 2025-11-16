import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// FAQ data synced with FAQ component
const faqs = [
  {
    question: "How do I book a cab with City Cabs Outstation?",
    answer: "You can book a cab by calling +91 84282 97982, through WhatsApp, or by filling out our online booking form. Our team will confirm your booking within minutes."
  },
  {
    question: "What are your operating hours?",
    answer: "We operate 24/7 throughout the year. You can book a cab at any time, day or night, including holidays and weekends."
  },
  {
    question: "Do you provide one-way cab services?",
    answer: "Yes, we offer one-way cab services at competitive rates. You only pay for the distance traveled without any return charges."
  },
  {
    question: "Are your drivers experienced and verified?",
    answer: "All our drivers are professionally trained, experienced, and undergo thorough background verification. They are well-versed with routes and committed to passenger safety."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation is available up to 6 hours before the scheduled pickup time. Cancellations made within 6 hours may incur a nominal charge."
  },
  {
    question: "Do you provide airport pickup and drop services?",
    answer: "Yes, we specialize in Chennai Airport (MAA) transfers with flight tracking, meet & greet services, and on-time guarantee."
  },
  {
    question: "What types of vehicles do you offer?",
    answer: "We offer a range of well-maintained vehicles including sedans, SUVs, and luxury cars to suit your comfort and budget requirements."
  },
  {
    question: "How is the fare calculated?",
    answer: "Fares are calculated based on distance, vehicle type, and trip duration. We provide transparent pricing with no hidden charges. You'll receive a quote before booking."
  },
  {
    question: "Can I make multiple stops during my journey?",
    answer: "Yes, you can request multiple stops. For full-day and hourly rental packages, multiple stops are included within the package limits."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, UPI, credit/debit cards, and all major digital payment methods for your convenience."
  }
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hello! How can I help you today? Ask me anything about our cab services!" }
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    setMessages(prev => [...prev, { role: "user", content: message }]);
    
    setTimeout(() => {
      let response = "Thank you for your question. Please call/WhatsApp +91 84282 97982 for detailed assistance.";
      
      const lowerMessage = message.toLowerCase();
      
      // Check for immediate/urgent booking requests
      if (lowerMessage.includes("immediate") || lowerMessage.includes("now") || 
          lowerMessage.includes("urgent") || lowerMessage.includes("asap") ||
          lowerMessage.includes("right now") || lowerMessage.includes("quickly")) {
        response = "For immediate cab booking, please call or WhatsApp us at +91 84282 97982. We're available 24/7!";
      }
      // Check against FAQ questions
      else {
        for (const faq of faqs) {
          const keywords = faq.question.toLowerCase().split(' ').filter(word => word.length > 3);
          const matchedKeywords = keywords.filter(keyword => lowerMessage.includes(keyword));
          
          if (matchedKeywords.length >= 2) {
            response = faq.answer;
            break;
          }
        }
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
          className="fixed bottom-6 right-4 md:right-6 z-50 w-14 h-14 rounded-full shadow-2xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all hover:scale-110"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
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
