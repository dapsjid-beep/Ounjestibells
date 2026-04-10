import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import MenuItemModal from './components/MenuItemModal';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

interface Conversation {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  status: string;
  created_at: string;
  updated_at: string;
  unread_count?: number;
  last_message?: string;
}

interface Message {
  id: string;
  conversation_id: string;
  message: string;
  sender_type: 'customer' | 'chef';
  sender_name: string;
  created_at: string;
  is_read: boolean;
}

interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  category: string;
  rating: number;
  cook_time: string;
  dietary: string[];
  default_spice_level: string;
  has_spice_options: boolean;
  popular: boolean;
}

export default function AdminPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<'chat' | 'menu'>('chat');

  // Chat states
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [replyMessage, setReplyMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // Menu states
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Load conversations with unread counts and last messages
  const loadConversations = async () => {
    try {
      console.log('Loading conversations...');
      
      const { data: conversationsData, error } = await supabase
        .from('chat_conversations')
        .select('*')
        .order('updated_at', { ascending: false });

      console.log('Conversations data:', conversationsData);
      console.log('Conversations error:', error);

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      if (!conversationsData || conversationsData.length === 0) {
        console.log('No conversations found');
        setConversations([]);
        setLoading(false);
        return;
      }

      // Get unread counts and last messages for each conversation
      const conversationsWithDetails = await Promise.all(
        conversationsData.map(async (conv) => {
          console.log('Processing conversation:', conv.id);
          
          // Get unread count
          const { count: unreadCount, error: countError } = await supabase
            .from('chat_messages')
            .select('*', { count: 'exact', head: true })
            .eq('conversation_id', conv.id)
            .eq('is_read', false)
            .eq('sender_type', 'customer');

          if (countError) {
            console.error('Error getting unread count:', countError);
          }

          // Get last message
          const { data: lastMessageData, error: messageError } = await supabase
            .from('chat_messages')
            .select('message, created_at')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: false })
            .limit(1);

          if (messageError) {
            console.error('Error getting last message:', messageError);
          }

          console.log('Unread count:', unreadCount, 'Last message:', lastMessageData);

          return {
            ...conv,
            unread_count: unreadCount || 0,
            last_message: lastMessageData?.[0]?.message || 'No messages yet'
          };
        })
      );

      console.log('Final conversations with details:', conversationsWithDetails);
      setConversations(conversationsWithDetails);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load messages for selected conversation
  const loadMessages = async (conversationId: string) => {
    try {
      console.log('Loading messages for conversation:', conversationId);
      
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      console.log('Messages data:', data);
      console.log('Messages error:', error);

      if (error) throw error;
      setMessages(data || []);

      // Mark messages as read
      const { error: updateError } = await supabase
        .from('chat_messages')
        .update({ is_read: true })
        .eq('conversation_id', conversationId)
        .eq('sender_type', 'customer')
        .eq('is_read', false);

      if (updateError) {
        console.error('Error marking messages as read:', updateError);
      }

      // Refresh conversations to update unread count
      loadConversations();
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  // Send reply
  const sendReply = async () => {
    if (!replyMessage.trim() || !selectedConversation || sending) return;

    setSending(true);
    try {
      console.log('Sending reply:', replyMessage);
      
      // Insert chef reply into database
      const { error } = await supabase
        .from('chat_messages')
        .insert({
          conversation_id: selectedConversation,
          message: replyMessage,
          sender_type: 'chef',
          sender_name: 'Chef Titi',
          is_read: true
        });

      if (error) throw error;

      // Update conversation timestamp
      await supabase
        .from('chat_conversations')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', selectedConversation);

      setReplyMessage('');
      // Reload messages to show the new reply
      loadMessages(selectedConversation);
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  // Load menu items from Supabase
  const loadMenuItems = async () => {
    setMenuLoading(true);
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('category', { ascending: true })
        .order('name', { ascending: true });

      if (error) throw error;
      setMenuItems(data || []);
    } catch (error) {
      console.error('Error loading menu items:', error);
      alert('Failed to load menu items. Please try again.');
    } finally {
      setMenuLoading(false);
    }
  };

  // Handle add new item
  const handleAddItem = () => {
    setEditingItem(null);
    setShowMenuModal(true);
  };

  // Handle edit item
  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setShowMenuModal(true);
  };

  // Handle modal close
  const handleModalClose = () => {
    setShowMenuModal(false);
    setEditingItem(null);
  };

  // Handle modal success
  const handleModalSuccess = () => {
    loadMenuItems();
  };

  // Auto-refresh conversations every 5 seconds
  useEffect(() => {
    if (activeTab === 'chat') {
      loadConversations();
      const interval = setInterval(loadConversations, 5000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  // Auto-refresh messages for selected conversation every 3 seconds
  useEffect(() => {
    if (selectedConversation && activeTab === 'chat') {
      loadMessages(selectedConversation);
      const interval = setInterval(() => loadMessages(selectedConversation), 3000);
      return () => clearInterval(interval);
    }
  }, [selectedConversation, activeTab]);

  // Load menu items when switching to menu tab
  useEffect(() => {
    if (activeTab === 'menu') {
      loadMenuItems();
    }
  }, [activeTab]);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  // Filter menu items
  const filteredMenuItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(menuItems.map(item => item.category)))];

  // Group items by category
  const groupedItems = filteredMenuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-loader-4-line text-4xl text-orange-600 animate-spin mb-4"></i>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-orange-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className="ri-dashboard-line text-2xl"></i>
            <h1 className="text-xl font-bold">Chef Titi's Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4 text-orange-100">
            {activeTab === 'chat' && (
              <>
                <div className="flex items-center gap-2">
                  <i className="ri-time-line"></i>
                  <span className="text-sm">Auto-refresh every 5s</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-chat-3-line"></i>
                  <span className="text-sm">{conversations.length} conversations</span>
                </div>
              </>
            )}
            {activeTab === 'menu' && (
              <div className="flex items-center gap-2">
                <i className="ri-restaurant-line"></i>
                <span className="text-sm">{menuItems.length} menu items</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-4 font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'chat'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-message-3-line text-lg"></i>
              💬 Chat Sessions
              {conversations.length > 0 && (
                <span className="ml-2 px-2 py-1 text-xs bg-orange-100 text-orange-600 rounded-full">
                  {conversations.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-6 py-4 font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'menu'
                  ? 'text-orange-600 border-b-2 border-orange-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <i className="ri-restaurant-line text-lg"></i>
              🍽️ Menu Management
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {/* Chat Tab Content */}
        {activeTab === 'chat' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
            <div className="flex h-full">
              {/* Conversations Sidebar */}
              <div className="w-1/3 border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                    <i className="ri-chat-3-line"></i>
                    Customer Conversations ({conversations.length})
                  </h2>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                  {conversations.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <i className="ri-chat-off-line text-4xl mb-4"></i>
                      <p className="font-medium">No conversations yet</p>
                      <p className="text-sm mt-2">Customer messages will appear here when they start chatting</p>
                      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-left">
                        <p className="text-sm text-blue-800">
                          <i className="ri-information-line mr-1"></i>
                          <strong>To test:</strong> Go to the main website and use the orange chat button in the bottom-right corner to send a message.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1 p-2">
                      {conversations.map((conversation) => (
                        <div
                          key={conversation.id}
                          onClick={() => setSelectedConversation(conversation.id)}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${
                            selectedConversation === conversation.id
                              ? 'bg-orange-100 border-l-4 border-orange-600'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {conversation.customer_name?.charAt(0)?.toUpperCase() || 'U'}
                              </div>
                              <span className="font-medium text-gray-900">
                                {conversation.customer_name || 'Unknown User'}
                              </span>
                            </div>
                            {(conversation.unread_count || 0) > 0 && (
                              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                {conversation.unread_count}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{conversation.customer_email}</p>
                          <p className="text-sm text-gray-500 truncate mb-1">
                            {conversation.last_message}
                          </p>
                          <p className="text-xs text-gray-400">
                            {formatTime(conversation.updated_at || conversation.created_at)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 flex flex-col">
                {selectedConversation ? (
                  <>
                    {/* Messages Header */}
                    <div className="p-4 border-b border-gray-200 bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                          {conversations.find(c => c.id === selectedConversation)?.customer_name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {conversations.find(c => c.id === selectedConversation)?.customer_name || 'Unknown User'}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {conversations.find(c => c.id === selectedConversation)?.customer_email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {messages.length === 0 ? (
                        <div className="text-center text-gray-500 mt-8">
                          <i className="ri-message-line text-4xl mb-2"></i>
                          <p>No messages in this conversation yet</p>
                        </div>
                      ) : (
                        messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${message.sender_type === 'chef' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                message.sender_type === 'chef'
                                  ? 'bg-orange-600 text-white'
                                  : 'bg-gray-200 text-gray-900'
                              }`}
                            >
                              <p className="text-sm">{message.message}</p>
                              <p className={`text-xs mt-1 ${
                                message.sender_type === 'chef' ? 'text-orange-100' : 'text-gray-500'
                              }`}>
                                {message.sender_name || 'Unknown'} • {formatTime(message.created_at)}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Reply Input */}
                    <div className="p-4 border-t border-gray-200 bg-gray-50">
                      <div className="flex gap-3">
                        <input
                          type="text"
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendReply()}
                          placeholder="Type your reply to the customer..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                          disabled={sending}
                        />
                        <button
                          onClick={sendReply}
                          disabled={!replyMessage.trim() || sending}
                          className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2"
                        >
                          {sending ? (
                            <>
                              <i className="ri-loader-4-line animate-spin"></i>
                              Sending...
                            </>
                          ) : (
                            <>
                              <i className="ri-send-plane-line"></i>
                              Send Reply
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <i className="ri-chat-smile-3-line text-6xl mb-4"></i>
                      <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
                      <p>Choose a customer conversation from the left to start chatting</p>
                      {conversations.length === 0 && (
                        <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg max-w-md">
                          <p className="text-sm text-orange-800">
                            <i className="ri-lightbulb-line mr-1"></i>
                            <strong>Tip:</strong> Test the chat system by visiting the main website and clicking the orange chat button!
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Menu Management Tab Content */}
        {activeTab === 'menu' && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Menu Management Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-red-50">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <i className="ri-restaurant-line text-orange-600"></i>
                    Menu Management
                  </h2>
                  <p className="text-gray-600 mt-1">Manage your restaurant menu items, prices, and images</p>
                </div>
                <button 
                  onClick={handleAddItem}
                  className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 font-semibold shadow-md"
                >
                  <i className="ri-add-line text-lg"></i>
                  Add New Item
                </button>
              </div>

              {/* Search and Filter Bar */}
              <div className="flex gap-4 mt-4">
                <div className="flex-1 relative">
                  <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder="Search menu items by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm cursor-pointer"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Menu Items List */}
            <div className="p-6">
              {menuLoading ? (
                <div className="text-center py-12">
                  <i className="ri-loader-4-line text-4xl text-orange-600 animate-spin mb-4"></i>
                  <p className="text-gray-600">Loading menu items...</p>
                </div>
              ) : filteredMenuItems.length === 0 ? (
                <div className="text-center py-12">
                  <i className="ri-restaurant-line text-6xl text-gray-300 mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No menu items found</h3>
                  <p className="text-gray-600 mb-6">
                    {searchTerm || selectedCategory !== 'All' 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Start by adding your first menu item'}
                  </p>
                  <button 
                    onClick={handleAddItem}
                    className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 font-semibold mx-auto"
                  >
                    <i className="ri-add-line"></i>
                    Add Your First Item
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {Object.entries(groupedItems).map(([category, items]) => (
                    <div key={category}>
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                        <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold">
                          {items.length} items
                        </span>
                      </div>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:shadow-md transition-all"
                          >
                            {/* Item Image */}
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-lg"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://placehold.co/80x80?text=No+Image';
                              }}
                            />

                            {/* Item Details */}
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                                    {item.name}
                                    {item.popular && (
                                      <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                                        Popular
                                      </span>
                                    )}
                                  </h4>
                                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                                  <div className="flex items-center gap-4 mt-2">
                                    <span className="text-orange-600 font-semibold">{item.price}</span>
                                    <span className="text-sm text-gray-500">⏱️ {item.cook_time}</span>
                                    <span className="text-sm text-gray-500">⭐ {item.rating}</span>
                                    <span className="text-sm text-gray-500">🌶️ {item.default_spice_level}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleEditItem(item)}
                                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2"
                              >
                                <i className="ri-edit-line"></i>
                                Edit
                              </button>
                              <button 
                                onClick={() => {
                                  setEditingItem(item);
                                  setShowMenuModal(true);
                                }}
                                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2"
                              >
                                <i className="ri-delete-bin-line"></i>
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Menu Item Modal */}
      <MenuItemModal
        item={editingItem}
        isOpen={showMenuModal}
        onClose={handleModalClose}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}