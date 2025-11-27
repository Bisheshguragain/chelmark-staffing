import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2, Maximize2 } from 'lucide-react';

/**
 * Live Chat Widget Component - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Floating chat widget with professional messaging interface
 */

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

interface QuickReply {
  id: string;
  label: string;
  message: string;
  response: string;
}

const QUICK_REPLIES: QuickReply[] = [
  {
    id: 'compliance-time',
    label: '⏱️ Compliance Timeline',
    message: 'How long does the compliance process take?',
    response: 'The compliance process typically takes 2-4 weeks from initial application to final approval. This includes DBS checks (5-10 working days), reference verification (3-5 days), and health screening (2-3 days). Some checks may run in parallel to expedite the process. We\'ll keep you updated throughout.',
  },
  {
    id: 'job-sectors',
    label: '🏢 Our Sectors',
    message: 'What sectors do you work in?',
    response: 'We specialize in six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Each sector has specific compliance requirements and opportunities. Which sector interests you most?',
  },
  {
    id: 'dbs-check',
    label: '🔍 DBS Checks',
    message: 'Do I need a DBS check?',
    response: 'Yes, DBS checks are required for most roles, especially those involving vulnerable individuals or sensitive environments. The type of DBS check depends on your sector: Enhanced DBS for Care/Education/Security, Standard DBS for others. We\'ll guide you through the entire process.',
  },
  {
    id: 'apply-now',
    label: '📝 How to Apply',
    message: 'How do I apply for a job?',
    response: 'Applying is easy! Browse our job listings, click on a role that interests you, and fill out the application form. You\'ll need to provide your CV, contact details, and relevant experience. Our team will review your application and contact you within 2-3 business days.',
  },
  {
    id: 'contact-info',
    label: '📞 Contact Details',
    message: 'How can I contact you?',
    response: 'You can reach us in several ways: Call us at 0121 269 0130, email info@chelmark.co.uk, or use this chat. Our support team is available Monday-Friday, 9am-5pm. For urgent matters, calling is the fastest option.',
  },
  {
    id: 'candidate-employer',
    label: '👥 Are you a Candidate or Employer?',
    message: 'I\'m looking to hire staff',
    response: 'Great! We work with employers across all sectors. We can help you find qualified professionals for your specific needs. Please contact us at info@chelmark.co.uk or call 0121 269 0130 to discuss your staffing requirements. Our team will provide a tailored solution.',
  },
];

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 Welcome to Chelmark Staffing. How can we help you today?',
      sender: 'agent',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleQuickReply = (quickReply: QuickReply) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: quickReply.message,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setShowQuickReplies(false);
    setIsTyping(true);

    // Simulate agent response with the quick reply answer
    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: quickReply.response,
        sender: 'agent',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setShowQuickReplies(false);
    setIsTyping(true);

    // Simulate agent response after a delay
    setTimeout(() => {
      const agentResponses = [
        "Thanks for reaching out! Our team is reviewing your message. We typically respond within 2 minutes during business hours.",
        "Great question! Can you tell me more about what you're looking for? Are you a candidate or an employer?",
        "We'd be happy to help! Which sector are you interested in - Care, Education, FM, Security, or Hospitality?",
        "Perfect! One of our specialists will be with you shortly. In the meantime, feel free to browse our job listings.",
        "Thanks for your interest in Chelmark Staffing. You can also call us at 0121 269 0130 for immediate assistance.",
      ];

      const randomResponse = agentResponses[Math.floor(Math.random() * agentResponses.length)];

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        sender: 'agent',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#C1121F] text-white rounded-full shadow-lg hover:shadow-xl hover:bg-[#A00D1A] transition-all duration-300 flex items-center justify-center z-40 group"
        aria-label="Open chat"
      >
        <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-h-96 bg-white rounded-lg shadow-2xl flex flex-col z-40 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A1F44] to-[#1A2F5A] text-white p-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg">Chelmark Support</h3>
          <p className="text-xs text-gray-300">We typically reply in minutes</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-white/10 rounded transition-colors"
            aria-label="Minimize chat"
          >
            {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/10 rounded transition-colors"
            aria-label="Close chat"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {/* Quick Replies Section */}
            {showQuickReplies && messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-600 px-2">Quick Answers:</p>
                <div className="grid grid-cols-1 gap-2">
                  {QUICK_REPLIES.map((quickReply) => (
                    <button
                      key={quickReply.id}
                      onClick={() => handleQuickReply(quickReply)}
                      className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-[#0A1F44] transition-all duration-200 text-sm font-medium text-gray-700 hover:text-[#0A1F44]"
                    >
                      {quickReply.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-[#C1121F] text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-red-100' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 border border-gray-200 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C1121F] text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={inputValue.trim() === ''}
                className="p-2 bg-[#C1121F] text-white rounded-lg hover:bg-[#A00D1A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
