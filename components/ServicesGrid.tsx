// Client component for services grid display
'use client'

// Import icon components from lucide-react library
import { Sparkles, Glasses, Crown, Heart } from 'lucide-react'

// Export ServicesGrid component - displays 4 dental services in grid layout
export function ServicesGrid() {
  // Array of service objects - each describes a dental service offered
  const services = [
    {
      // Icon component for general dentistry service
      icon: Glasses,
      // Service title - appears as card heading
      title: 'General Dentistry',
      // Service description - explains what's included
      description: 'Routine cleanings, exams, fillings, and preventive care to keep your smile healthy.',
      // Gradient colors for the service icon background (blue gradient)
      color: 'from-blue-500 to-blue-600',
    },
    {
      // Icon for cosmetic/aesthetic services
      icon: Sparkles,
      title: 'Cosmetic Dentistry',
      description: 'Teeth whitening, veneers, and smile makeovers for a brighter, more confident you.',
      // Purple to pink gradient for this service
      color: 'from-purple-500 to-pink-600',
    },
    {
      // Icon for restorative procedures
      icon: Crown,
      title: 'Restorative Dentistry',
      description: 'Crowns, bridges, implants, and dentures to restore function and aesthetics.',
      // Yellow to orange gradient
      color: 'from-yellow-500 to-orange-600',
    },
    {
      // Icon for orthodontic treatments
      icon: Heart,
      title: 'Orthodontics',
      description: 'Braces and clear aligners to straighten your teeth and perfect your bite.',
      // Red to pink gradient
      color: 'from-red-500 to-pink-600',
    },
  ]

  // Return services section JSX
  return (
    // Section with id "services" for anchor navigation - gradient background (white to light gray)
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-background">
      {/* Container with max width */}
      <div className="max-w-7xl mx-auto">
        {/* Header section - centered text */}
        <div className="text-center mb-16">
          {/* Main heading - responsive text size */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Our Services
          </h2>
          {/* Subheading description - muted color */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive dental solutions for the entire family, from preventive care to advanced treatments.
          </p>
        </div>

        {/* Services cards grid - 2 columns on desktop, 1 column on mobile */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Loop through services array and render each service card */}
          {services.map((service, index) => {
            // Get the icon component from the service object
            const Icon = service.icon
            return (
              // Service card container - white background with border and hover effects
              <div
                // Unique key for React list rendering
                key={index}
                // White background, rounded corners, padding, hover shadow effect, lifts up on hover
                className="group relative bg-white rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Decorative gradient circle background - positioned top-right */}
                {/* Uses service's gradient color but at 5% opacity, increases to 10% on hover */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />

                {/* Service icon container - circular gradient background with white icon */}
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${service.color} mb-4`}>
                  {/* Icon component rendered with white color and 24px size */}
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Service title - bold, prominent text */}
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                {/* Service description - explains the service in detail */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Learn More link - scrolls to contact form, arrow animates on hover */}
                <a
                  // Link to contact section for booking
                  href="#contact"
                  // Blue text, bold, arrow expands gap on hover, smooth animation
                  className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all group/link"
                >
                  Learn More
                  {/* Arrow icon - slides right on hover */}
                  <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
// End of ServicesGrid component
