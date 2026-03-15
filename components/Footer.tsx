// Client component for website footer
'use client'

// Import Link from Next.js for client-side navigation
import Link from 'next/link'
// Import social media icons from lucide-react
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

// Export Footer component - bottom section of website with links and contact info
export function Footer() {
  // Return footer JSX
  return (
    // Footer element - blue primary background with white text
    <footer className="bg-primary text-white">
      {/* Footer container with max width and responsive padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content grid - 4 columns on desktop, 1 on mobile */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand section - logo and company description */}
          {/* Brand information section */}
          <div>
            {/* Brand logo and name */}
            <div className="flex items-center gap-2 mb-4">
              {/* Logo icon - square with "S" initial */}
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                S
              </div>
              {/* Brand name - "SmileCare" */}
              <span className="font-bold text-lg">SmileCare</span>
            </div>
            {/* Brand description - mission statement */}
            <p className="text-white/80 text-sm leading-relaxed">
              Dedicated to providing exceptional dental care and creating beautiful smiles.
            </p>
          </div>

          {/* Quick navigation links section */}
          <div>
            {/* Section heading */}
            <h4 className="font-semibold mb-4">Quick Links</h4>
            {/* List of navigation links */}
            <ul className="space-y-2">
              {/* Services link - scrolls to services section */}
              <li>
                <Link href="#services" className="text-white/80 hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              {/* About link - scrolls to clinic story section */}
              <li>
                <Link href="#about" className="text-white/80 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              {/* Testimonials link - scrolls to testimonials section */}
              <li>
                <Link href="#testimonials" className="text-white/80 hover:text-white transition-colors text-sm">
                  Testimonials
                </Link>
              </li>
              {/* Contact link - scrolls to contact form section */}
              <li>
                <Link href="#contact" className="text-white/80 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services offered section */}
          <div>
            {/* Section heading */}
            <h4 className="font-semibold mb-4">Services</h4>
            {/* List of dental services */}
            <ul className="space-y-2">
              {/* General Dentistry service link */}
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors text-sm">
                  General Dentistry
                </a>
              </li>
              {/* Cosmetic Dentistry service link */}
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors text-sm">
                  Cosmetic Dentistry
                </a>
              </li>
              {/* Restorative Dentistry service link */}
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors text-sm">
                  Restorative Dentistry
                </a>
              </li>
              {/* Orthodontics service link */}
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors text-sm">
                  Orthodontics
                </a>
              </li>
            </ul>
          </div>

          {/* Contact information section */}
          <div>
            {/* Section heading */}
            <h4 className="font-semibold mb-4">Contact</h4>
            {/* Contact details list */}
            <ul className="space-y-2 text-sm">
              {/* Physical office address with location emoji */}
              <li className="text-white/80">
                📍 123 Dental Ave, San Francisco, CA
              </li>
              {/* Phone number with phone emoji */}
              <li className="text-white/80">
                📞 (123) 456-7890
              </li>
              {/* Email address with envelope emoji */}
              <li className="text-white/80">
                ✉️ hello@smilecare.com
              </li>
              {/* Business hours with clock emoji */}
              <li className="text-white/80">
                🕐 Mon - Fri: 8am - 6pm
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer section - copyright and social links separated by divider */}
        <div className="border-t border-white/20 py-8">
          {/* Flex container - copyright on left, social links on right */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright notice - year and company name */}
            <p className="text-white/80 text-sm">
              &copy; 2024 SmileCare Dental. All rights reserved.
            </p>

            {/* Social media links section */}
            <div className="flex gap-4">
              {/* Facebook link - opens Facebook page */}
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                {/* Facebook icon - 20px size */}
                <Facebook className="w-5 h-5" />
              </a>
              {/* Twitter/X link - opens Twitter profile */}
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                {/* Twitter icon */}
                <Twitter className="w-5 h-5" />
              </a>
              {/* Instagram link - opens Instagram profile */}
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                {/* Instagram icon */}
                <Instagram className="w-5 h-5" />
              </a>
              {/* LinkedIn link - opens LinkedIn company page */}
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                {/* LinkedIn icon */}
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
// End of Footer component
