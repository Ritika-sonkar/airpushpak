import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const botResponses: Record<string, string> = {
  'tour': 'We offer Do Dham and Char Dham Yatra packages by helicopter. Our packages include VIP darshan, accommodation, meals, and helicopter transfers. Would you like more details about a specific package?',
  'price': 'Our helicopter charter prices vary based on the service. For Char Dham Yatra, packages start from ₹1,85,000 per person. For custom charters, please contact our team for a personalized quote.',
  'weather': 'Weather conditions in the Himalayan region can change rapidly. We monitor conditions 24/7 and may adjust schedules for safety. All weather-related delays are covered in our packages.',
  'helicopter': 'Our fleet includes Bell 407, VT-ISG, VT-BKA, and VT-HCX helicopters. All are equipped for high-altitude mountain flying and maintained to the highest DGCA standards.',
  'safety': 'Safety is our top priority. We maintain DGCA compliance, conduct regular maintenance, employ experienced mountain pilots, and have comprehensive emergency response protocols.',
  'booking': 'To book a charter or tour package, please visit our Contact page or call us at +91 98765 43210. Our team will assist you with all requirements.',
  'char dham': 'The Char Dham Yatra covers Yamunotri, Gangotri, Kedarnath, and Badrinath over 6 days. We provide helicopter transfers, VIP darshan, meals, and 3-star accommodation.',
  'do dham': 'The Do Dham package covers Kedarnath and Badrinath over 3 days. Includes helicopter shuttle, VIP darshan, meals, and comfortable accommodation.',
  'default': 'Thank you for your interest in Air Pushpak Aviation. For specific queries, please contact our support team at +91 98765 43210 or email info@airpushpak.com. How else can I help you?'
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Welcome to Air Pushpak Aviation! I can help you with tour information, pricing, weather updates, helicopter details, and safety information. How can I assist you today?',
      isBot: true,
    },
  ]);
  const [input, setInput] = useState('');

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [keyword, response] of Object.entries(botResponses)) {
      if (keyword !== 'default' && lowerMessage.includes(keyword)) {
        return response;
      }
    }
    
    return botResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      isBot: false,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate bot thinking
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(input),
        isBot: true,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-primary text-primary-foreground rounded-full shadow-lg ${
          isOpen ? 'hidden' : ''
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <MessageCircle size={24} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-card border border-border rounded-lg shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary p-4 flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-primary-foreground">
                  Air Pushpak Assistant
                </h3>
                <p className="text-primary-foreground/70 text-sm">Online</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-background">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message.isBot
                        ? 'bg-muted text-foreground'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border bg-card">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-background border border-border rounded-sm px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  onClick={handleSend}
                  className="p-2 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
