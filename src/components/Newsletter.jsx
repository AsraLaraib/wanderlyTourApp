// Newsletter — email subscription section with client-side validation.
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic email regex validation
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSuccess(true);
    setEmail('');
    // Hide the success message after a few seconds
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section className="section-padding bg-navy-800">
      <div className="container-w">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-3 text-3xl font-extrabold text-white md:text-4xl">
            Never Miss an Adventure
          </h2>
          <p className="mb-8 text-navy-200">
            Subscribe to our newsletter for exclusive deals, travel tips, and early access to new tours.
          </p>

          {/* Success message */}
          {success ? (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-green-500/20 px-6 py-4 text-green-300 animate-scale-in">
              <CheckCircle2 size={20} />
              <span className="font-semibold">Thank you for subscribing! Check your inbox for confirmation.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="flex-1 text-left">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="Enter your email address"
                  className="input-field !bg-white"
                  aria-invalid={!!error}
                />
                {error && <p className="mt-1 text-sm text-accent-300">{error}</p>}
              </div>
              <button type="submit" className="btn-primary shrink-0">
                <Send size={18} />
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
