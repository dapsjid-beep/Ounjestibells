import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!
  const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(supabaseUrl, supabaseKey)

  try {
    const url = new URL(req.url)
    const action = url.searchParams.get('action')
    const conversation = url.searchParams.get('conversation')

    if (req.method === 'GET' && !action) {
      // Serve the admin dashboard HTML
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chef Titi's Message Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/remixicon@4.0.0/fonts/remixicon.css" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .conversation-item:hover { background-color: #f3f4f6; }
        .unread { background-color: #fef3c7; }
        .message-bubble { max-width: 80%; word-wrap: break-word; }
        .admin-message { background-color: #ea580c; color: white; margin-left: auto; }
        .customer-message { background-color: #f3f4f6; color: #1f2937; }
    </style>
</head>
<body class="bg-gray-50">
    <div class="flex h-screen">
        <!-- Sidebar - Conversations List -->
        <div class="w-1/3 bg-white border-r border-gray-200 flex flex-col">
            <div class="p-4 border-b border-gray-200 bg-orange-600 text-white">
                <h1 class="text-xl font-bold">Chef Titi's Messages</h1>
                <p class="text-orange-100 text-sm">Customer Chat Dashboard</p>
            </div>
            
            <div class="flex-1 overflow-y-auto" id="conversations-list">
                <div class="p-4 text-center text-gray-500">
                    <i class="ri-message-3-line text-3xl mb-2"></i>
                    <p>Loading conversations...</p>
                </div>
            </div>
        </div>

        <!-- Main Chat Area -->
        <div class="flex-1 flex flex-col">
            <!-- Chat Header -->
            <div class="p-4 border-b border-gray-200 bg-white" id="chat-header">
                <div class="text-center text-gray-500">
                    <i class="ri-chat-3-line text-3xl mb-2"></i>
                    <p>Select a conversation to start chatting</p>
                </div>
            </div>

            <!-- Messages Area -->
            <div class="flex-1 overflow-y-auto p-4 bg-gray-50" id="messages-area">
                <!-- Messages will be loaded here -->
            </div>

            <!-- Reply Input -->
            <div class="p-4 bg-white border-t border-gray-200" id="reply-section" style="display: none;">
                <div class="flex gap-2">
                    <input 
                        type="text" 
                        id="reply-input" 
                        placeholder="Type your reply to the customer..."
                        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                    <button 
                        onclick="sendReply()" 
                        class="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                    >
                        <i class="ri-send-plane-line"></i> Send
                    </button>
                </div>
            </div>
        </div>
    </div>

    <script>
        let currentConversationId = null;
        let conversations = [];

        // Load conversations on page load
        document.addEventListener('DOMContentLoaded', function() {
            loadConversations();
            // Auto-refresh every 10 seconds
            setInterval(loadConversations, 10000);
        });

        async function loadConversations() {
            try {
                const response = await fetch(window.location.href + '?action=get_conversations');
                const data = await response.json();
                conversations = data.conversations || [];
                renderConversations();
            } catch (error) {
                console.error('Error loading conversations:', error);
            }
        }

        function renderConversations() {
            const container = document.getElementById('conversations-list');
            
            if (conversations.length === 0) {
                container.innerHTML = \`
                    <div class="p-4 text-center text-gray-500">
                        <i class="ri-message-3-line text-3xl mb-2"></i>
                        <p>No conversations yet</p>
                        <p class="text-sm">Customer messages will appear here</p>
                    </div>
                \`;
                return;
            }

            const html = conversations.map(conv => {
                const unreadClass = conv.unread_count > 0 ? 'unread' : '';
                const lastMessage = conv.last_message || 'No messages yet';
                const truncatedMessage = lastMessage.length > 50 ? lastMessage.substring(0, 50) + '...' : lastMessage;
                
                return \`
                    <div class="conversation-item p-4 border-b border-gray-100 cursor-pointer \${unreadClass}" 
                         onclick="selectConversation('\${conv.id}', '\${conv.customer_name}', '\${conv.customer_email}')">
                        <div class="flex justify-between items-start mb-1">
                            <h3 class="font-semibold text-gray-900">\${conv.customer_name}</h3>
                            \${conv.unread_count > 0 ? \`<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full">\${conv.unread_count}</span>\` : ''}
                        </div>
                        <p class="text-sm text-gray-600 mb-1">\${conv.customer_email}</p>
                        <p class="text-sm text-gray-500">\${truncatedMessage}</p>
                        <p class="text-xs text-gray-400 mt-1">\${new Date(conv.created_at).toLocaleDateString()}</p>
                    </div>
                \`;
            }).join('');

            container.innerHTML = html;
        }

        async function selectConversation(conversationId, customerName, customerEmail) {
            currentConversationId = conversationId;
            
            // Update header
            document.getElementById('chat-header').innerHTML = \`
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                        \${customerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 class="font-semibold text-gray-900">\${customerName}</h2>
                        <p class="text-sm text-gray-600">\${customerEmail}</p>
                    </div>
                </div>
            \`;

            // Show reply section
            document.getElementById('reply-section').style.display = 'block';

            // Load messages for this conversation
            await loadMessages(conversationId);
            
            // Mark as read
            await markAsRead(conversationId);
            
            // Refresh conversations to update unread count
            loadConversations();
        }

        async function loadMessages(conversationId) {
            try {
                const response = await fetch(window.location.href + '?action=get_messages&conversation_id=' + conversationId);
                const data = await response.json();
                const messages = data.messages || [];
                renderMessages(messages);
            } catch (error) {
                console.error('Error loading messages:', error);
            }
        }

        function renderMessages(messages) {
            const container = document.getElementById('messages-area');
            
            if (messages.length === 0) {
                container.innerHTML = \`
                    <div class="text-center text-gray-500">
                        <p>No messages in this conversation yet</p>
                    </div>
                \`;
                return;
            }

            const html = messages.map(msg => {
                const isAdmin = msg.sender_type === 'admin' || msg.sender_type === 'chef';
                const bubbleClass = isAdmin ? 'admin-message' : 'customer-message';
                const alignClass = isAdmin ? 'justify-end' : 'justify-start';
                
                return \`
                    <div class="flex \${alignClass} mb-4">
                        <div class="message-bubble \${bubbleClass} px-4 py-2 rounded-lg">
                            <p>\${msg.message}</p>
                            <p class="text-xs mt-1 opacity-75">
                                \${new Date(msg.created_at).toLocaleString()}
                            </p>
                        </div>
                    </div>
                \`;
            }).join('');

            container.innerHTML = html;
            container.scrollTop = container.scrollHeight;
        }

        async function sendReply() {
            const input = document.getElementById('reply-input');
            const message = input.value.trim();
            
            if (!message || !currentConversationId) return;

            try {
                const response = await fetch(window.location.href + '?action=send_reply', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        conversation_id: currentConversationId,
                        message: message
                    })
                });

                if (response.ok) {
                    input.value = '';
                    await loadMessages(currentConversationId);
                }
            } catch (error) {
                console.error('Error sending reply:', error);
                alert('Failed to send message. Please try again.');
            }
        }

        async function markAsRead(conversationId) {
            try {
                await fetch(window.location.href + '?action=mark_as_read', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        conversation_id: conversationId
                    })
                });
            } catch (error) {
                console.error('Error marking as read:', error);
            }
        }

        // Allow Enter key to send message
        document.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && document.getElementById('reply-input') === document.activeElement) {
                sendReply();
            }
        });
    </script>
</body>
</html>`

      return new Response(html, {
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'text/html; charset=utf-8' 
        }
      })
    }

    if (req.method === 'GET' && action) {
      if (action === 'get_conversations') {
        const { data: conversations } = await supabase
          .from('chat_conversations')
          .select('*')
          .order('updated_at', { ascending: false })

        // Get unread counts and last messages properly
        const conversationsWithDetails = await Promise.all(
          conversations?.map(async (conv) => {
            // Get unread count
            const { count: unreadCount } = await supabase
              .from('chat_messages')
              .select('*', { count: 'exact', head: true })
              .eq('conversation_id', conv.id)
              .eq('is_read', false)
              .eq('sender_type', 'customer')

            // Get last message
            const { data: lastMessageData } = await supabase
              .from('chat_messages')
              .select('message')
              .eq('conversation_id', conv.id)
              .order('created_at', { ascending: false })
              .limit(1)

            return {
              ...conv,
              unread_count: unreadCount || 0,
              last_message: lastMessageData?.[0]?.message || 'No messages yet'
            }
          }) || []
        )

        return new Response(JSON.stringify({ conversations: conversationsWithDetails }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      if (action === 'get_messages') {
        const conversationId = url.searchParams.get('conversation_id')
        
        const { data: messages } = await supabase
          .from('chat_messages')
          .select('*')
          .eq('conversation_id', conversationId)
          .order('created_at', { ascending: true })

        return new Response(JSON.stringify({ messages }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }
    }

    if (req.method === 'POST') {
      const body = await req.json()
      const { action } = body

      if (action === 'send_reply') {
        const { conversation_id, message } = body
        
        // Insert admin reply
        await supabase
          .from('chat_messages')
          .insert({
            conversation_id,
            message,
            sender_type: 'chef',
            sender_name: 'Chef Titi',
            is_read: true
          })

        // Update conversation timestamp
        await supabase
          .from('chat_conversations')
          .update({ updated_at: new Date().toISOString() })
          .eq('id', conversation_id)

        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      if (action === 'mark_as_read') {
        const { conversation_id } = body
        
        await supabase
          .from('chat_messages')
          .update({ is_read: true })
          .eq('conversation_id', conversation_id)
          .eq('sender_type', 'customer')

        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }
    }

    return new Response('Method not allowed', { status: 405 })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})