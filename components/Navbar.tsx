// Mark this as a client component - required for useState and event handlers
'use client'

// Import Link from Next.js for client-side navigation without page reload
import Link from 'next/link'
// Import phone and menu icons from lucide-react icon library
import { Phone, Menu, X } from 'lucide-react'
// Import useState for managing mobile menu state
import { useState } from 'react'
// Import custom Button component from shadcn/ui
import { Button } from '@/components/ui/button'

// Export the Navbar component - appears at top of page with fixed positioning
export function Navbar() {
  // State to track if mobile menu is open/closed - false by default (menu hidden)
  const [isOpen, setIsOpen] = useState(false)

  // Return the navigation bar JSX structure
  return (
    // Fixed navbar with semi-transparent white background and backdrop blur effect
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border">
      {/* Container with max width and responsive padding for alignment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar row - flex layout with space-between to spread items apart, 64px height */}
        <div className="flex justify-between items-center h-16">
          {/* Logo section - clickable link that navigates to home page */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            {/* Logo icon - gradient square with "S" letter inside */}
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-sm font-bold">
              S
            </div>
            {/* Logo text - "SmileCare" clinic name */}
            SmileCare
          </Link>

          {/* Desktop Navigation Links - hidden on mobile (md:flex shows only on medium+ screens) */}
          <div className="hidden md:flex items-center gap-8">
            {/* Services link - scrolls to services section */}
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            {/* About link - scrolls to clinic story section */}
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            {/* Testimonials link - scrolls to testimonials section */}
            <Link href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
              Testimonials
            </Link>
            {/* Contact link - scrolls to contact form section */}
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Call-to-Action Buttons (hidden on mobile) - phone number and book appointment button */}
          <div className="hidden md:flex items-center gap-3">
            {/* Clickable phone link - tel: opens phone dialer on mobile devices */}
            <a href="tel:+1234567890" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              {/* Phone icon from lucide */}
              <Phone className="w-4 h-4" />
              {/* Formatted phone number - clickable to call */}
              <span className="text-sm font-medium">(123) 456-7890</span>
            </a>
            {/* Book Appointment button - primary color with hover effect */}
            <Button className="bg-primary hover:bg-primary/90">
              Book Appointment
            </Button>
          </div>

          {/* Mobile Menu Toggle Button - only visible on small screens (md:hidden) */}
          <button
            // Toggle menu open/closed state when clicked
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            // Accessibility label for screen readers
            aria-label="Toggle menu"
          >
            {/* Show X icon when menu is open, show hamburger menu icon when closed */}
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown - only renders when isOpen is true */}
        {isOpen && (
          // Mobile menu container with slide-in animation
          <div className="md:hidden pb-4 animate-in slide-in-from-top-2">
            {/* Flex column layout for vertical menu items with spacing */}
            <div className="flex flex-col gap-4">
              {/* Services link - scrolls to services section */}
              <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">
                Services
              </Link>
              {/* About link - scrolls to about section */}
              <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              {/* Testimonials link - scrolls to testimonials section */}
              <Link href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
                Testimonials
              </Link>
              {/* Contact link - scrolls to contact form */}
              <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
              {/* Book Appointment button - full width on mobile */}
              <Button className="w-full bg-primary hover:bg-primary/90">
                Book Appointment
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
