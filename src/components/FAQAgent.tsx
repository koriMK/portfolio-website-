import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const faqData: Record<string, string> = {
  'services': 'Tiki offers comprehensive digital solutions including web development, mobile app development, UI/UX design, e-commerce solutions, digital strategy, and consulting services. We specialize in React, TypeScript, Node.js, and modern cloud technologies.',
  'contact': 'You can reach us via email at contact@tiki.com or through the contact form on this website. Our team typically responds within 24 hours during business days.',
  'rates': 'Our pricing is customized based on project scope, complexity, and timeline. We offer both fixed-price project contracts and flexible retainer arrangements. Contact us for a detailed quote tailored to your specific needs.',
  'timeline': 'Project timelines typically range from 4-12 weeks depending on scope and complexity. We provide detailed project roadmaps during the consultation phase and maintain transparent communication throughout development.',
  'technologies': 'We work with cutting-edge technologies including React, Next.js, TypeScript, Node.js, Python, PostgreSQL, MongoDB, AWS, Docker, React Native, and more. Check out our Technologies section for the complete stack!',
  'experience': 'Tiki is a leading digital solutions company with a team of 50+ experienced professionals. We have successfully delivered 200+ projects across 25+ countries, serving clients from startups to Fortune 500 companies.',
  'availability': 'We are currently accepting new projects! Our team has capacity for both short-term and long-term engagements. Reach out through our contact section to discuss your requirements.',
  'process': 'Our process includes: 1) Discovery & Consultation, 2) Strategy & Planning, 3) Design & Prototyping, 4) Development & Testing, 5) Deployment & Launch, 6) Ongoing Support & Optimization.',
  'portfolio': 'You can view our featured projects in the Portfolio section showcasing work in e-commerce, fintech, real estate, and more. Each case study highlights the technologies used and business outcomes achieved.',
  'industries': 'We serve diverse industries including e-commerce, fintech, healthcare, real estate, education, logistics, and more. Our versatile team adapts to unique industry requirements and compliance standards.',
  'team': 'Our team consists of experienced developers, designers, project managers, and QA specialists. We maintain high standards through continuous learning and follow industry best practices.',
  'support': 'We provide comprehensive post-launch support including maintenance, updates, performance monitoring, and feature enhancements. Support packages are customized based on your needs.',
};

export function FAQAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm Tiki's virtual assistant. I can help answer questions about our services, pricing, project timelines, technologies, and more. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    // Check for exact or partial matches
    for (const [key, value] of Object.entries(faqData)) {
      if (lowerInput.includes(key)) {
        return value;
      }
    }

    // Check for common variations
    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('charge')) {
      return faqData['rates'];
    }
    if (lowerInput.includes('email') || lowerInput.includes('reach') || lowerInput.includes('message')) {
      return faqData['contact'];
    }
    if (lowerInput.includes('when') || lowerInput.includes('time') || lowerInput.includes('long')) {
      return faqData['timeline'];
    }
    if (lowerInput.includes('work') || lowerInput.includes('project') || lowerInput.includes('do')) {
      return faqData['services'];
    }
    if (lowerInput.includes('tech') || lowerInput.includes('stack') || lowerInput.includes('tools')) {
      return faqData['technologies'];
    }
    if (lowerInput.includes('free') || lowerInput.includes('available') || lowerInput.includes('hire')) {
      return faqData['availability'];
    }

    return "I'm not sure about that specific question, but I can help with questions about: services, rates, contact info, project timelines, technologies, experience, availability, process, and portfolio. Try asking about one of these topics!";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: findBestMatch(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
          aria-label="Open chat"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-slate-900 border border-cyan-400/30 rounded-lg shadow-2xl flex flex-col z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white">Tiki Assistant</h3>
                <p className="text-xs text-cyan-100">Here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'user'
                      ? 'bg-cyan-600'
                      : 'bg-blue-600'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800 text-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-slate-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <button
                onClick={handleSend}
                className="bg-cyan-600 hover:bg-cyan-700 text-white p-2 rounded-lg transition-colors"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}