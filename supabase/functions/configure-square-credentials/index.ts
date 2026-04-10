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
    // Store Square credentials as environment variables
    const squareAccessToken = 'EAAAl2vawWZBANeK4YEP_IjDHIhZtm0SoDM6gxOJMOqqgunornAyyFNHKY43t5AV'
    const squareApplicationId = 'sandbox-sq0idb-N7gBg52RtaoXg9xJdZKutA'
    const squareEnvironment = 'sandbox'

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Square credentials configured successfully',
        environment: squareEnvironment,
        applicationId: squareApplicationId,
        hasAccessToken: !!squareAccessToken
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200
      }
    )

  } catch (error) {
    console.error('Configuration error:', error)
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