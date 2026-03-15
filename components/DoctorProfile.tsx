// Client component for doctor profiles display
'use client'

// Import star icon for ratings display
import { Star } from 'lucide-react'

// Export DoctorProfile component - shows 3 expert dentists with credentials
export function DoctorProfile() {
  // Array of doctor objects - each contains name, specialty, credentials, experience, rating
  const doctors = [
    {
      // Doctor 1 - General practitioner
      name: 'Dr. Sarah Johnson',
      specialty: 'General & Cosmetic Dentistry',
      credentials: 'DDS, University of California',
      experience: '15+ years',
      rating: 4.9, // Out of 5 stars
      reviews: 287, // Number of patient reviews
    },
    {
      // Doctor 2 - Orthodontist
      name: 'Dr. Michael Chen',
      specialty: 'Orthodontics & Aligners',
      credentials: 'DDS, MS Orthodontics',
      experience: '12+ years',
      rating: 4.8,
      reviews: 245,
    },
    {
      // Doctor 3 - Periodontist
      name: 'Dr. Emily Rodriguez',
      specialty: 'Periodontics & Implants',
      credentials: 'DDS, Implant Specialist',
      experience: '11+ years',
      rating: 4.9,
      reviews: 198,
    },
  ]

  // Return doctor profiles section
  return (
    // Section with white background and padding
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Container with max width */}
      <div className="max-w-7xl mx-auto">
        {/* Header section - centered text */}
        <div className="text-center mb-16">
          {/* Main headline - responsive size */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Meet Our Expert Dentists
          </h2>
          {/* Description paragraph - limited width and centered */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our team of highly skilled professionals is dedicated to providing you with exceptional care.
          </p>
        </div>

        {/* Doctor cards grid - 3 columns on desktop, 1 column on mobile */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Loop through doctors array and display each doctor card */}
          {doctors.map((doctor, index) => (
            // Doctor card - light gradient background with hover shadow effect
            <div key={index} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 hover:shadow-lg transition-shadow border border-border">
              {/* Avatar section - circular gradient avatar with doctor initial */}
              <div className="mb-6">
                {/* Avatar circle - blue to teal gradient with white text */}
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-3xl mb-4">
                  {/* Display 5th character of name (first initial after "Dr. ") */}
                  {doctor.name[4]}
                </div>
              </div>

              {/* Doctor name - bold text centered */}
              <h3 className="text-xl font-bold text-center mb-2">{doctor.name}</h3>
              {/* Specialty title - blue color to highlight expertise */}
              <p className="text-primary font-medium text-center mb-3 text-sm">
                {doctor.specialty}
              </p>
              {/* Credentials - degree and school information in muted text */}
              <p className="text-muted-foreground text-center text-sm mb-4">
                {doctor.credentials}
              </p>

              {/* Star rating section - displays rating and review count */}
              <div className="flex items-center justify-center gap-2 mb-4">
                {/* Star icons container */}
                <div className="flex gap-1">
                  {/* Create array of 5 stars */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    // Star icon - filled if within rating, empty if above rating
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(doctor.rating)
                          ? 'fill-yellow-400 text-yellow-400' // Filled stars (yellow)
                          : 'text-gray-300' // Empty stars (gray)
                      }`}
                    />
                  ))}
                </div>
                {/* Rating number and review count text */}
                <span className="text-sm font-medium text-muted-foreground">
                  {doctor.rating} ({doctor.reviews} reviews)
                </span>
              </div>

              {/* Experience section - separated by divider line */}
              <div className="text-center pt-4 border-t border-border">
                {/* Years of experience text - emphasizes the number */}
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{doctor.experience}</span> of experience
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
