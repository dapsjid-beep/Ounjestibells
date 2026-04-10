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
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    )

    const { 
      amount, 
      currency = 'USD', 
      customerEmail,
      customerName,
      orderItems,
      deliveryAddress,
      specialInstructions,
      returnUrl,
      cancelUrl
    } = await req.json()

    if (!amount || !customerEmail) {
      return new Response(
        JSON.stringify({ error: 'Amount and customer email are required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Get PayPal credentials from database
    const { data: credentials, error: credError } = await supabaseClient
      .from('paypal_credentials')
      .select('client_id, client_secret, environment')
      .eq('id', '00000000-0000-0000-0000-000000000001')
      .single()

    if (credError || !credentials) {
      return new Response(
        JSON.stringify({ error: 'PayPal not configured. Please set up PayPal credentials first.' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Get PayPal access token
    const auth = btoa(`${credentials.client_id}:${credentials.client_secret}`)
    const paypalApiUrl = credentials.environment === 'production' 
      ? 'https://api-m.paypal.com' 
      : 'https://api-m.sandbox.paypal.com'

    const tokenResponse = await fetch(`${paypalApiUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials'
    })

    const tokenData = await tokenResponse.json()
    
    if (!tokenResponse.ok) {
      console.error('PayPal token error:', tokenData)
      return new Response(
        JSON.stringify({ error: 'Failed to authenticate with PayPal' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Create PayPal payment
    const paymentData = {
      intent: 'CAPTURE',
      purchase_units: [{
        amount: {
          currency_code: currency,
          value: amount.toFixed(2)
        },
        description: orderItems || 'Restaurant Order',
        custom_id: `ORDER_${Date.now()}`,
        shipping: deliveryAddress ? {
          name: {
            full_name: customerName
          },
          address: {
            address_line_1: deliveryAddress
          }
        } : undefined
      }],
      payment_source: {
        paypal: {
          experience_context: {
            payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
            brand_name: 'Chef Titi Restaurant',
            locale: 'en-US',
            landing_page: 'LOGIN',
            shipping_preference: 'NO_SHIPPING',
            user_action: 'PAY_NOW',
            return_url: returnUrl || `${req.headers.get('origin')}/checkout?payment=success`,
            cancel_url: cancelUrl || `${req.headers.get('origin')}/checkout?payment=canceled`
          }
        }
      }
    }

    const paymentResponse = await fetch(`${paypalApiUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${tokenData.access_token}`,
        'Content-Type': 'application/json',
        'PayPal-Request-Id': `ORDER_${Date.now()}`
      },
      body: JSON.stringify(paymentData)
    })

    const payment = await paymentResponse.json()

    if (!paymentResponse.ok) {
      console.error('PayPal payment error:', payment)
      return new Response(
        JSON.stringify({ error: 'Failed to create PayPal payment' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    // Find the approval URL
    const approvalUrl = payment.links?.find((link: any) => link.rel === 'approve')?.href

    if (!approvalUrl) {
      return new Response(
        JSON.stringify({ error: 'No approval URL found in PayPal response' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        paymentId: payment.id,
        approvalUrl: approvalUrl,
        amount: amount,
        currency: currency
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )

  } catch (error) {
    console.error('Error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    )
  }
})