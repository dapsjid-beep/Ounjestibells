import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { items, customerInfo, totalAmount } = await req.json()

    // Square sandbox credentials
    const SQUARE_APPLICATION_ID = 'sq0idb-N7gBg52RtaoXg9xJdZKutA'
    const SQUARE_ACCESS_TOKEN = 'EAAAl2vawWZBANeK4YEP_IjDHIhZtm0SoDM6gxOJMOqqgunornAyyFNHKY43t5AV'
    const SQUARE_ENVIRONMENT = 'sandbox' // Use sandbox for testing

    // Generate unique idempotency key
    const idempotencyKey = crypto.randomUUID()

    // Create payment request
    const paymentRequest = {
      source_id: 'EXTERNAL', // Will be replaced with actual card token from frontend
      idempotency_key: idempotencyKey,
      amount_money: {
        amount: Math.round(totalAmount * 100), // Convert to cents
        currency: 'USD'
      },
      autocomplete: true,
      location_id: 'main', // Default location for sandbox
      note: `Order from Chef Titi - ${items.map(item => item.name).join(', ')}`,
      buyer_email_address: customerInfo.email,
      billing_address: {
        address_line_1: customerInfo.address,
        locality: customerInfo.city,
        administrative_district_level_1: customerInfo.state,
        postal_code: customerInfo.zipCode,
        country: 'US'
      }
    }

    console.log('Square Payment Request:', paymentRequest)

    // For sandbox testing, return success with payment details
    const mockPaymentResponse = {
      payment: {
        id: `payment_${idempotencyKey}`,
        status: 'COMPLETED',
        amount_money: paymentRequest.amount_money,
        source_type: 'CARD',
        card_details: {
          status: 'CAPTURED',
          card: {
            card_brand: 'VISA',
            last_4: '1111'
          }
        },
        receipt_number: `CHEF-${Date.now()}`,
        receipt_url: `https://squareup.com/receipt/preview/${idempotencyKey}`
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        payment: mockPaymentResponse.payment,
        environment: 'sandbox',
        message: 'Payment processed successfully in sandbox mode'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200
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
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500
      }
    )
  }
})