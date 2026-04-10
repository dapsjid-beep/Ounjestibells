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
      specialInstructions,
      cardData
    } = await req.json()

    console.log('Received payment request:', { amount, currency, customerEmail, customerName })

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

    // Validate card data
    if (!cardData || !cardData.number || !cardData.exp_month || !cardData.exp_year || !cardData.cvc) {
      throw new Error('Invalid card data')
    }

    // Convert amount to cents (Stripe requires cents)
    const amountInCents = Math.round(parseFloat(amount) * 100)
    console.log('Amount in cents:', amountInCents)

    // Create payment method with card data
    const paymentMethodData = new URLSearchParams({
      'type': 'card',
      'card[number]': cardData.number,
      'card[exp_month]': cardData.exp_month.toString(),
      'card[exp_year]': cardData.exp_year.toString(),
      'card[cvc]': cardData.cvc,
      'billing_details[name]': cardData.name || customerName || '',
      'billing_details[email]': customerEmail || ''
    })

    console.log('Creating payment method...')

    const paymentMethodResponse = await fetch('https://api.stripe.com/v1/payment_methods', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: paymentMethodData.toString()
    })

    const paymentMethodResult = await paymentMethodResponse.text()
    console.log('Payment method response:', paymentMethodResult)

    if (!paymentMethodResponse.ok) {
      console.error('Payment method creation failed:', paymentMethodResult)
      throw new Error(`Payment method creation failed: ${paymentMethodResult}`)
    }

    const paymentMethod = JSON.parse(paymentMethodResult)
    console.log('Payment method created:', paymentMethod.id)

    // Create payment intent
    const paymentIntentData = new URLSearchParams({
      'amount': amountInCents.toString(),
      'currency': currency.toLowerCase(),
      'payment_method': paymentMethod.id,
      'confirmation_method': 'manual',
      'confirm': 'true',
      'description': `Chef Titi Restaurant Order: ${orderItems || 'Custom order'}`,
      'receipt_email': customerEmail || '',
      'metadata[customerName]': customerName || '',
      'metadata[deliveryAddress]': deliveryAddress || '',
      'metadata[specialInstructions]': specialInstructions || '',
      'metadata[orderItems]': orderItems || '',
      'metadata[orderTotal]': amount.toString()
    })

    console.log('Creating payment intent...')

    const paymentIntentResponse = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: paymentIntentData.toString()
    })

    const paymentIntentResult = await paymentIntentResponse.text()
    console.log('Payment intent response:', paymentIntentResult)

    if (!paymentIntentResponse.ok) {
      console.error('Payment intent creation failed:', paymentIntentResult)
      throw new Error(`Payment failed: ${paymentIntentResult}`)
    }

    const paymentIntent = JSON.parse(paymentIntentResult)
    console.log('Payment intent status:', paymentIntent.status)

    // Check payment status
    if (paymentIntent.status === 'succeeded') {
      console.log('Payment succeeded!')
      return new Response(
        JSON.stringify({
          success: true,
          paymentIntentId: paymentIntent.id,
          message: 'Payment processed successfully'
        }),
        { 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json' 
          } 
        }
      )
    } else if (paymentIntent.status === 'requires_action') {
      // 3D Secure or other authentication required
      return new Response(
        JSON.stringify({
          success: false,
          requiresAction: true,
          clientSecret: paymentIntent.client_secret,
          error: 'Additional authentication required'
        }),
        { 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json' 
          } 
        }
      )
    } else {
      throw new Error(`Payment failed with status: ${paymentIntent.status}`)
    }

  } catch (error) {
    console.error('Stripe payment error:', error)
    
    // Parse Stripe error messages for better user experience
    let errorMessage = error.message
    if (errorMessage.includes('card_declined')) {
      errorMessage = 'Your card was declined. Please try a different card.'
    } else if (errorMessage.includes('insufficient_funds')) {
      errorMessage = 'Insufficient funds. Please try a different card.'
    } else if (errorMessage.includes('expired_card')) {
      errorMessage = 'Your card has expired. Please try a different card.'
    } else if (errorMessage.includes('incorrect_cvc')) {
      errorMessage = 'Incorrect CVV code. Please check and try again.'
    } else if (errorMessage.includes('invalid_number')) {
      errorMessage = 'Invalid card number. Please check and try again.'
    } else if (errorMessage.includes('invalid_expiry')) {
      errorMessage = 'Invalid expiry date. Please check and try again.'
    }
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: errorMessage,
        details: 'Payment processing failed'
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