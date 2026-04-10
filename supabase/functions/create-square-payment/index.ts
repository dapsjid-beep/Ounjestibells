import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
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

    // Get Square credentials from environment
    const squareApplicationId = Deno.env.get('SQUARE_APPLICATION_ID')
    const squareAccessToken = Deno.env.get('SQUARE_ACCESS_TOKEN')
    const squareEnvironment = Deno.env.get('SQUARE_ENVIRONMENT') || 'sandbox'

    if (!squareApplicationId || !squareAccessToken) {
      throw new Error('Square credentials not configured')
    }

    // Square API endpoint
    const squareApiUrl = squareEnvironment === 'production' 
      ? 'https://connect.squareup.com'
      : 'https://connect.squareupsandbox.com'

    // Create payment request
    const paymentRequest = {
      source_id: 'EXTERNAL', // This will be replaced by the frontend payment form
      amount_money: {
        amount: Math.round(amount * 100), // Convert to cents
        currency: currency
      },
      idempotency_key: crypto.randomUUID(),
      note: `Order: ${orderItems}`,
      buyer_email_address: customerEmail,
      billing_address: {
        address_line_1: deliveryAddress
      },
      shipping_address: {
        address_line_1: deliveryAddress
      }
    }

    // For now, return the payment configuration for frontend
    // The actual payment will be processed by Square Web Payments SDK on frontend
    const response = {
      success: true,
      squareApplicationId,
      squareEnvironment,
      paymentRequest: {
        amount: amount,
        currency: currency,
        customerEmail,
        customerName,
        orderItems,
        deliveryAddress,
        specialInstructions
      }
    }

    return new Response(
      JSON.stringify(response),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    )

  } catch (error) {
    console.error('Square payment error:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 400,
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    )
  }
})