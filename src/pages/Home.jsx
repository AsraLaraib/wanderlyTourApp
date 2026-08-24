// Home page — composes all the landing page sections.
// Each section is a separate component for readability and reuse.
import { useState } from 'react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import DestinationCard from '../components/DestinationCard';
import TourCard from '../components/TourCard';
import ReviewCard from '../components/ReviewCard';
import Newsletter from '../components/Newsletter';
import TourDetailsModal from '../components/TourDetailsModal';
import Button from '../components/Button';
import { destinations } from '../data/destinations';
import { tours } from '../data/tours';
import { reviews } from '../data/reviews';
import { features, steps } from '../data/features';
import { BadgeDollarSign, UserCheck, Headphones, MapPinned, Compass, PackageCheck, PlaneTakeoff } from 'lucide-react';

// Map icon name strings from the data file to actual lucide components
const iconMap = {
  BadgeDollarSign,
  UserCheck,
  Headphones,
  MapPinned,
  Compass,
  PackageCheck,
  PlaneTakeoff,
};

export default function Home() {
  // State for the tour details modal — holds the currently selected tour
  const [selectedTour, setSelectedTour] = useState(null);

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Popular Destinations */}
      <section className="section-padding bg-white">
        <div className="container-w">
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Where Do You Want to Go Next?"
            subtitle="Hand-picked destinations loved by thousands of travelers. Find your perfect escape."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <DestinationCard key={d.id} destination={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section className="section-padding bg-navy-50">
        <div className="container-w">
          <SectionHeading
            eyebrow="Why Wanderly"
            title="Why Travelers Choose Us"
            subtitle="We go the extra mile so your journey is seamless, safe, and unforgettable."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => {
              const Icon = iconMap[f.icon];
              return (
                <div
                  key={f.id}
                  className="card card-hover p-6 text-center animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                    {Icon && <Icon size={28} />}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-navy-800">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-500">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Tour Packages */}
      <section className="section-padding bg-white">
        <div className="container-w">
          <SectionHeading
            eyebrow="Featured Tours"
            title="Curated Tour Packages"
            subtitle="From short retreats to epic expeditions — every tour is carefully planned for the best experience."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.slice(0, 6).map((t, i) => (
              <TourCard key={t.id} tour={t} index={i} onViewDetails={setSelectedTour} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button as="link" to="/tours" variant="secondary">
              View All Tours
            </Button>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="section-padding bg-navy-50">
        <div className="container-w">
          <SectionHeading
            eyebrow="How It Works"
            title="Your Journey in 3 Simple Steps"
            subtitle="Booking your dream trip has never been easier."
          />
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => {
              const Icon = iconMap[step.icon];
              return (
                <div
                  key={step.id}
                  className="relative text-center animate-fade-up"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  {/* Step number circle */}
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy-800 text-white">
                    {Icon && <Icon size={28} />}
                  </div>
                  <span className="mb-2 inline-block text-sm font-bold text-accent-500">
                    Step {step.id}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-navy-800">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-500">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews */}
      <section className="section-padding bg-white">
        <div className="container-w">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Travelers Say"
            subtitle="Real stories from real travelers who explored the world with Wanderly."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter */}
      <Newsletter />

      {/* Tour details modal (controlled by state) */}
      {selectedTour && (
        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </>
  );
}
