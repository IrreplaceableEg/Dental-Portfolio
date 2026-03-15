// Mark as client component - needed for useState and form interactions
'use client'

// Import hooks for state management
import { useState } from 'react'
// Import custom Button component from shadcn/ui
import { Button } from '@/components/ui/button'
// Import custom Input component for text fields
import { Input } from '@/components/ui/input'
// Import custom Textarea component for message field
import { Textarea } from '@/components/ui/textarea'

// Export ContactForm component - displays contact form and handles submissions
export function ContactForm() {
  // State for storing form input values
  // name: customer's full name
  // email: customer's email address
  // phone: customer's phone number (optional)
  // message: customer's message/inquiry
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  // State to track if form is currently being submitted
  // Used to disable button and show loading state while sending
  const [isLoading, setIsLoading] = useState(false)

  // State to track if form was successfully submitted
  // Shows success message when true
  const [submitted, setSubmitted] = useState(false)

  // State to store error message if submission fails
  // null means no error, string means error occurred
  const [error, setError] = useState<string | null>(null)

  // Handle input field changes
  // This function runs every time user types in any field
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    // Extract field name and value from the input event
    const { name, value } = e.target
    // Update form data state - only update the changed field
    // Previous values are preserved using spread operator (...)
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission when user clicks "Send Message" button
  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent default form behavior (page reload)
    e.preventDefault()

    // Clear any previous error messages
    setError(null)

    // Show loading state - disable button and show "Sending..." text
    setIsLoading(true)

    try {
      // Log form submission for debugging
      console.log('[v0] Submitting contact form:', formData)

      // Send POST request to the API route with form data
      // This calls /app/api/send-email/route.ts on the server
      const response = await fetch('/api/send-email', {
        // HTTP method - POST for sending data
        method: 'POST',
        // Tell server we're sending JSON data
        headers: {
          'Content-Type': 'application/json',
        },
        // Convert form data object to JSON string for transmission
        body: JSON.stringify(formData),
      })

      // Log the response status for debugging
      console.log('[v0] API response status:', response.status)

      // Parse the response JSON - contains success/error info
      const responseData = await response.json()

      // Log the response data
      console.log('[v0] API response data:', responseData)

      // Check if the request was successful (status 200-299)
      if (!response.ok) {
        // Request failed - show error message from server or generic message
        throw new Error(responseData.error || 'Failed to send message')
      }

      // Form submission was successful
      // Show success message
      setSubmitted(true)

      // Clear the form fields for next submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      })

      // Hide success message after 5 seconds (5000ms)
      // User can see confirmation, then form returns to normal
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (err) {
      // An error occurred during submission
      // Store error message to display to user
      const errorMessage = err instanceof Error ? err.message : 'An error occurred'
      console.error('[v0] Contact form error:', err)
      setError(errorMessage)
    } finally {
      // Hide loading state regardless of success or failure
      // Button becomes clickable again
      setIsLoading(false)
    }
  }

  // Return contact form section JSX
  return (
    // Section with id "contact" for anchor navigation - white background with padding
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Container with max width 48rem (3xl) */}
      <div className="max-w-3xl mx-auto">
        {/* Header section - centered text */}
        <div className="text-center mb-12">
          {/* Main heading - responsive text size (4xl mobile, 5xl desktop) */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Get in Touch
          </h2>
          {/* Subheading description - larger text, muted gray color */}
          <p className="text-lg text-muted-foreground">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Main form element - submits to handleSubmit function */}
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-border">
          {/* Grid layout for name and email fields - 2 columns on desktop, 1 on mobile */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Name field container - left column */}
            <div>
              {/* Label for name input - associated with input via htmlFor */}
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              {/* Text input for customer name */}
              <Input
                // Element id - links label to this input
                id="name"
                // Field name - must match key in formData object
                name="name"
                // Current value from state - binds input to state
                value={formData.name}
                // Function called when value changes - updates state
                onChange={handleChange}
                // Placeholder text shown before user types
                placeholder="John Doe"
                // Make this field required - form won't submit if empty
                required
              />
            </div>
            {/* Email field container - right column */}
            <div>
              {/* Label for email input */}
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              {/* Email input field - browser validates email format */}
              <Input
                id="email"
                name="email"
                // type="email" enables email validation in browser
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>
          </div>

          {/* Phone number field - optional field (no required attribute) */}
          <div className="mb-6">
            {/* Label for phone input */}
            <label htmlFor="phone" className="block text-sm font-medium mb-2">
              Phone Number
            </label>
            {/* Phone input field */}
            <Input
              id="phone"
              name="phone"
              // type="tel" enables phone number formatting suggestions in some browsers
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(123) 456-7890"
              // Note: no required attribute - phone is optional
            />
          </div>

          {/* Message textarea field - main inquiry content */}
          <div className="mb-6">
            {/* Label for message textarea */}
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            {/* Multi-line text area for longer messages */}
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your dental needs..."
              // rows={5} sets initial visible height to 5 lines
              rows={5}
              // Required - form won't submit without message
              required
            />
          </div>

          {/* Submit button - sends form data to server */}
          <Button
            // type="submit" makes this button submit the form
            type="submit"
            // Large button size
            size="lg"
            // Full width button, blue primary color, darker on hover
            className="w-full bg-primary hover:bg-primary/90"
            // Disable button while form is being submitted (isLoading) or already submitted (submitted)
            disabled={isLoading || submitted}
          >
            {/* Show different text based on form state */}
            {/* While loading - show spinner message */}
            {isLoading ? 'Sending...' : submitted ? 'Message Sent! ✓' : 'Send Message'}
          </Button>

          {/* Success message - displayed after form submission succeeds */}
          {/* Only shows when submitted is true */}
          {submitted && (
            // Success message container - green background with border
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              {/* Success icon and message */}
              <div className="flex items-center gap-3">
                {/* Green checkmark icon */}
                <div className="text-2xl">✓</div>
                {/* Success message text */}
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">
                    Thank you! Your message has been sent.
                  </h4>
                  <p className="text-sm text-green-800">
                    We've received your inquiry and will get back to you shortly.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error message - displayed if form submission fails */}
          {/* Only shows when error is not null */}
          {error && (
            // Error message container - red background with border
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              {/* Error icon and message */}
              <div className="flex items-center gap-3">
                {/* Red X icon */}
                <div className="text-2xl">✕</div>
                {/* Error message text */}
                <div>
                  <h4 className="font-semibold text-red-900 mb-1">
                    Failed to send message
                  </h4>
                  <p className="text-sm text-red-800">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}
        </form>

        {/* Alternative contact methods section - address, phone, email displayed together */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {/* Address card */}
          <div className="text-center">
            {/* Location pin emoji icon */}
            <div className="text-3xl mb-2">📍</div>
            {/* Physical office address - can be updated with actual clinic location */}
            <p className="text-sm text-muted-foreground">
              123 Dental Ave, San Francisco, CA 94102
            </p>
          </div>
          {/* Phone card */}
          <div className="text-center">
            {/* Phone icon emoji */}
            <div className="text-3xl mb-2">📞</div>
            {/* Phone number for direct calls - customers can click to call */}
            <p className="text-sm text-muted-foreground">
              (123) 456-7890
            </p>
          </div>
          {/* Email card */}
          <div className="text-center">
            {/* Email envelope emoji */}
            <div className="text-3xl mb-2">✉️</div>
            {/* Clinic email address - customers can click to email directly */}
            <p className="text-sm text-muted-foreground">
              hello@smilecare.com
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
// End of ContactForm component
