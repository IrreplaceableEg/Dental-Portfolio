// Client component - uses icons and iteration
'use client'

// Import icons from lucide-react icon library
import { Award, Users, Heart, Clock } from 'lucide-react'

// Export TrustIndicators component - 4-column section showing clinic credentials
export function TrustIndicators() {
  // Array of trust indicator objects - each with icon, label, and description
  const indicators = [
    {
      // Award icon for certification
      icon: Award,
      // Main label text
      label: 'Certified Specialists',
      // Subtext describing the credential
      description: 'DDS & Orthodontic expertise',
    },
    {
      // Users icon for patient count
      icon: Users,
      // Number of patients
      label: '10,000+ Patients',
      // Community trust description
      description: 'Trusted by our community',
    },
    {
      // Heart icon for satisfaction
      icon: Heart,
      // Satisfaction rating
      label: '100% Satisfied',
      // Link to reviews
      description: 'See our patient reviews',
    },
    {
      // Clock icon for emergency service
      icon: Clock,
      // Same-day service label
      label: 'Same-Day Service',
      // Emergency appointment availability
      description: 'Emergency appointments available',
    },
  ]

  // Return the trust indicators section
  return (
    // Section with borders on top and bottom - separates content visually
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-border">
      {/* Container with max width for alignment */}
      <div className="max-w-7xl mx-auto">
        {/* Grid layout - 2 columns on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Loop through each indicator and display it */}
          {indicators.map((item, index) => {
            // Get the icon component from the object
            const Icon = item.icon
            return (
              // Each indicator card - centered text with hover effect
              <div key={index} className="flex flex-col items-center text-center group">
                {/* Icon container - light blue background that darkens on hover */}
                <div className="mb-3 p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  {/* Render the icon with blue color and size 24px */}
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                {/* Label text - bold medium weight with responsive size */}
                <h3 className="font-semibold text-sm md:text-base text-foreground mb-1">
                  {item.label}
                </h3>
                {/* Description text - smaller, muted gray color */}
                <p className="text-xs md:text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
