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
    const { clientId, clientSecret, environment } = await req.json()

    if (!clientId || !clientSecret) {
      throw new Error('PayPal Client ID and Client Secret are required')
    }

    // Validate environment
    const validEnvironments = ['sandbox', 'live']
    const env = environment || 'sandbox'
    
    if (!validEnvironments.includes(env)) {
      throw new Error('Environment must be either "sandbox" or "live"')
    }

    const baseUrl = env === 'sandbox' 
      ? 'https://api-m.sandbox.paypal.com' 
      : 'https://api-m.paypal.com'

    // Test the credentials by getting an access token
    const authResponse = await fetch(`${baseUrl}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Accept-Language': 'en_US',
        'Authorization': `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    })

    if (!authResponse.ok) {
      const errorData = await authResponse.text()
      console.error('PayPal auth failed:', errorData)
      throw new Error('Invalid PayPal credentials. Please check your Client ID and Client Secret.')
    }

    const authData = await authResponse.json()
    
    return new Response(
      JSON.stringify({
        success: true,
        message: 'PayPal credentials validated successfully',
        environment: env,
        baseUrl: baseUrl,
        accessToken: authData.access_token,
        instructions: {
          step1: 'Credentials validated successfully',
          step2: 'You can now use PayPal payments',
          step3: 'Environment variables needed:',
          variables: {
            PAYPAL_CLIENT_ID: clientId,
            PAYPAL_CLIENT_SECRET: clientSecret,
            PAYPAL_BASE_URL: baseUrl
          }
        }
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )

  } catch (error) {
    console.error('PayPal setup error:', error)
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'Failed to setup PayPal credentials'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})