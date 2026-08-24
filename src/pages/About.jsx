// About page — company story, mission, vision, trust factors, and stats.
import { Target, Eye, Heart, ShieldCheck, Users, MapPin, Package, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const stats = [
  { icon: Users, value: '10K+', label: 'Happy Travelers' },
  { icon: MapPin, value: '50+', label: 'Destinations' },
  { icon: Package, value: '100+', label: 'Tours' },
  { icon: Star, value: '4.9/5', label: 'Average Rating' },
];

const trustFactors = [
  { icon: ShieldCheck, title: 'Safe & Secure Travel', description: 'Every itinerary is vetted for safety with trusted local partners and 24/7 on-ground support.' },
  { icon: Heart, title: 'Personalized Service', description: 'We tailor each trip to your preferences, budget, and travel style — no cookie-cutter tours.' },
  { icon: Target, title: 'Transparent Pricing', description: 'No hidden fees. What you see is what you pay, with the best value guaranteed.' },
];

export default function About() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Page header */}
      <section className="relative overflow-hidden bg-navy-800 py-16 md:py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/15573506/pexels-photo-15573506.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Snow-capped mountains and green valley"
            className="h-full w-full object-cover opacity-30"
          />
        </div>
        <div className="container-w relative z-10 text-center">
          <span className="badge mb-3 bg-white/10 text-white backdrop-blur-sm border border-white/20">
            About Wanderly
          </span>
          <h1 className="mb-3 text-4xl font-extrabold text-white md:text-5xl">
            We Turn Travel Dreams Into Memories
          </h1>
          <p className="mx-auto max-w-2xl text-navy-100">
            Wanderly was founded with a simple belief — that travel should be effortless, authentic, and unforgettable.
          </p>
        </div>
      </section>

      {/* Company story */}
      <section className="section-padding bg-white">
        <div className="container-w grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="badge mb-3 bg-accent-50 text-accent-600">Our Story</span>
            <h2 className="mb-4 text-3xl font-extrabold text-navy-800">
              From a Passion Project to a Trusted Travel Partner
            </h2>
            <p className="mb-4 leading-relaxed text-navy-500">
              Wanderly began as a small group of travel enthusiasts who wanted to share the beauty of
              Pakistan and the world with everyone. What started as weekend trips for friends grew
              into a full-fledged travel company serving thousands of travelers every year.
            </p>
            <p className="leading-relaxed text-navy-500">
              Today, we offer carefully curated tours across mountains, cities, and deserts — each
              one planned with the same passion and attention to detail that inspired our very first trip.
            </p>
          </div>
          <div className="animate-fade-up">
            <img
              src="https://images.pexels.com/photos/1619792/pexels-photo-1619792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Travelers enjoying a mountain landscape"
              loading="lazy"
              className="h-full w-full rounded-3xl object-cover shadow-card-hover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-navy-50">
        <div className="container-w grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="card p-8 animate-fade-up">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
              <Target size={28} />
            </div>
            <h3 className="mb-3 text-xl font-bold text-navy-800">Our Mission</h3>
            <p className="leading-relaxed text-navy-500">
              To make extraordinary travel accessible to everyone by crafting authentic, well-planned,
              and affordable journeys — while supporting local communities and preserving the destinations
              we love.
            </p>
          </div>
          <div className="card p-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-100 text-accent-600">
              <Eye size={28} />
            </div>
            <h3 className="mb-3 text-xl font-bold text-navy-800">Our Vision</h3>
            <p className="leading-relaxed text-navy-500">
              To become the most trusted travel company in the region — known for genuine experiences,
              exceptional service, and a positive impact on the places and people that make travel special.
            </p>
          </div>
        </div>
      </section>

      {/* Why travelers trust us */}
      <section className="section-padding bg-white">
        <div className="container-w">
          <SectionHeading
            eyebrow="Trust & Quality"
            title="Why Travelers Trust Us"
            subtitle="We have earned the trust of thousands of travelers through genuine care and consistent quality."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {trustFactors.map((f, i) => (
              <div
                key={f.title}
                className="card card-hover p-6 text-center animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-white">
                  <f.icon size={28} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy-800">{f.title}</h3>
                <p className="text-sm leading-relaxed text-navy-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding bg-navy-800">
        <div className="container-w">
          <SectionHeading
            eyebrow="By the Numbers"
            title="Our Journey in Numbers"
            subtitle="A snapshot of the impact we have made so far."
            className="[&_h2]:text-white [&_p]:text-navy-200"
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-accent-400 backdrop-blur-sm">
                  <s.icon size={30} />
                </div>
                <p className="text-3xl font-extrabold text-white md:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-navy-300">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
