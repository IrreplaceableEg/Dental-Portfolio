// Client component for About Us / Clinic Story section
'use client'

// Import Button component from shadcn/ui
import { Button } from '@/components/ui/button'
// Import checkmark icon for values list
import { CheckCircle2 } from 'lucide-react'

// Export ClinicStory component - displays clinic background and core values
export function ClinicStory() {
  // Array of core values displayed as checklist items
  const values = [
    // Value 1 - personalized patient care
    'Patient-centered care with personalized treatment plans',
    // Value 2 - modern equipment
    'Latest dental technology and techniques',
    // Value 3 - experienced team
    'Compassionate team with 15+ years of experience',
    // Value 4 - welcoming atmosphere
    'Comfortable and welcoming environment',
  ]

  // Return clinic story section
  return (
    // Section with id "about" for anchor links, gradient background
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-white">
      {/* Container with max width */}
      <div className="max-w-7xl mx-auto">
        {/* 2-column layout - image and content side by side */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Clinic image placeholder (appears on right on desktop due to order-2) */}
          <div className="relative order-2 md:order-1">
            {/* Image placeholder with gradient background */}
            <div className="relative w-full h-96 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl overflow-hidden">
              {/* Centered hospital emoji and text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* Large hospital emoji icon */}
                  <div className="text-6xl mb-4">🏥</div>
                  {/* Description text */}
                  <p className="text-muted-foreground">Modern Clinic Facilities</p>
                </div>
              </div>
              {/* Overlay gradient - semi-transparent white at bottom fading to transparent */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
            </div>
          </div>

          {/* Right Column - Clinic content (appears on left on desktop due to order-1) */}
          <div className="order-1 md:order-2">
            {/* Small badge/label - light blue background */}
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            {/* Main headline - responsive size, wraps nicely */}
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Welcome to SmileCare Dental
            </h2>
            {/* Paragraph describing clinic history and mission */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Founded in 2009, SmileCare Dental has been a trusted name in comprehensive dental care. Our mission is to provide exceptional dental services while creating a warm, welcoming atmosphere where patients feel comfortable and cared for.
            </p>

            {/* List of core values with checkmarks */}
            <div className="space-y-4 mb-8">
              {/* Loop through values array and display each with checkmark */}
              {values.map((value, index) => (
                <div key={index} className="flex gap-3 items-start">
                  {/* Green checkmark icon - doesn't shrink on flex */}
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  {/* Value text - muted gray color */}
                  <span className="text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>

            {/* CTA button - schedule consultation */}
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
