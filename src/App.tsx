/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  Clock, 
  MapPin, 
  Mail, 
  Droplets, 
  Flame, 
  Wrench, 
  ShieldCheck, 
  Star, 
  ChevronRight, 
  MessageSquare,
  Mountain,
  CheckCircle2,
  Menu,
  X,
  PhoneCall
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Business Details
const BUSINESS = {
  name: "BluePeak Plumbing",
  phone: "0121 817 4426",
  email: "info@bluepeakplumbing.co.uk",
  areas: ["Birmingham", "Solihull", "Smethwick", "West Bromwich"],
  hours: "24/7 Emergency Service"
};

const SERVICES = [
  {
    id: 'emergency',
    title: 'Emergency Plumbing',
    description: 'Rapid response for pipe bursts, flooding, and urgent repairs. Available 24/7.',
    icon: <PhoneCall className="w-8 h-8 text-blue-600" />,
    features: ['30-60 min arrival', 'No call-out fee', 'All repairs guaranteed']
  },
  {
    id: 'leak',
    title: 'Leak Detection & Repair',
    description: 'Expert leak finding using non-destructive technology and immediate fixes.',
    icon: <Droplets className="w-8 h-8 text-blue-600" />,
    features: ['Thermal imaging', 'Pipe relining', 'Minimal disruption']
  },
  {
    id: 'drain',
    title: 'Drain Cleaning',
    description: 'High-pressure water jetting and CCTV surveys to clear any blockage.',
    icon: <Wrench className="w-8 h-8 text-blue-600" />,
    features: ['Sewer cleaning', 'Unblocking sinks/toilets', 'Root removal']
  },
  {
    id: 'boiler',
    title: 'Boiler & Heating',
    description: 'Gas Safe registered engineers for installs, services, and breakdowns.',
    icon: <Flame className="w-8 h-8 text-blue-600" />,
    features: ['New installations', 'Annual servicing', 'Power flushing']
  }
];

const REVIEWS = [
  { name: "Sarah J.", location: "Solihull", text: "Amazing service! They arrived within 45 minutes for a burst pipe middle of the night.", rating: 5 },
  { name: "Mark T.", location: "Birmingham", text: "Quick boiler fix and very reasonably priced. Highly recommend BluePeak.", rating: 5 },
  { name: "Elena R.", location: "Harborne", text: "Professional and clean. They fixed a leak that two other plumbers couldn't find.", rating: 5 }
];

const FAQS = [
  { q: "Do you charge a call-out fee?", a: "No, we offer free quotes and do not charge a call-out fee for any of our services." },
  { q: "Are you Gas Safe registered?", a: "Yes, all our heating engineers are fully Gas Safe registered and insured." },
  { q: "How quickly can you attend an emergency?", a: "We aim to be with you in Birmingham and surrounding areas within 30 to 60 minutes." },
  { q: "Which areas do you cover?", a: "We cover all of Birmingham, Solihull, Smethwick, West Bromwich, and the West Midlands." }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header 
        id="main-header"
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${!isScrolled ? 'text-white' : 'text-blue-900'}`}>
              BluePeak<span className="text-blue-500">Plumbing</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'Reviews', 'FAQ', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                  !isScrolled ? 'text-white/90' : 'text-neutral-600'
                }`}
              >
                {item}
              </a>
            ))}
            <a 
              href={`tel:${BUSINESS.phone.replace(/ /g, '')}`}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
          </nav>

          <button 
            className={`md:hidden p-2 rounded-lg ${!isScrolled ? 'text-white' : 'text-neutral-900'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {['Services', 'Reviews', 'FAQ', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-neutral-900 border-b border-neutral-100 pb-2"
                >
                  {item}
                </a>
              ))}
              <div className="mt-8 space-y-4">
                <a 
                  href={`tel:${BUSINESS.phone.replace(/ /g, '')}`}
                  className="flex items-center gap-4 bg-blue-600 text-white p-4 rounded-2xl justify-center font-bold"
                >
                  <Phone /> Call Now
                </a>
                <p className="text-center text-neutral-500 text-sm">{BUSINESS.hours}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-neutral-900">
          <img 
            src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=2000" 
            alt="Professional Plumbing Service" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-900/40 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6 w-full py-20">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-blue-100 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                {BUSINESS.hours}
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                Plumbing Problems <br/>
                <span className="text-blue-400 font-medium italic serif">Solved 24/7.</span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
                Birmingham's most reliable local plumbers. No call-out fees, rapid response, and expert repairs for your home or business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`tel:${BUSINESS.phone.replace(/ /g, '')}`}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/30"
                >
                  <PhoneCall className="w-5 h-5" />
                  Request Emergency Repair
                </a>
                <a 
                  href="#contact"
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3"
                >
                  Book Online
                </a>
              </div>
              
              <div className="mt-12 grid grid-cols-3 gap-6">
                {[ 
                  { label: "Response", val: "30-60m" },
                  { label: "Rating", val: "4.9/5" },
                  { label: "Experience", val: "15Y+" }
                ].map((stat, i) => (
                  <div key={i} className="border-l border-white/20 pl-4">
                    <div className="text-white text-xl font-bold">{stat.val}</div>
                    <div className="text-white/40 text-xs uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Areas & Trust */}
        <section className="py-12 bg-white border-b border-neutral-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
              <span className="text-sm font-semibold text-neutral-500 uppercase tracking-widest">Proudly Serving:</span>
              {BUSINESS.areas.map(area => (
                <div key={area} className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="font-bold text-neutral-700">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-neutral-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
              <p className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight mb-6">
                Professional Plumbing Solutions
              </p>
              <p className="text-lg text-neutral-600">
                From emergency fixes to full heating installations, we handle every job with precision and care.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 flex flex-col h-full"
                >
                  <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-neutral-600 mb-6 text-sm flex-grow leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm font-medium text-neutral-700">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Indicators / Reviews */}
        <section id="reviews" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Client Feedback</h2>
                <p className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight mb-8">
                  Trust is Earned <br/>
                  <span className="text-neutral-400">One Job at a Time.</span>
                </p>
                <p className="text-lg text-neutral-600 mb-10 leading-relaxed">
                  Join hundreds of satisfied homeowners across Birmingham who rely on BluePeak for their plumbing and heating needs.
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-neutral-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Avatar" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-xl font-bold">4.9/5 Stars</div>
                    <div className="text-sm text-neutral-500">Based on 350+ reviews</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {REVIEWS.map((review, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100"
                  >
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-lg font-medium text-neutral-800 mb-6 italic">"{review.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="font-bold">{review.name}</div>
                      <div className="w-1 h-1 rounded-full bg-neutral-300" />
                      <div className="text-sm text-neutral-500">{review.location}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10">
                <ShieldCheck className="w-12 h-12 text-blue-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Guaranteed Work</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  We stand by our repairs. All our work is fully insured and comes with a 12-month satisfaction guarantee.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10">
                <Clock className="w-12 h-12 text-blue-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Fast Local Response</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  Being based locally in Birmingham means we're never far away. Typical arrival is under 1 hour.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10">
                <MessageSquare className="w-12 h-12 text-blue-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Upfront Pricing</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  No hidden fees or surprise costs. We provide clear, fixed-price quotes before any work begins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Common Questions</h2>
              <p className="text-4xl font-extrabold text-neutral-900 tracking-tight">
                Frequently Asked
              </p>
            </div>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <details key={idx} className="group bg-neutral-50 rounded-2xl border border-neutral-100 overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="font-bold text-lg">{faq.q}</span>
                    <ChevronRight className="w-5 h-5 text-neutral-400 transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="p-6 pt-0 text-neutral-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact form */}
        <section id="contact" className="py-24 bg-neutral-950 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-xs font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">Get in Touch</h2>
                <p className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
                  Available Whenever <br/>
                  <span className="text-blue-500 italic serif">You Need Us.</span>
                </p>
                <div className="space-y-8 mt-12">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Call Now</div>
                      <div className="text-2xl font-bold">{BUSINESS.phone}</div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Email Us</div>
                      <div className="text-2xl font-bold">{BUSINESS.email}</div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Located In</div>
                      <div className="text-2xl font-bold">Birmingham, West Midlands</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] p-8 md:p-12 text-neutral-900 shadow-2xl">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Full Name</label>
                      <input type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-neutral-50 rounded-xl border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Phone</label>
                      <input type="tel" placeholder="01234 567 890" className="w-full px-5 py-4 bg-neutral-50 rounded-xl border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Postcode</label>
                    <input type="text" placeholder="B1 1AA" className="w-full px-5 py-4 bg-neutral-50 rounded-xl border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Message</label>
                    <textarea rows={4} placeholder="Describe your plumbing issue..." className="w-full px-5 py-4 bg-neutral-50 rounded-xl border border-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium" />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]">
                    Send Request
                  </button>
                  <p className="text-center text-neutral-400 text-xs">
                    By submitting, you agree to our terms and privacy policy. 
                    <br/> We aim to respond within 15 minutes.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-50 py-12 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1 rounded">
                  <Mountain className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-blue-900">
                  BluePeak<span className="text-blue-500">Plumbing</span>
                </span>
              </div>
              <p className="text-neutral-500 mb-6 max-w-sm">
                The most reliable 24/7 plumbing service in the West Midlands. Expertly serving residential and commercial properties with a focus on speed and quality.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Explore</h4>
              <ul className="space-y-4 text-neutral-500 font-medium">
                <li><a href="#services" className="hover:text-blue-600">Services</a></li>
                <li><a href="#reviews" className="hover:text-blue-600">Reviews</a></li>
                <li><a href="#faq" className="hover:text-blue-600">FAQ</a></li>
                <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Service Areas</h4>
              <ul className="space-y-4 text-neutral-500 font-medium">
                {BUSINESS.areas.map(a => <li key={a} className="flex items-center gap-2"><MapPin className="w-3 h-3" /> {a}</li>)}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-400 text-sm">
            <div>© 2024 {BUSINESS.name}. All rights reserved. Registered in England & Wales.</div>
            <div className="flex gap-8">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Call Button (Mobile) */}
      <a 
        href={`tel:${BUSINESS.phone.replace(/ /g, '')}`}
        className="fixed bottom-6 right-6 md:hidden z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl animate-bounce hover:animate-none scale-110"
      >
        <Phone className="w-7 h-7" />
      </a>
    </div>
  );
}
