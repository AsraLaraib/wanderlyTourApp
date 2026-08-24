// Contact page — contact info cards + a validated contact form.
import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, User, MessageSquare } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, title: 'Visit Us', value: '123 Adventure Plaza, Islamabad, Pakistan' },
  { icon: Phone, title: 'Call Us', value: '+92 51 1234 5678' },
  { icon: Mail, title: 'Email Us', value: 'hello@wanderly.com' },
  { icon: Clock, title: 'Working Hours', value: 'Mon – Sat: 9am – 8pm' },
];

export default function Contact() {
  // Controlled form state — every input is tied to a state variable
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
  };

  // Validate all required fields before showing the success message
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!form.message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (form.message.trim().length < 10) {
      errs.message = 'Message should be at least 10 characters.';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <div className="pt-16 md:pt-20">
      {/* Page header */}
      <section className="relative overflow-hidden bg-navy-800 py-16 md:py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/18370086/pexels-photo-18370086.jpeg?auto=compress&cs=tinysrgb&h=800&w=1920"
            alt="Bosphorus bridge at sunset"
            className="h-full w-full object-cover opacity-30"
          />
        </div>
        <div className="container-w relative z-10 text-center">
          <span className="badge mb-3 bg-white/10 text-white backdrop-blur-sm border border-white/20">
            <Mail size={14} /> Get in Touch
          </span>
          <h1 className="mb-3 text-4xl font-extrabold text-white md:text-5xl">
            We Would Love to Hear From You
          </h1>
          <p className="mx-auto max-w-2xl text-navy-100">
            Have a question, need a custom itinerary, or want to share feedback? Our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="section-padding bg-white">
        <div className="container-w">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((c, i) => (
              <div
                key={c.title}
                className="card card-hover p-6 text-center animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <c.icon size={26} />
                </div>
                <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-navy-700">{c.title}</h3>
                <p className="text-sm text-navy-500">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="section-padding bg-navy-50">
        <div className="container-w">
          <div className="mx-auto max-w-3xl">
            <div className="card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Left info panel */}
                <div className="bg-navy-800 p-8 text-white lg:col-span-2">
                  <h2 className="mb-3 text-2xl font-extrabold">Let's Talk</h2>
                  <p className="mb-6 text-sm leading-relaxed text-navy-200">
                    Whether you are planning your first trip or your fiftieth, our travel experts
                    are ready to help you craft the perfect journey.
                  </p>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-accent-400" />
                      <span>+92 51 1234 5678</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail size={18} className="text-accent-400" />
                      <span>hello@wanderly.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-accent-400" />
                      <span>Islamabad, Pakistan</span>
                    </div>
                  </div>
                </div>

                {/* Form panel */}
                <div className="p-8 lg:col-span-3">
                  {submitted ? (
                    <div className="flex h-full flex-col items-center justify-center py-8 text-center animate-scale-in">
                      <CheckCircle2 size={64} className="mb-4 text-green-500" />
                      <h3 className="mb-2 text-xl font-bold text-navy-800">Message Sent!</h3>
                      <p className="text-navy-500">
                        Thank you for reaching out. We will get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Name */}
                      <div className="flex flex-col gap-1">
                        <label htmlFor="c-name" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                          <User size={14} /> Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          className="input-field"
                        />
                        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1">
                        <label htmlFor="c-email" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                          <Mail size={14} /> Email *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className="input-field"
                        />
                        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                      </div>

                      {/* Phone (optional) */}
                      <div className="flex flex-col gap-1">
                        <label htmlFor="c-phone" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                          <Phone size={14} /> Phone
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="input-field"
                        />
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1">
                        <label htmlFor="c-subject" className="text-sm font-semibold text-navy-600">
                          Subject *
                        </label>
                        <input
                          id="c-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => updateField('subject', e.target.value)}
                          className="input-field"
                        />
                        {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}
                      </div>

                      {/* Message — full width */}
                      <div className="flex flex-col gap-1 sm:col-span-2">
                        <label htmlFor="c-msg" className="flex items-center gap-1 text-sm font-semibold text-navy-600">
                          <MessageSquare size={14} /> Message *
                        </label>
                        <textarea
                          id="c-msg"
                          rows={5}
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          className="input-field resize-none"
                          placeholder="Tell us about your travel plans..."
                        />
                        {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
                      </div>

                      {/* Submit */}
                      <div className="sm:col-span-2">
                        <button type="submit" className="btn-primary !w-full">
                          <Send size={18} />
                          Send Message
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
