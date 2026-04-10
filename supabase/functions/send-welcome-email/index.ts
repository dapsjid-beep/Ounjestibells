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
      firstName,
      lastName,
      email,
      phone,
      birthday,
      userId,
      emailMarketing,
      smsNotifications
    } = await req.json()

    // Get email service credentials from Supabase secrets
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    if (!resendApiKey) {
      console.log('Email service not configured - welcome email skipped')
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Account created (email requires Resend API key setup)' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Create welcome email content
    const welcomeEmailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to OunjeTBells Rewards - ${firstName}!</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #ea580c, #dc2626); color: white; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .welcome-card { background: white; padding: 25px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ea580c; }
            .user-id-card { background: #fef2f2; border: 2px solid #fecaca; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; }
            .benefits { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .benefit-item { display: flex; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee; }
            .benefit-icon { width: 40px; height: 40px; background: #ea580c; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-size: 18px; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
            .cta-button { display: inline-block; background: #ea580c; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎉 Welcome to OunjeTBells Rewards!</h1>
                <h2>Hello ${firstName}!</h2>
            </div>
            
            <div class="content">
                <div class="welcome-card">
                    <h3 style="color: #ea580c; margin-top: 0;">Congratulations! Your account has been created successfully!</h3>
                    <p>Dear ${firstName} ${lastName},</p>
                    <p>Welcome to the OunjeTBells Rewards family! We're thrilled to have you join our community of food lovers who enjoy authentic flavors and exceptional dining experiences.</p>
                </div>
                
                <div class="user-id-card">
                    <h4 style="color: #dc2626; margin-top: 0;">🆔 Your Unique Member ID</h4>
                    <div style="font-size: 24px; font-weight: bold; color: #dc2626; letter-spacing: 2px; margin: 10px 0;">
                        ${userId}
                    </div>
                    <p style="margin-bottom: 0; font-size: 14px; color: #666;">
                        Save this ID - you'll need it to access your rewards and special offers!
                    </p>
                </div>
                
                <div class="benefits">
                    <h4 style="color: #ea580c; margin-top: 0;">🎁 Your Membership Benefits</h4>
                    
                    <div class="benefit-item">
                        <div class="benefit-icon">⭐</div>
                        <div>
                            <strong>Earn Points on Every Order</strong><br>
                            <span style="color: #666; font-size: 14px;">Get 1 point for every $1 spent</span>
                        </div>
                    </div>
                    
                    <div class="benefit-item">
                        <div class="benefit-icon">🎂</div>
                        <div>
                            <strong>Birthday Special</strong><br>
                            <span style="color: #666; font-size: 14px;">Free dessert on your birthday month</span>
                        </div>
                    </div>
                    
                    <div class="benefit-item">
                        <div class="benefit-icon">🚚</div>
                        <div>
                            <strong>Free Delivery</strong><br>
                            <span style="color: #666; font-size: 14px;">Free delivery on orders over $50</span>
                        </div>
                    </div>
                    
                    <div class="benefit-item">
                        <div class="benefit-icon">📱</div>
                        <div>
                            <strong>Exclusive Offers</strong><br>
                            <span style="color: #666; font-size: 14px;">Member-only discounts and promotions</span>
                        </div>
                    </div>
                    
                    <div class="benefit-item">
                        <div class="benefit-icon">👨‍🍳</div>
                        <div>
                            <strong>Chef Titi's Specials</strong><br>
                            <span style="color: #666; font-size: 14px;">Early access to new menu items</span>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                    <a href="https://cheftitiskitchen.com/menu" class="cta-button" style="color: white;">
                        🍽️ Start Ordering & Earning Points
                    </a>
                </div>
                
                <div class="welcome-card">
                    <h4 style="color: #ea580c; margin-top: 0;">📋 Your Account Details</h4>
                    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Phone:</strong> ${phone}</p>
                    ${birthday ? `<p><strong>Birthday:</strong> ${new Date(birthday).toLocaleDateString()}</p>` : ''}
                    <p><strong>Member ID:</strong> ${userId}</p>
                    <p><strong>Email Updates:</strong> ${emailMarketing ? 'Yes' : 'No'}</p>
                    <p><strong>SMS Notifications:</strong> ${smsNotifications ? 'Yes' : 'No'}</p>
                </div>
                
                <div class="welcome-card">
                    <h4 style="color: #ea580c; margin-top: 0;">🚀 What's Next?</h4>
                    <ul>
                        <li><strong>Browse our menu</strong> and place your first order</li>
                        <li><strong>Start earning points</strong> with every purchase</li>
                        <li><strong>Follow us on social media</strong> for exclusive updates</li>
                        <li><strong>Refer friends</strong> and earn bonus points</li>
                        <li><strong>Book Chef Titi</strong> for private events</li>
                    </ul>
                </div>
                
                <div style="background: #fef2f2; border: 1px solid #fecaca; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h4 style="color: #dc2626; margin-top: 0;">💡 Pro Tips</h4>
                    <ul style="margin-bottom: 0;">
                        <li>Save your Member ID (${userId}) in your phone</li>
                        <li>Mention your ID when placing phone orders</li>
                        <li>Check your email for exclusive member offers</li>
                        <li>Download our app for easy ordering (coming soon!)</li>
                    </ul>
                </div>
                
                <div class="footer">
                    <p><strong>OunjeTBells Rewards - Chef Titi's Kitchen</strong></p>
                    <p>Authentic Flavors, Made with Love</p>
                    <p>Questions? Reply to this email or call us!</p>
                    <p style="font-size: 12px; color: #999; margin-top: 20px;">
                        You're receiving this email because you signed up for OunjeTBells Rewards.<br>
                        If you didn't sign up, please contact us immediately.
                    </p>
                </div>
            </div>
        </div>
    </body>
    </html>
    `

    // Send welcome email
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'OunjeTBells Rewards <rewards@ounjetibells.com>',
        to: [email],
        subject: `🎉 Welcome to OunjeTBells Rewards, ${firstName}! Your ID: ${userId}`,
        html: welcomeEmailHtml,
      }),
    })

    const emailResult = await emailResponse.json()

    if (emailResponse.ok) {
      console.log('Welcome email sent successfully:', emailResult.id)
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Welcome email sent successfully',
          emailId: emailResult.id,
          userId: userId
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
    console.error('Error in welcome email function:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        message: 'Account was created but welcome email failed'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})