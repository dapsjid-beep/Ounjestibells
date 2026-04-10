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
    const { 
      amount, 
      currency = 'USD', 
      customerEmail, 
      customerName, 
      orderItems, 
      deliveryAddress, 
      specialInstructions 
    } = await req.json()

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Get PayPal credentials from database
    const { data: credentials, error: credError } = await supabase
      .from('paypal_credentials')
      .select('*')
      .limit(1)
      .single()

    if (credError || !credentials) {
      console.error('PayPal credentials error:', credError)
      return new Response(
        JSON.stringify({
          success: false,
          error: 'PayPal not configured. Please set up PayPal integration first.'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        }
      )
    }

    const PAYPAL_CLIENT_ID = credentials.client_id
    const PAYPAL_CLIENT_SECRET = credentials.client_secret
    const PAYPAL_MODE = credentials.environment || 'sandbox'
    const PAYPAL_BASE_URL = PAYPAL_MODE === 'production' 
      ? 'https://api-m.paypal.com' 
      : 'https://api-m.sandbox.paypal.com'

    // Get PayPal access token
    const authResponse = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Accept-Language': 'en_US',
        'Authorization': `Basic ${btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    })

    if (!authResponse.ok) {
      const authError = await authResponse.text()
      console.error('PayPal auth error:', authError)
      return new Response(
        JSON.stringify({
          success: false,
          error: 'PayPal authentication failed. Please check your credentials.'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        }
      )
    }

    const authData = await authResponse.json()
    const accessToken = authData.access_token

    // Create PayPal order
    const orderData = {
      intent: 'CAPTURE',
      purchase_units: [{
        amount: {
          currency_code: currency,
          value: amount.toFixed(2)
        },
        description: `Chef Titi Restaurant Order - ${orderItems}`,
        custom_id: `ORDER-${Date.now()}`,
        soft_descriptor: 'CHEF_TITI'
      }],
      application_context: {
        return_url: `${req.headers.get('origin')}/checkout?payment=success&session_id=paypal_${Date.now()}`,
        cancel_url: `${req.headers.get('origin')}/checkout?payment=canceled`,
        brand_name: 'Chef Titi Restaurant',
        landing_page: 'LOGIN',
        user_action: 'PAY_NOW'
      }
    }

    const createOrderResponse = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
        'PayPal-Request-Id': `ORDER-${Date.now()}`
      },
      body: JSON.stringify(orderData)
    })

    if (!createOrderResponse.ok) {
      const errorData = await createOrderResponse.json()
      console.error('PayPal order creation failed:', errorData)
      return new Response(
        JSON.stringify({
          success: false,
          error: `PayPal order creation failed: ${errorData.message || 'Unknown error'}`
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        }
      )
    }

    const paypalOrder = await createOrderResponse.json()
    
    // Find the approval URL
    const approvalUrl = paypalOrder.links?.find(link => link.rel === 'approve')?.href

    if (!approvalUrl) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'No approval URL found in PayPal response'
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400,
        }
      )
    }

    console.log('PayPal order created successfully:', paypalOrder.id)

    return new Response(
      JSON.stringify({
        success: true,
        paypalOrderId: paypalOrder.id,
        approvalUrl: approvalUrl
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )

  } catch (error) {
    console.error('PayPal payment creation error:', error)
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'Failed to create PayPal payment'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})