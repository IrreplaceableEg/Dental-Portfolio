// Client component for appointment CTA section
'use client'

// Import Button component from shadcn/ui
import { Button } from '@/components/ui/button'
// Import icons for calendar, phone, and email
import { Calendar, Phone, Mail } from 'lucide-react'

// Export AppointmentCTA component - prominent section encouraging appointment booking
export function AppointmentCTA() {
  // Return the appointment CTA section JSX
  return (
    // Section with gradient background (blue to teal), relative positioning for decorative elements
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-secondary relative overflow-hidden">
      {/* Decorative background elements - blurred circles for visual depth */}
      {/* Top-right white circle at 10% opacity */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-10" />
      {/* Bottom-left white circle at 5% opacity */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />

      {/* Main content - centered text and buttons */}
      <div className="max-w-4xl mx-auto text-center">
        {/* Main headline - white text on colored background */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
          Ready for Your Best Smile?
        </h2>
        {/* Subheading description - slightly transparent white */}
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Schedule your appointment today and take the first step toward a healthier, more beautiful smile.
        </p>

        {/* CTA buttons container - column on mobile, row on desktop */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          {/* Book Online button - white background with blue text (calls to action) */}
          <Button size="lg" className="bg-white text-primary hover:bg-white/90">
            {/* Calendar icon before button text */}
            <Calendar className="w-4 h-4 mr-2" />
            Book Online
          </Button>
          {/* Call Us button - transparent with white border and text */}
          <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            {/* Phone icon before button text */}
            <Phone className="w-4 h-4 mr-2" />
            Call Us
          </Button>
        </div>

        {/* Contact information grid - 3 columns showing phone, email, hours */}
        <div className="grid sm:grid-cols-3 gap-6 bg-white/10 rounded-xl p-8 backdrop-blur-sm">
          {/* Phone contact card */}
          <div>
            {/* Phone icon - white color */}
            <Phone className="w-6 h-6 text-white mx-auto mb-3" />
            {/* Label text - semi-transparent */}
            <p className="text-white/80 text-sm mb-1">Phone</p>
            {/* Phone number - bold white text */}
            <p className="text-white font-semibold">(123) 456-7890</p>
          </div>
          {/* Email contact card */}
          <div>
            {/* Mail icon - white color */}
            <Mail className="w-6 h-6 text-white mx-auto mb-3" />
            {/* Label text - semi-transparent */}
            <p className="text-white/80 text-sm mb-1">Email</p>
            {/* Email address - bold white text */}
            <p className="text-white font-semibold">hello@smilecare.com</p>
          </div>
          {/* Hours contact card */}
          <div>
            {/* Calendar icon - white color */}
            <Calendar className="w-6 h-6 text-white mx-auto mb-3" />
            {/* Label text - semi-transparent */}
            <p className="text-white/80 text-sm mb-1">Hours</p>
            {/* Office hours - bold white text */}
            <p className="text-white font-semibold">Mon - Fri 8am - 6pm</p>
          </div>
        </div>
      </div>
    </section>
  )
}
// End of AppointmentCTA component
