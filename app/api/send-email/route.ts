// This is a Next.js API route handler - runs on the server side
// It receives POST requests from the contact form and sends emails

// Import Next.js request/response types
import { NextRequest, NextResponse } from 'next/server'

// Define the shape of the request body - what data we expect from the form
interface ContactFormData {
  // Customer's full name
  name: string
  // Customer's email address - used to reply to them
  email: string
  // Customer's phone number - optional
  phone?: string
  // Customer's message/inquiry
  message: string
}

// POST handler - receives form submissions
export async function POST(request: NextRequest) {
  try {
    // Parse the JSON body from the request - get form data
    const body: ContactFormData = await request.json()

    // Validate that required fields are present
    // If any required field is missing, return error response
    if (!body.name || !body.email || !body.message) {
      // Return 400 Bad Request - missing required fields
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format using regex pattern
    // This checks that the email looks valid (has @ symbol and domain)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      // Return 400 Bad Request - email format is invalid
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Log the incoming form data to console for debugging
    console.log('[v0] Contact form submission received:', {
      name: body.name,
      email: body.email,
      phone: body.phone || 'Not provided',
      message: body.message,
      timestamp: new Date().toISOString(),
    })

    // Create the email content that will be sent to the clinic owner
    // This is an HTML formatted email with all the form information
    const ownerEmailHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <!-- Set character encoding for proper text display -->
          <meta charset="UTF-8">
          <!-- Set viewport for mobile email clients -->
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <!-- Email title shown in inbox -->
          <title>New Contact Form Submission - SmileCare Dental</title>
          <!-- Inline CSS styles for email clients -->
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #f9fafb;
              padding: 20px;
              border-radius: 8px;
            }
            .header {
              background: linear-gradient(135deg, #0369A1 0%, #0D9488 100%);
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              margin: -20px -20px 20px -20px;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
            }
            .content {
              background-color: white;
              padding: 20px;
              border-radius: 8px;
              border: 1px solid #e5e7eb;
            }
            .field {
              margin-bottom: 16px;
              padding-bottom: 16px;
              border-bottom: 1px solid #e5e7eb;
            }
            .field:last-child {
              border-bottom: none;
            }
            .field-label {
              font-weight: bold;
              color: #0369A1;
              font-size: 12px;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            .field-value {
              margin-top: 6px;
              color: #555;
              word-wrap: break-word;
            }
            .footer {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e5e7eb;
              font-size: 12px;
              color: #888;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <!-- Main email container -->
          <div class="container">
            <!-- Email header with clinic branding -->
            <div class="header">
              <h1>📩 New Contact Form Submission</h1>
            </div>

            <!-- Email content with form data -->
            <div class="content">
              <!-- Display customer name field -->
              <div class="field">
                <div class="field-label">👤 Customer Name</div>
                <div class="field-value">${body.name}</div>
              </div>

              <!-- Display customer email field -->
              <div class="field">
                <div class="field-label">📧 Email Address</div>
                <div class="field-value">
                  <!-- Make email clickable for easy reply -->
                  <a href="mailto:${body.email}" style="color: #0369A1; text-decoration: none;">
                    ${body.email}
                  </a>
                </div>
              </div>

              <!-- Display phone number if provided -->
              ${body.phone ? `
              <div class="field">
                <div class="field-label">📞 Phone Number</div>
                <div class="field-value">
                  <!-- Make phone clickable to call directly -->
                  <a href="tel:${body.phone}" style="color: #0369A1; text-decoration: none;">
                    ${body.phone}
                  </a>
                </div>
              </div>
              ` : ''}

              <!-- Display the customer's message -->
              <div class="field">
                <div class="field-label">💬 Message</div>
                <div class="field-value" style="white-space: pre-wrap;">
                  ${body.message}
                </div>
              </div>
            </div>

            <!-- Footer with timestamp info -->
            <div class="footer">
              <p>
                Received on: ${new Date().toLocaleString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  timeZoneName: 'short',
                })}
              </p>
              <p>This is an automated message from your SmileCare Dental website contact form.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // Create a confirmation email to send to the customer
    // This lets them know their message was received
    const customerEmailHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>We Received Your Message - SmileCare Dental</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #f9fafb;
              padding: 20px;
              border-radius: 8px;
            }
            .header {
              background: linear-gradient(135deg, #0369A1 0%, #0D9488 100%);
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              margin: -20px -20px 20px -20px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .content {
              background-color: white;
              padding: 20px;
              border-radius: 8px;
              border: 1px solid #e5e7eb;
            }
            .cta-button {
              display: inline-block;
              background-color: #0369A1;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 6px;
              margin-top: 16px;
              text-align: center;
            }
            .footer {
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e5e7eb;
              font-size: 12px;
              color: #888;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <!-- Header with thank you message -->
            <div class="header">
              <h1>✓ Thank You!</h1>
            </div>

            <!-- Confirmation message content -->
            <div class="content">
              <p>Hi ${body.name},</p>
              
              <p>
                We've received your message and appreciate you reaching out to SmileCare Dental. 
                Our team will review your inquiry and get back to you as soon as possible, 
                typically within 24 business hours.
              </p>

              <p><strong>Here's what happens next:</strong></p>
              <ul>
                <!-- List of next steps for customer -->
                <li>Our team reviews your message</li>
                <li>We'll contact you at the provided phone or email</li>
                <li>We'll discuss your dental needs and schedule an appointment</li>
              </ul>

              <p>If you need immediate assistance, feel free to call us at <strong>(123) 456-7890</strong></p>

              <!-- CTA button to book appointment -->
              <a href="https://smilecare.com" class="cta-button">
                Visit Our Website
              </a>
            </div>

            <!-- Footer -->
            <div class="footer">
              <p>SmileCare Dental | 123 Dental Ave, San Francisco, CA 94102</p>
              <p>© 2024 All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `

    // In a real application, you would integrate with an email service here
    // Options include: SendGrid, Mailgun, AWS SES, Resend, Nodemailer, etc.
    
    // For now, we'll simulate sending emails by logging them
    console.log('[v0] Owner Email (would be sent to: owner@smilecare.com):', ownerEmailHTML)
    console.log('[v0] Customer Email (would be sent to: ' + body.email + '):', customerEmailHTML)

    // TODO: Replace this section with actual email service
    // Example with Resend (popular email service for Next.js):
    /*
    import { Resend } from 'resend';
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    await resend.emails.send({
      from: 'hello@smilecare.com',
      to: process.env.OWNER_EMAIL || 'owner@smilecare.com',
      subject: `New Contact Form Submission from ${body.name}`,
      html: ownerEmailHTML,
    });

    await resend.emails.send({
      from: 'hello@smilecare.com',
      to: body.email,
      subject: 'We Received Your Message - SmileCare Dental',
      html: customerEmailHTML,
    });
    */

    // Return success response to the frontend
    return NextResponse.json(
      {
        // Success flag - used by frontend to show success message
        success: true,
        // Message for user
        message: 'Your message has been sent successfully! We will get back to you soon.',
        // Data echoed back for confirmation
        data: {
          name: body.name,
          email: body.email,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 } // HTTP 200 OK status
    )
  } catch (error) {
    // Log any errors that occur during processing
    console.error('[v0] Error processing contact form:', error)

    // Return error response to frontend
    return NextResponse.json(
      {
        // Error flag
        success: false,
        // Error message for user
        error: 'Failed to send message. Please try again later.',
      },
      { status: 500 } // HTTP 500 Internal Server Error
    )
  }
}
