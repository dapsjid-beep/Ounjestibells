import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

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
      sourceId,
      amount, 
      currency = 'USD',
      customerEmail,
      customerName,
      orderItems,
      deliveryAddress,
      specialInstructions 
    } = await req.json()

    // Use the configured Square credentials
    const squareAccessToken = 'EAAAl2vawWZBANeK4YEP_IjDHIhZtm0SoDM6gxOJMOqqgunornAyyFNHKY43t5AV'
    const squareEnvironment = 'sandbox'

    if (!squareAccessToken) {
      throw new Error('Square access token not configured')
    }

    // Square API endpoint
    const squareApiUrl = squareEnvironment === 'production' 
      ? 'https://connect.squareup.com'
      : 'https://connect.squareupsandbox.com'

    // Create payment request
    const paymentRequest = {
      source_id: sourceId,
      amount_money: {
        amount: Math.round(amount * 100), // Convert to cents
        currency: currency
      },
      idempotency_key: crypto.randomUUID(),
      note: `Restaurant Order - ${orderItems}`,
      buyer_email_address: customerEmail,
      autocomplete: true
    }

    // Process payment with Square
    const squareResponse = await fetch(`${squareApiUrl}/v2/payments`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${squareAccessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2023-10-18'
      },
      body: JSON.stringify(paymentRequest)
    })

    const squareResult = await squareResponse.json()

    if (!squareResponse.ok) {
      throw new Error(squareResult.errors?.[0]?.detail || 'Payment failed')
    }

    // Payment successful
    const response = {
      success: true,
      paymentId: squareResult.payment.id,
      status: squareResult.payment.status,
      receiptUrl: squareResult.payment.receipt_url,
      amount: amount,
      currency: currency,
      customerEmail,
      orderItems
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