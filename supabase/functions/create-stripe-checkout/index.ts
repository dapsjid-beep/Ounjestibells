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
      amount, 
      currency = 'USD',
      customerEmail,
      customerName,
      orderItems,
      deliveryAddress,
      specialInstructions
    } = await req.json()

    console.log('Received checkout request:', { amount, currency, customerEmail, customerName })

    // Get Stripe secret key from environment
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY')

    if (!stripeSecretKey) {
      console.error('Stripe secret key not found')
      throw new Error('Stripe secret key not configured')
    }

    // Validate amount
    if (!amount || amount <= 0) {
      throw new Error('Invalid amount')
    }

    // Convert amount to cents (Stripe requires cents)
    const amountInCents = Math.round(parseFloat(amount) * 100)
    console.log('Amount in cents:', amountInCents)

    // Get the origin from the request headers
    const origin = req.headers.get('origin') || req.headers.get('referer')
    let baseUrl = 'https://your-domain.com' // fallback

    if (origin) {
      try {
        const url = new URL(origin)
        baseUrl = url.origin
      } catch (e) {
        console.log('Could not parse origin, using fallback')
      }
    }

    console.log('Using base URL:', baseUrl)

    // Create Stripe Checkout Session
    const checkoutData = new URLSearchParams({
      'mode': 'payment',
      'success_url': `${baseUrl}/checkout?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      'cancel_url': `${baseUrl}/checkout?payment=canceled`,
      'customer_email': customerEmail || '',
      'line_items[0][price_data][currency]': currency.toLowerCase(),
      'line_items[0][price_data][product_data][name]': `Chef Titi Restaurant Order`,
      'line_items[0][price_data][product_data][description]': orderItems || 'Custom order',
      'line_items[0][price_data][unit_amount]': amountInCents.toString(),
      'line_items[0][quantity]': '1',
      'payment_method_types[0]': 'card',
      'metadata[customerName]': customerName || '',
      'metadata[deliveryAddress]': deliveryAddress || '',
      'metadata[specialInstructions]': specialInstructions || '',
      'metadata[orderItems]': orderItems || '',
      'metadata[orderTotal]': amount.toString()
    })

    console.log('Creating Stripe Checkout Session with URLs:', {
      success_url: `${baseUrl}/checkout?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout?payment=canceled`
    })

    const checkoutResponse = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: checkoutData.toString()
    })

    const checkoutResult = await checkoutResponse.text()
    console.log('Checkout response:', checkoutResult)

    if (!checkoutResponse.ok) {
      console.error('Checkout session creation failed:', checkoutResult)
      throw new Error(`Checkout session creation failed: ${checkoutResult}`)
    }

    const checkoutSession = JSON.parse(checkoutResult)
    console.log('Checkout session created:', checkoutSession.id)

    return new Response(
      JSON.stringify({
        success: true,
        checkoutUrl: checkoutSession.url,
        sessionId: checkoutSession.id
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    )

  } catch (error) {
    console.error('Stripe checkout error:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        details: 'Checkout session creation failed'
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