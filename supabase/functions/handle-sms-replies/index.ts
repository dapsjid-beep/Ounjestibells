import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Get Twilio credentials
    const twilioSid = Deno.env.get('TWILIO_SID')
    const twilioToken = Deno.env.get('TWILIO_TOKEN')
    const twilioPhone = Deno.env.get('TWILIO_PHONE')

    if (!twilioSid || !twilioToken || !twilioPhone) {
      return new Response('Twilio not configured', { status: 400 })
    }

    // Parse Twilio webhook data
    const formData = await req.formData()
    const from = formData.get('From')?.toString()
    const to = formData.get('To')?.toString()
    const body = formData.get('Body')?.toString()
    const messageSid = formData.get('MessageSid')?.toString()

    console.log('Received SMS:', { from, to, body, messageSid })

    if (!from || !body) {
      return new Response('Invalid SMS data', { status: 400 })
    }

    // Check if this is from Chef Titi's phone
    const chefPhone = Deno.env.get('CHEF_PHONE') || '+18178082448'
    
    if (from === chefPhone) {
      // This is a reply from Chef Titi
      console.log('Processing chef reply:', body)

      // Extract conversation ID from the message if it contains a reference
      // Look for pattern like "Reply to #12345:" or just use the most recent active conversation
      let conversationId = null
      const conversationMatch = body.match(/(?:Reply to #|#)(\d+)/i)
      
      if (conversationMatch) {
        conversationId = conversationMatch[1]
      } else {
        // Get the most recent active conversation
        const { data: recentConversation } = await supabase
          .from('chat_conversations')
          .select('id')
          .eq('status', 'active')
          .order('created_at', { ascending: false })
          .limit(1)
          .single()
        
        if (recentConversation) {
          conversationId = recentConversation.id
        }
      }

      if (conversationId) {
        // Clean the message (remove conversation reference if present)
        const cleanMessage = body.replace(/^Reply to #\d+:\s*/i, '').trim()
        
        // Save chef's reply to the database
        const { error: messageError } = await supabase
          .from('chat_messages')
          .insert({
            conversation_id: conversationId,
            sender_type: 'chef',
            sender_name: 'Chef Titi',
            message: cleanMessage
          })

        if (messageError) {
          console.error('Error saving chef message:', messageError)
        } else {
          console.log('Chef reply saved successfully')
        }

        // Get customer info to send SMS back
        const { data: conversation } = await supabase
          .from('chat_conversations')
          .select('customer_name, customer_phone')
          .eq('id', conversationId)
          .single()

        // If customer has a phone number, send the reply via SMS
        if (conversation?.customer_phone) {
          try {
            const customerSmsBody = `Chef Titi: ${cleanMessage}`

            await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
              method: 'POST',
              headers: {
                'Authorization': `Basic ${btoa(`${twilioSid}:${twilioToken}`)}`,
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams({
                From: twilioPhone,
                To: conversation.customer_phone,
                Body: customerSmsBody
              })
            })

            console.log('Reply sent to customer via SMS')
          } catch (smsError) {
            console.error('Error sending SMS to customer:', smsError)
          }
        }
      }
    } else {
      // This might be a customer replying via SMS
      console.log('Received SMS from customer:', from)
      
      // Find conversation by customer phone
      const { data: conversation } = await supabase
        .from('chat_conversations')
        .select('id, customer_name')
        .eq('customer_phone', from)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (conversation) {
        // Save customer's SMS message
        const { error: messageError } = await supabase
          .from('chat_messages')
          .insert({
            conversation_id: conversation.id,
            sender_type: 'customer',
            sender_name: conversation.customer_name,
            message: body
          })

        if (!messageError) {
          // Forward to chef with conversation reference
          const chefSmsBody = `📱 SMS from ${conversation.customer_name} (#${conversation.id}): "${body}" Reply with: "Reply to #${conversation.id}: your message"`

          await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
            method: 'POST',
            headers: {
              'Authorization': `Basic ${btoa(`${twilioSid}:${twilioToken}`)}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              From: twilioPhone,
              To: chefPhone,
              Body: chefSmsBody
            })
          })

          console.log('Customer SMS forwarded to chef')
        }
      }
    }

    // Respond to Twilio webhook
    return new Response('<?xml version="1.0" encoding="UTF-8"?><Response></Response>', {
      headers: { ...corsHeaders, 'Content-Type': 'text/xml' }
    })

  } catch (error) {
    console.error('Error in SMS handler:', error)
    return new Response('<?xml version="1.0" encoding="UTF-8"?><Response></Response>', {
      headers: { ...corsHeaders, 'Content-Type': 'text/xml' },
      status: 200 // Always return 200 to Twilio
    })
  }
})