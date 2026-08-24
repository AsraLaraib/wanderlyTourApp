// Hero — the large landing section on the Home page.
// Contains the heading, subtitle, CTA buttons, and the SearchBar panel.
import { useNavigate } from 'react-router-dom';
import { Compass, PlaneTakeoff } from 'lucide-react';
import SearchBar from './SearchBar';
import Button from './Button';
import { useBooking } from './BookingContext';

export default function Hero() {
  const navigate = useNavigate();
  const { openBooking } = useBooking();

  // The search bar calls this with the user's query; we navigate to the
  // Destinations page and pass the destination text as a URL search param.
  const handleSearch = ({ destination }) => {
    const params = new URLSearchParams();
    if (destination) params.set('q', destination);
    navigate(`/destinations${params.toString() ? `?${params}` : ''}`);
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background image with gradient overlay for text readability */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/15916728/pexels-photo-15916728.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="A breathtaking view of Hunza Valley with snow-capped mountains"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/50 to-navy-900/70" />
      </div>

      {/* Hero content */}
      <div className="container-w relative z-10 w-full pt-24 pb-10">
        <div className="max-w-3xl">
          <span className="badge mb-4 bg-white/10 text-white backdrop-blur-sm border border-white/20">
            <Compass size={14} /> Explore the world with Wanderly
          </span>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight text-white text-balance sm:text-5xl md:text-6xl">
            Discover Your Next Adventure
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-navy-100 text-balance">
            Explore breathtaking destinations, unforgettable experiences and carefully
            planned tours around the world.
          </p>

          {/* CTA buttons */}
          <div className="mb-10 flex flex-wrap gap-3">
            <Button as="link" to="/destinations" variant="primary">
              <Compass size={18} />
              Explore Destinations
            </Button>
            <Button variant="ghost" onClick={() => openBooking()}>
              <PlaneTakeoff size={18} />
              Book a Tour
            </Button>
          </div>
        </div>

        {/* Search panel */}
        <div className="max-w-5xl">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>
    </section>
  );
}
