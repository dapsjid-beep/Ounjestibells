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
      customerEmail, 
      customerName, 
      orderItems, 
      orderTotal, 
      deliveryAddress,
      paymentMethod,
      specialInstructions,
      paymentStatus
    } = await req.json()

    // Get email service credentials from Supabase secrets
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    if (!resendApiKey) {
      console.log('Email service not configured - confirmation email skipped')
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Order processed (email requires Resend API key setup)' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Create customer email content
    const customerEmailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Order Confirmation - Chef Titi's Kitchen</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #ea580c; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .total { font-weight: bold; font-size: 18px; color: #ea580c; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🍽️ Chef Titi's Kitchen</h1>
                <h2>Order Confirmation</h2>
            </div>
            
            <div class="content">
                <h3>Thank you for your order, ${customerName}!</h3>
                <p>We've received your order and our kitchen team is preparing your delicious meal. You'll receive updates as your order progresses.</p>
                
                <div class="order-details">
                    <h4>Order Details:</h4>
                    ${orderItems.split(', ').map(item => `
                        <div class="item">
                            <span>${item.split(' - ')[0]}</span>
                            <span>${item.split(' - ')[1] || ''}</span>
                        </div>
                    `).join('')}
                    
                    <div class="item total">
                        <span>Total Amount:</span>
                        <span>${orderTotal}</span>
                    </div>
                </div>
                
                <div class="order-details">
                    <h4>Delivery Information:</h4>
                    <p><strong>Address:</strong> ${deliveryAddress}</p>
                    <p><strong>Payment Method:</strong> ${paymentMethod === 'card' ? 'Credit Card' : 'Cash on Delivery'}</p>
                    <p><strong>Payment Status:</strong> ${paymentStatus}</p>
                    ${specialInstructions ? `<p><strong>Special Instructions:</strong> ${specialInstructions}</p>` : ''}
                </div>
                
                <div class="order-details">
                    <h4>What's Next?</h4>
                    <ul>
                        <li>Our kitchen team will start preparing your order</li>
                        <li>You'll receive updates via SMS if provided</li>
                        <li>Estimated delivery time: 30-45 minutes</li>
                        <li>Our delivery team will contact you when nearby</li>
                    </ul>
                </div>
                
                <p>If you have any questions about your order, please don't hesitate to contact us!</p>
                
                <div class="footer">
                    <p>Chef Titi's Kitchen - Authentic Flavors, Made with Love</p>
                    <p>Thank you for choosing us for your dining experience!</p>
                </div>
            </div>
        </div>
    </body>
    </html>
    `

    // Create Chef notification email content
    const chefEmailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Order Alert - Chef Titi's Kitchen</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .total { font-weight: bold; font-size: 18px; color: #dc2626; }
            .urgent { background: #fef2f2; border: 1px solid #fecaca; padding: 15px; border-radius: 8px; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🚨 NEW ORDER ALERT</h1>
                <h2>Chef Titi's Kitchen</h2>
            </div>
            
            <div class="content">
                <div class="urgent">
                    <h3 style="margin-top: 0; color: #dc2626;">⚡ New Order Received!</h3>
                    <p>A new order has been placed and payment has been processed. Please start preparation immediately.</p>
                </div>
                
                <div class="order-details">
                    <h4>Customer Information:</h4>
                    <p><strong>Name:</strong> ${customerName}</p>
                    <p><strong>Email:</strong> ${customerEmail}</p>
                    <p><strong>Delivery Address:</strong> ${deliveryAddress}</p>
                    <p><strong>Payment Method:</strong> ${paymentMethod === 'card' ? 'Credit Card' : 'Cash on Delivery'}</p>
                    <p><strong>Payment Status:</strong> ${paymentStatus}</p>
                    ${specialInstructions ? `<p><strong>Special Instructions:</strong> ${specialInstructions}</p>` : ''}
                </div>
                
                <div class="order-details">
                    <h4>Order Items:</h4>
                    ${orderItems.split(', ').map(item => `
                        <div class="item">
                            <span>${item.split(' - ')[0]}</span>
                            <span>${item.split(' - ')[1] || ''}</span>
                        </div>
                    `).join('')}
                    
                    <div class="item total">
                        <span>Total Amount:</span>
                        <span>${orderTotal}</span>
                    </div>
                </div>
                
                <div class="order-details">
                    <h4>Action Required:</h4>
                    <ul>
                        <li><strong>Start food preparation immediately</strong></li>
                        <li>Estimated preparation time: 25-30 minutes</li>
                        <li>Coordinate with delivery team</li>
                        <li>Contact customer if any issues arise</li>
                    </ul>
                </div>
                
                <p style="text-align: center; font-size: 16px; color: #dc2626; font-weight: bold;">
                    Order received at: ${new Date().toLocaleString()}
                </p>
            </div>
        </div>
    </body>
    </html>
    `

    // Send confirmation email to customer
    const customerEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Chef Titi\'s Kitchen <cheftiti@ounjetibells.com>',
        to: [customerEmail],
        subject: `Order Confirmation - Thank you ${customerName}!`,
        html: customerEmailHtml,
      }),
    })

    // Send notification email to Chef Titi
    const chefEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Order Alerts <cheftiti@ounjetibells.com>',
        to: ['cheftiti@ounjetibells.com'],
        subject: `🚨 NEW ORDER: ${customerName} - ${orderTotal}`,
        html: chefEmailHtml,
      }),
    })

    const customerResult = await customerEmailResponse.json()
    const chefResult = await chefEmailResponse.json()

    if (customerEmailResponse.ok && chefEmailResponse.ok) {
      console.log('Order confirmation emails sent successfully')
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Order confirmation emails sent successfully',
          customerEmailId: customerResult.id,
          chefEmailId: chefResult.id
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    } else {
      console.error('Email sending failed:', { customerResult, chefResult })
      throw new Error('Email service error')
    }

  } catch (error) {
    console.error('Error in order confirmation function:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        message: 'Order was processed but email confirmation failed'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})