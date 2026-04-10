
import { useState, useRef, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface Message {
  id: string;
  text: string;
  sender: 'customer' | 'chef';
  timestamp: Date;
}

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm Chef Titi. How can I help you today? You can ask about our menu, place an order, or book my services!",
      sender: 'chef',
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [showCustomerForm, setShowCustomerForm] = useState(true);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Poll for new messages using Supabase directly
  useEffect(() => {
    if (!conversationId || showCustomerForm) return;

    const pollMessages = async () => {
      try {
        // Get messages directly from Supabase
        const { data: messagesData, error } = await supabase
          .from('chat_messages')
          .select('*')
          .eq('conversation_id', conversationId)
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error fetching messages:', error);
          return;
        }

        if (messagesData) {
          const formattedMessages = messagesData.map((msg: any) => ({
            id: msg.id.toString(),
            text: msg.message,
            sender: msg.sender_type === 'chef' ? 'chef' : 'customer',
            timestamp: new Date(msg.created_at)
          }));

          // Add the initial greeting if no messages exist yet
          if (formattedMessages.length === 0) {
            setMessages([{
              id: '1',
              text: "Hello! I'm Chef Titi. How can I help you today? You can ask about our menu, place an order, or book my services!",
              sender: 'chef',
              timestamp: new Date()
            }]);
          } else {
            // Combine greeting with actual messages
            const hasGreeting = formattedMessages.some((msg: Message) => 
              msg.sender === 'chef' && msg.text.includes("Hello! I'm Chef Titi")
            );

            if (!hasGreeting) {
              const allMessages = [
                {
                  id: '1',
                  text: "Hello! I'm Chef Titi. How can I help you today? You can ask about our menu, place an order, or book my services!",
                  sender: 'chef' as const,
                  timestamp: new Date(Date.now() - 1000) // Make it slightly older
                },
                ...formattedMessages
              ];
              setMessages(allMessages);
            } else {
              setMessages(formattedMessages);
            }
          }
        }
      } catch (error) {
        console.error('Error polling messages:', error);
      }
    };

    // Initial load
    pollMessages();

    // Set up polling interval - every 2 seconds for real-time updates
    const interval = setInterval(pollMessages, 2000);

    return () => clearInterval(interval);
  }, [conversationId, showCustomerForm]);

  const startConversation = async () => {
    if (!customerInfo.name || !customerInfo.email) {
      alert('Please provide your name and email to start chatting');
      return;
    }

    setIsLoading(true);
    try {
      const { data: conversation, error } = await supabase
        .from('chat_conversations')
        .insert({
          customer_name: customerInfo.name,
          customer_email: customerInfo.email,
          customer_phone: customerInfo.phone || null,
          status: 'active'
        })
        .select()
        .single();

      if (error) throw error;

      if (conversation && conversation.id) {
        setConversationId(conversation.id);
        setShowCustomerForm(false);
      }
    } catch (error) {
      console.error('Error starting conversation:', error);
      alert('Error starting chat. Please check your connection and try again.');
    }
    setIsLoading(false);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !conversationId) return;

    const customerMessage: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'customer',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, customerMessage]);
    const messageToSend = newMessage;
    setNewMessage('');
    setIsLoading(true);

    try {
      // Save message to database using Supabase
      const { error: messageError } = await supabase
        .from('chat_messages')
        .insert({
          conversation_id: conversationId,
          sender_type: 'customer',
          sender_name: customerInfo.name,
          message: messageToSend,
          is_read: false
        });

      if (messageError) throw messageError;

      // Update conversation timestamp
      const { error: updateError } = await supabase
        .from('chat_conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', conversationId);

      if (updateError) throw updateError;

    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
      
      // Remove the optimistically added message on error
      setMessages(prev => prev.filter(msg => msg.id !== customerMessage.id));
    }
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (showCustomerForm) {
        startConversation();
      } else {
        sendMessage();
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-orange-600 text-white w-16 h-16 rounded-full shadow-lg hover:bg-orange-700 transition-all duration-300 flex items-center justify-center cursor-pointer"
        >
          <i className="ri-message-3-line text-2xl"></i>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-lg shadow-2xl w-96 h-96 flex flex-col border border-gray-200">
          {/* Header */}
          <div className="bg-orange-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center">
                <i className="ri-restaurant-line text-lg"></i>
              </div>
              <div>
                <h3 className="font-semibold">Chef Titi</h3>
                <p className="text-orange-100 text-sm">Online now</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-orange-100 hover:text-white transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>

          {/* Customer Info Form */}
          {showCustomerForm && (
            <div className="p-4 flex-1 flex flex-col justify-center">
              <h4 className="font-semibold mb-4 text-center">Start chatting with Chef Titi</h4>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name *"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  onKeyPress={handleKeyPress}
                />
                <input
                  type="email"
                  placeholder="Your email *"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  onKeyPress={handleKeyPress}
                />
                <input
                  type="tel"
                  placeholder="Your phone (optional)"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  onKeyPress={handleKeyPress}
                />
                <button
                  onClick={startConversation}
                  disabled={isLoading || !customerInfo.name || !customerInfo.email}
                  className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                >
                  {isLoading ? 'Starting...' : 'Start Chat'}
                </button>
              </div>
              
              {/* Simple notification for Chef Titi */}
              <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-800">
                  <i className="ri-information-line mr-1"></i>
                  Chef Titi will see your message instantly and respond from her admin dashboard.
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          {!showCustomerForm && (
            <>
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                        message.sender === 'customer'
                          ? 'bg-orange-600 text-white'
                          : 'bg-gray-200 text-gray-800'
                      }`}
                    >
                      <p>{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'customer' ? 'text-orange-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-200 text-gray-800 max-w-xs px-3 py-2 rounded-lg text-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || isLoading}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                  >
                    <i className="ri-send-plane-line"></i>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
