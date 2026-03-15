// Client component for testimonial carousel with auto-rotation
'use client'

// Import React hooks for state management and side effects
import { useEffect, useState } from 'react'
// Import navigation and star icons from lucide-react
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
// Import Button component from shadcn/ui
import { Button } from '@/components/ui/button'

// Export TestimonialCarousel component - rotating patient testimonials
export function TestimonialCarousel() {
  // Array of patient testimonials - each contains review text and customer info
  const testimonials = [
    {
      // Patient name
      name: 'Jessica Brown',
      // Patient role/status
      role: 'Patient',
      // Customer testimonial review text
      text: 'SmileCare completely transformed my smile! The team is so professional and caring. I never felt anxious during my visits.',
      // Star rating out of 5
      rating: 5,
      // Customer initials for avatar display
      initials: 'JB',
    },
    {
      name: 'Mark Thompson',
      role: 'Patient',
      text: 'Best dental experience ever. Dr. Sarah explained everything clearly, and the staff made me feel welcome. Highly recommend!',
      rating: 5,
      initials: 'MT',
    },
    {
      name: 'Lisa Chen',
      role: 'Patient',
      text: 'After getting my implants from Dr. Emily, I can eat and smile with confidence again. The quality of work is outstanding.',
      rating: 5,
      initials: 'LC',
    },
    {
      name: 'David Martinez',
      role: 'Patient',
      text: 'My teeth whitening results were amazing! The office is clean, modern, and the team is incredibly friendly.',
      rating: 5,
      initials: 'DM',
    },
  ]

  // State for tracking which testimonial is currently displayed (0-3)
  const [current, setCurrent] = useState(0)
  // State for controlling auto-rotation - when false, carousel stops auto-advancing
  const [autoplay, setAutoplay] = useState(true)

  // Effect hook - runs auto-rotation of testimonials every 5 seconds
  useEffect(() => {
    // If autoplay is disabled, skip the effect
    if (!autoplay) return

    // Create a timer that runs every 5000ms (5 seconds)
    const timer = setInterval(() => {
      // Update current index to next testimonial
      // % testimonials.length wraps around (after last, goes to first)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    // Cleanup function - runs when component unmounts or effect re-runs
    // Clears the timer to prevent memory leaks
    return () => clearInterval(timer)
  }, [autoplay, testimonials.length]) // Re-run if autoplay changes

  // Move to next testimonial and disable autoplay
  const next = () => {
    // Advance to next testimonial, wraps to 0 after last index
    setCurrent((prev) => (prev + 1) % testimonials.length)
    // Stop automatic rotation when user manually navigates
    setAutoplay(false)
  }

  // Move to previous testimonial and disable autoplay
  const prev = () => {
    // Go back one testimonial, wraps to end if at beginning
    // (prev - 1 + testimonials.length) ensures we don't get negative numbers
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    // Stop automatic rotation
    setAutoplay(false)
  }

  // Return testimonial carousel section JSX
  return (
    // Section with id "testimonials" for anchor navigation - white background
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Container with max width */}
      <div className="max-w-7xl mx-auto">
        {/* Header section - centered text */}
        <div className="text-center mb-16">
          {/* Main heading - responsive text size */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            What Our Patients Say
          </h2>
          {/* Subheading description - muted color, limited width */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied patients who have experienced exceptional care.
          </p>
        </div>

        {/* Carousel container - relative positioning for navigation buttons */}
        <div className="relative max-w-3xl mx-auto">
          {/* Current testimonial card - displays one review at a time */}
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 border border-border min-h-80 flex flex-col justify-between">
            {/* Top section - rating and quote */}
            <div>
              {/* Star rating display - shows filled stars based on rating value */}
              <div className="flex gap-1 mb-6">
                {/* Create array of stars - length equals the rating (1-5) */}
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  // Yellow filled star icon for each rating point
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Customer review quote - wrapped in quotation marks */}
              <p className="text-lg md:text-xl text-foreground font-medium mb-8 leading-relaxed">
                {/* Display the current testimonial text with quotes */}
                {`"${testimonials[current].text}"`}
              </p>
            </div>

            {/* Bottom section - customer info and avatar */}
            <div className="flex items-center gap-4">
              {/* Avatar circle - gradient background with customer initials */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold">
                {/* Display customer's initials (e.g., "JB" for Jessica Brown) */}
                {testimonials[current].initials}
              </div>
              {/* Customer name and role info */}
              <div>
                {/* Customer name - bold text */}
                <p className="font-semibold text-foreground">
                  {testimonials[current].name}
                </p>
                {/* Customer role/status - smaller muted text */}
                <p className="text-sm text-muted-foreground">
                  {testimonials[current].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation controls - buttons and dot indicators */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous button - moves to previous testimonial on click */}
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full"
            >
              {/* Left arrow icon */}
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dot indicators - visual progress bar for carousel */}
            <div className="flex gap-2">
              {/* Create a dot for each testimonial */}
              {testimonials.map((_, index) => (
                // Clickable dot - jump to specific testimonial
                <button
                  key={index}
                  // Jump to the clicked testimonial and disable autoplay
                  onClick={() => {
                    setCurrent(index)
                    setAutoplay(false)
                  }}
                  // Active dot: wider (w-8), blue background; Inactive: gray, hover darker
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === current
                      ? 'bg-primary w-8' // Active: expanded blue dot
                      : 'bg-border hover:bg-muted-foreground' // Inactive: gray, hover darker
                  }`}
                  // Accessibility label for screen readers
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next button - moves to next testimonial on click */}
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full"
            >
              {/* Right arrow icon */}
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
// End of TestimonialCarousel component
