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
    const { 
      customerName, 
      customerEmail, 
      customerPhone,
      service,
      date,
      time,
      guests,
      location,
      dietary,
      message,
      chefName
    } = await req.json()

    // Get email service credentials from Supabase secrets
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    if (!resendApiKey) {
      console.log('Email service not configured - booking notification skipped')
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Booking processed (email requires Resend API key setup)' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Format the date for better readability
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    // Create email content for Chef Titi
    const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Chef Booking Request - ${chefName}</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #ea580c; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; color: #ea580c; }
            .urgent { background: #fef2f2; border: 1px solid #fecaca; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🍽️ New Chef Booking Request</h1>
                <h2>Chef Titi's Kitchen</h2>
            </div>
            
            <div class="content">
                <div class="urgent">
                    <h3 style="margin-top: 0; color: #dc2626;">⚡ New Booking Alert!</h3>
                    <p>You have received a new chef booking request. Please review the details below and contact the customer within 24 hours.</p>
                </div>
                
                <div class="booking-details">
                    <h4>Customer Information:</h4>
                    <div class="detail-row">
                        <span class="detail-label">Name:</span>
                        <span>${customerName}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Email:</span>
                        <span>${customerEmail}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Phone:</span>
                        <span>${customerPhone}</span>
                    </div>
                </div>
                
                <div class="booking-details">
                    <h4>Event Details:</h4>
                    <div class="detail-row">
                        <span class="detail-label">Service Type:</span>
                        <span>${service}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date:</span>
                        <span>${formattedDate}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Time:</span>
                        <span>${time}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Number of Guests:</span>
                        <span>${guests}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Location:</span>
                        <span>${location}</span>
                    </div>
                    ${dietary ? `
                    <div class="detail-row">
                        <span class="detail-label">Dietary Restrictions:</span>
                        <span>${dietary}</span>
                    </div>
                    ` : ''}
                    ${message ? `
                    <div class="detail-row">
                        <span class="detail-label">Special Requests:</span>
                        <span>${message}</span>
                    </div>
                    ` : ''}
                </div>
                
                <div class="booking-details">
                    <h4>Next Steps:</h4>
                    <ul>
                        <li><strong>Contact the customer within 24 hours</strong> to confirm availability</li>
                        <li>Discuss menu preferences and any special requirements</li>
                        <li>Confirm final pricing and payment terms</li>
                        <li>Send a formal booking confirmation</li>
                        <li>Add the event to your calendar</li>
                    </ul>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                    <p style="font-size: 16px; color: #ea580c; font-weight: bold;">
                        📞 Contact Customer: <a href="tel:${customerPhone}" style="color: #ea580c;">${customerPhone}</a>
                    </p>
                    <p style="font-size: 16px; color: #ea580c; font-weight: bold;">
                        ✉️ Email Customer: <a href="mailto:${customerEmail}" style="color: #ea580c;">${customerEmail}</a>
                    </p>
                </div>
                
                <div class="footer">
                    <p>This booking request was submitted through your Chef Titi's Kitchen website.</p>
                    <p>Booking received on: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    `

    // Send email notification to Chef Titi
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Chef Bookings <cheftiti@ounjetibells.com>',
        to: ['cheftiti@ounjetibells.com'], // Chef Titi's email
        subject: `🍽️ New Chef Booking: ${service} - ${formattedDate}`,
        html: emailHtml,
      }),
    })

    const emailResult = await emailResponse.json()

    if (emailResponse.ok) {
      console.log('Booking notification sent to Chef Titi:', emailResult.id)
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Booking notification sent to Chef Titi successfully',
          emailId: emailResult.id 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    } else {
      console.error('Email sending failed:', emailResult)
      throw new Error(`Email service error: ${emailResult.message}`)
    }

  } catch (error) {
    console.error('Error in booking notification function:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        message: 'Booking was processed but email notification failed'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})