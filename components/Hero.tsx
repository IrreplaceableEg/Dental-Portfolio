// Mark as client component for animations and effects
'use client'

// Import Button component from shadcn/ui
import { Button } from '@/components/ui/button'
// Import arrow icon for button
import { ArrowRight } from 'lucide-react'
// Import hooks for animations and side effects
import { useEffect, useState } from 'react'

// Export Hero component - large banner section at top of page
export function Hero() {
  // State to control animation visibility - starts as false, becomes true on mount
  const [isVisible, setIsVisible] = useState(false)

  // Run animation trigger when component first mounts
  useEffect(() => {
    // Set isVisible to true to trigger fade-in and slide animations
    setIsVisible(true)
  }, []) // Empty dependency array - runs only once on mount

  // Return the hero section JSX
  return (
    // Hero section - full viewport height with gradient background and padding
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-background via-white to-background">
      {/* Decorative Background Elements - blurred circles for visual appeal */}
      {/* Top-right accent circle - teal/cyan color at 5% opacity */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      {/* Bottom-left primary circle - blue color at 5% opacity */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      {/* Container with max width and centered content */}
      <div className="max-w-7xl mx-auto">
        {/* 2-column grid layout on medium+ screens, single column on mobile */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main headline and CTA section */}
          {/* Animate from invisible to visible: opacity 0->1 and slide up 10px->0px, 700ms duration */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Main headline - responsive size (5xl mobile, 6xl desktop), bold weight, text wraps nicely */}
            <h1 className="text-5xl sm:text-6xl font-bold text-balance leading-tight mb-6">
              {/* First part of headline in regular text */}
              Your Smile,{' '}
              {/* "Our Priority" in gradient colors (blue to teal) */}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Our Priority
              </span>
            </h1>
            {/* Subheadline description - muted gray color, good line height for readability */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-balance">
              Experience world-class dental care in a comfortable, welcoming environment. Our expert team is dedicated to giving you a smile you'll love.
            </p>
            {/* CTA buttons container - flex row on desktop, column on mobile with gap between */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Primary CTA button - full color background, click to book appointment */}
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Book Your Visit
                {/* Arrow icon aligned to right of button text */}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              {/* Secondary button - outline style (border only, no background) */}
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
            {/* Trust statistics - 3 key metrics displayed side by side */}
            <div className="mt-12 flex gap-8">
              {/* Stat 1 - Years of experience */}
              <div>
                {/* Large blue number showing years in business */}
                <div className="text-3xl font-bold text-primary">15+</div>
                {/* Label for the stat in muted gray */}
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              {/* Stat 2 - Number of satisfied patients */}
              <div>
                {/* Large blue number showing patient count */}
                <div className="text-3xl font-bold text-primary">10K+</div>
                {/* Label for the stat */}
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
              {/* Stat 3 - Customer satisfaction rating */}
              <div>
                {/* Large blue star rating */}
                <div className="text-3xl font-bold text-primary">5/5</div>
                {/* Label for the rating */}
                <div className="text-sm text-muted-foreground">Star Rating</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image placeholder with animation */}
          {/* Animate from invisible to visible with scale effect: opacity 0->1, scale 95%->100%, 700ms delay 200ms */}
          <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Main image container - gradient background with rounded corners */}
            <div className="relative w-full h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl overflow-hidden">
              {/* Centered content inside image - shows smile emoji and tagline */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* Large smile emoji */}
                  <div className="text-6xl mb-4">😊</div>
                  {/* Tagline text */}
                  <p className="text-muted-foreground">Beautiful Smiles Start Here</p>
                </div>
              </div>
              {/* Overlay gradient from semi-transparent white at bottom to transparent at top */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
            </div>
            {/* Floating card - positioned absolutely at bottom-left corner overlapping image */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 max-w-xs">
              {/* Card content - flex layout with icon and text */}
              <div className="flex items-start gap-3">
                {/* Sparkle emoji icon */}
                <div className="text-2xl">✨</div>
                {/* Card text content */}
                <div>
                  {/* Card title - bold text */}
                  <p className="font-semibold text-sm">Professional Care</p>
                  {/* Card description - smaller muted text */}
                  <p className="text-xs text-muted-foreground">State-of-the-art technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
