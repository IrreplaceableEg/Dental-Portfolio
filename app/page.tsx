// Import all component sections that make up the homepage
// Navigation component - top fixed navbar with menu and CTA
import { Navbar } from '@/components/Navbar'
// Hero section - large banner with headline and image
import { Hero } from '@/components/Hero'
// Trust indicators - 4 columns showing clinic credentials and stats
import { TrustIndicators } from '@/components/TrustIndicators'
// Clinic story / About Us section - company history and values
import { ClinicStory } from '@/components/ClinicStory'
// Doctor profiles - showcase of 3 expert dentists with credentials
import { DoctorProfile } from '@/components/DoctorProfile'
// Services grid - 4 columns showing different dental services
import { ServicesGrid } from '@/components/ServicesGrid'
// Testimonials carousel - auto-rotating patient reviews with ratings
import { TestimonialCarousel } from '@/components/TestimonialCarousel'
// Appointment CTA - call-to-action section for booking
import { AppointmentCTA } from '@/components/AppointmentCTA'
// Contact form - form for patients to send messages
import { ContactForm } from '@/components/ContactForm'
// Footer - bottom section with links and contact info
import { Footer } from '@/components/Footer'

// Export default Home component - main page that assembles all sections
export default function Home() {
  return (
    // Main page wrapper - full height minimum with white background
    <div className="min-h-screen bg-white">
      {/* Fixed navbar at top - stays visible when scrolling */}
      <Navbar />
      {/* Main content area - padding top accounts for fixed navbar height */}
      <main className="pt-16">
        {/* Hero section - large attention-grabbing header with CTA */}
        <Hero />
        {/* Trust indicators - 4 stats showing clinic credibility */}
        <TrustIndicators />
        {/* About us section - clinic story and core values */}
        <ClinicStory />
        {/* Doctor profiles - introduces the 3 specialist dentists */}
        <DoctorProfile />
        {/* Services section - displays 4 main dental service offerings */}
        <ServicesGrid />
        {/* Testimonials - rotating patient reviews and experiences */}
        <TestimonialCarousel />
        {/* Appointment CTA - prominent section encouraging bookings */}
        <AppointmentCTA />
        {/* Contact form - allows patients to submit inquiries */}
        <ContactForm />
      </main>
      {/* Footer section - bottom links, contact info, social media */}
      <Footer />
    </div>
  )
}
