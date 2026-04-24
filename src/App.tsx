import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

type Feature = { title: string; description: string; icon: string };
type Plan = { name: string; price: string; description: string; benefits: string[]; highlight?: boolean };
type Testimonial = { name: string; role: string; quote: string; avatar: string };
type Faq = { question: string; answer: string };

const navLinks = [
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const features: Feature[] = [
  {
    title: 'Blazing-fast UX',
    description: 'Performance-first animations, instant interactions, and intuitive flows for every user.',
    icon: '⚡',
  },
  {
    title: 'Intelligent analytics',
    description: 'Track user behavior, conversions, and growth with a modern dashboard experience.',
    icon: '📊',
  },
  {
    title: 'Cloud-ready workflow',
    description: 'Deploy with confidence using scalable infrastructure and flexible integration options.',
    icon: '☁️',
  },
  {
    title: 'Secure by default',
    description: 'Built-in privacy and encryption measures so your data stays protected.',
    icon: '🔒',
  },
];

const plans: Plan[] = [
  {
    name: 'Basic',
    price: '$19',
    description: 'A starter plan for landing pages and small teams.',
    benefits: ['Unlimited access', 'Basic analytics', 'Email support'],
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'Perfect for growing teams that need more power and automation.',
    benefits: ['Advanced analytics', 'Team collaboration', 'Priority support'],
    highlight: true,
  },
  {
    name: 'Premium',
    price: '$99',
    description: 'For enterprises that need premium support and custom workflows.',
    benefits: ['Dedicated success manager', 'Custom integrations', 'SLA uptime'],
  },
];

const testimonials: Testimonial[] = [
  {
    name: 'Mia Chen',
    role: 'Head of Product',
    quote: 'CoreWeb transformed our onboarding flow and increased conversions by 42%.',
    avatar: 'MC',
  },
  {
    name: 'James Walker',
    role: 'Founder',
    quote: 'The build quality is exceptional — polished motion, fast loading, and a beautiful UI.',
    avatar: 'JW',
  },
  {
    name: 'Sara Patel',
    role: 'Marketing Lead',
    quote: 'We launched in record time and our clients love the responsive experience.',
    avatar: 'SP',
  },
];

const faqs: Faq[] = [
  {
    question: 'Can I switch plans later?',
    answer: 'Yes — upgrade or downgrade anytime without losing your settings or data.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Absolutely. You can test the full experience free for 14 days with no credit card required.',
  },
  {
    question: 'What payment methods are supported?',
    answer: 'We support credit cards, ACH, and major payment providers for international billing.',
  },
];

const socialLinks = [
  { label: 'Twitter', href: '#', icon: '🐦' },
  { label: 'LinkedIn', href: '#', icon: '💼' },
  { label: 'Github', href: '#', icon: '🌐' },
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  const [dark, setDark] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('coreweb-theme');
    const initialDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(initialDark);
    setLoaded(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('coreweb-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = () => {
    const nextErrors = { name: '', email: '', message: '' };
    if (!form.name.trim()) nextErrors.name = 'Your name is required.';
    if (!form.email.trim()) nextErrors.email = 'Valid email is required.';
    else if (!emailRegex.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.message.trim()) nextErrors.message = 'Please share your message.';
    setErrors(nextErrors);
    return Object.values(nextErrors).every((value) => !value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  const featureCards = useMemo(
    () => features.map((feature) => feature),
    [],
  );

  if (!loaded) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-950 text-slate-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          className="h-16 w-16 rounded-full border-4 border-slate-100/20 border-t-sky-400"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button className="text-xl font-semibold tracking-tight" onClick={() => handleScroll('hero')}>
            CoreWeb
          </button>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                onClick={() => handleScroll(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              aria-label="Toggle dark mode"
            >
              {dark ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden pb-24">
        <div className="absolute inset-x-0 top-0 h-72 bg-hero-gradient opacity-80 blur-3xl" />
        <section id="hero" className="relative mx-auto max-w-7xl px-6 pt-14 sm:pt-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700 dark:bg-sky-900/20 dark:text-sky-200">
                Launch-ready SaaS landing page
              </span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Build trust faster with a polished web presence.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                A responsive React + Tailwind landing page with premium motion, dark mode support, pricing plans, and form validation.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => handleScroll('pricing')}
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  View pricing
                </button>
                <button
                  onClick={() => handleScroll('contact')}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Contact sales
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {['Revenue growth', 'Team collaboration', 'Secure data', 'Faster launch'].map((item) => (
                  <div key={item} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[1.75rem] border border-slate-200/80 bg-slate-950 p-6 text-white shadow-xl dark:border-slate-700">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Featured launch metrics</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900/90 p-5">
                    <p className="text-3xl font-bold">32%</p>
                    <p className="mt-1 text-sm text-slate-400">Avg conversion boost</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/90 p-5">
                    <p className="text-3xl font-bold">1.8s</p>
                    <p className="mt-1 text-sm text-slate-400">Time to first interaction</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="mx-auto mt-24 max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-500">What you get</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Everything you need to launch faster.</h2>
            <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-300">
              Crafted to deliver live experiences with fast performance, exceptional accessibility, and premium motion.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureCards.map((feature) => (
              <motion.article
                key={feature.title}
                whileHover={{ y: -6 }}
                className="rounded-[1.75rem] border border-slate-200/80 bg-white p-7 shadow-soft transition dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-2xl dark:bg-sky-900/20">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-400">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto mt-24 max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Pricing plans</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Modern plans for every stage.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <motion.div
                key={plan.name}
                whileHover={{ y: -8 }}
                className={`rounded-[2rem] border p-8 shadow-soft transition ${plan.highlight ? 'border-sky-300 bg-sky-50 dark:border-sky-500/40 dark:bg-slate-900' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950'}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold">{plan.name}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{plan.description}</p>
                  </div>
                  {plan.highlight && <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700 dark:bg-sky-900/20 dark:text-sky-200">Popular</span>}
                </div>
                <p className="mt-8 text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{plan.price}</p>
                <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  {plan.benefits.map((benefit) => (
                    <p key={benefit} className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-sky-600 dark:bg-slate-800 dark:text-sky-400">✓</span>
                      {benefit}
                    </p>
                  ))}
                </div>
                <button className={`mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold transition ${plan.highlight ? 'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200' : 'border border-slate-300 bg-white text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'}`}>
                  Choose {plan.name}
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="mx-auto mt-24 max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Customer stories</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Loved by teams across every industry.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <motion.article
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-lg font-bold text-sky-700 dark:bg-sky-900/20 dark:text-sky-200">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{review.role}</p>
                  </div>
                </div>
                <p className="mt-6 text-slate-600 dark:text-slate-300">“{review.quote}”</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto mt-24 max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">FAQ</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Got questions? We’ve got answers.</h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => {
              const open = activeFaq === index;
              return (
                <div key={faq.question} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-soft transition dark:border-slate-800 dark:bg-slate-900">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                    onClick={() => setActiveFaq(open ? null : index)}
                  >
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{faq.question}</span>
                    <span className="text-2xl text-slate-400">{open ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-6 pb-6 text-slate-600 dark:text-slate-300"
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section id="contact" className="mx-auto mt-24 max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Contact</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Ready to start your next project?</h2>
              <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
                Send us a note and our team will follow up with an optimized launch plan and tailored pricing.
              </p>
              <div className="mt-10 grid gap-4">
                <div className="rounded-3xl bg-slate-100 p-6 dark:bg-slate-900">
                  <p className="font-semibold">Fast response</p>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">We respond to all sales inquiries within one business day.</p>
                </div>
                <div className="rounded-3xl bg-slate-100 p-6 dark:bg-slate-900">
                  <p className="font-semibold">Secure service</p>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">Your message is encrypted and never shared outside our team.</p>
                </div>
              </div>
            </div>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900"
              noValidate
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Name</label>
                  <input
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    placeholder="Jane Doe"
                  />
                  {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    placeholder="hello@company.com"
                  />
                  {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    rows={5}
                    placeholder="Tell us about your project"
                  />
                  {errors.message && <p className="mt-2 text-sm text-rose-500">{errors.message}</p>}
                </div>
                <button className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
                  Send message
                </button>
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="rounded-3xl bg-emerald-100 p-4 text-sm text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200"
                    >
                      Thanks! Your message has been sent.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 bg-white/90 py-10 dark:border-slate-800/70 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-lg font-semibold">CoreWeb</p>
            <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">A modern landing page crafted for builders who need speed, clarity, and refined design.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <a href="#" className="transition hover:text-slate-900 dark:hover:text-white">Privacy</a>
            <a href="#" className="transition hover:text-slate-900 dark:hover:text-white">Terms</a>
            <a href="#" className="transition hover:text-slate-900 dark:hover:text-white">Support</a>
          </div>
          <div className="flex items-center gap-3 text-xl">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} aria-label={social.label} className="transition hover:opacity-80">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
