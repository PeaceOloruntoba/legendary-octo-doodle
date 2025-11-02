import { useState } from 'react'
import { FiCamera, FiVideo, FiInstagram, FiMail, FiPhone, FiArrowUpRight } from 'react-icons/fi'
import { FaXTwitter, FaFacebook, FaWhatsapp } from 'react-icons/fa6'
import { toast } from 'sonner'
import { sendContact } from './lib/api'

function App() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in your name, email and message.')
      return
    }
    try {
      setLoading(true)
      await sendContact({ ...form })
      toast.success('Thanks! Your message has been sent.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err: any) {
      toast.error(err?.message || 'Failed to send. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 bg-neutral-950/80 border-b border-white/5">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">Beatrice Nkiruka</a>
          <nav className="hidden sm:flex gap-6 text-sm">
            <a href="#work" className="opacity-80 hover:opacity-100 transition">Work</a>
            <a href="#services" className="opacity-80 hover:opacity-100 transition">Services</a>
            <a href="#about" className="opacity-80 hover:opacity-100 transition">About</a>
            <a href="#contact" className="opacity-80 hover:opacity-100 transition">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white text-neutral-900 text-sm font-medium hover:shadow-lg transition">
            Book Now <FiArrowUpRight />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(255,255,255,0.12),transparent_70%)]" />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                Photographer & Visual Editor
              </h1>
              <p className="mt-4 text-neutral-300 max-w-prose">
                I capture emotion-rich stories through photography and craft cinematic visuals with professional photo and video editing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#work" className="px-4 py-2 rounded-md bg-white text-neutral-900 font-medium hover:shadow-lg transition">See Portfolio</a>
                <a href="#contact" className="px-4 py-2 rounded-md border border-white/20 hover:border-white/40 transition">Get a Quote</a>
              </div>
              <div className="mt-8 flex items-center gap-5 text-neutral-300">
                <span className="inline-flex items-center gap-2"><FiCamera /> Photography</span>
                <span className="inline-flex items-center gap-2"><FiVideo /> Video Editing</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-white/10 to-transparent ring-1 ring-white/10 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1516726817505-f5ed825624d8?q=80&w=1300&auto=format&fit=crop" alt="Hero" className="h-full w-full object-cover scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK / GALLERY */}
      <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl sm:text-3xl font-semibold">Selected Works</h2>
          <a href="#contact" className="text-sm opacity-80 hover:opacity-100">Request full portfolio</a>
        </div>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {[
            { kind: 'image', src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'video', src: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4', poster: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'video', src: 'https://samplelib.com/lib/preview/mp4/sample-10s.mp4', poster: 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop' },
            { kind: 'image', src: 'https://images.unsplash.com/photo-1520975603465-7c16cc9d4a3b?q=80&w=1200&auto=format&fit=crop' },
          ].map((item, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-xl ring-1 ring-white/10 bg-neutral-900/40 ${
                i % 5 === 0 ? 'col-span-2 row-span-2 hidden lg:block' : ''
              }`}
            >
              {item.kind === 'video' ? (
                <video
                  className="h-44 sm:h-56 lg:h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  src={item.src}
                  poster={(item as any).poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img
                  src={item.src}
                  alt={`work ${i + 1}`}
                  className="h-44 sm:h-56 lg:h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.5deg]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              <figcaption className="absolute left-0 bottom-0 p-3 text-xs sm:text-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition">
                Project {i + 1}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className="text-2xl sm:text-3xl font-semibold">Services</h2>
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            { icon: <FiCamera />, title: 'Portrait & Lifestyle', desc: 'Authentic portraits, branding, and lifestyle sessions.' },
            { icon: <FiVideo />, title: 'Video Editing', desc: 'Cinematic cuts, color grading, social-ready exports.' },
            { icon: <FiCamera />, title: 'Event Coverage', desc: 'Weddings, corporate events, concerts and more.' },
          ].map((s, i) => (
            <div key={i} className="p-5 rounded-xl bg-white/5 ring-1 ring-white/10 hover:ring-white/20 transition">
              <div className="text-xl opacity-90">{s.icon}</div>
              <h3 className="mt-3 font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-neutral-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden ring-1 ring-white/10">
            <img src="https://images.unsplash.com/photo-1516383607781-913a19294fd1?q=80&w=1300&auto=format&fit=crop" alt="About" className="w-full h-72 object-cover" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold">Hi, I’m Beatrice.</h2>
            <p className="mt-4 text-neutral-300">
              I help brands and individuals tell powerful stories. From pre-production to final edits, I work closely with clients to deliver timeless visuals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:hello@example.com" className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white text-neutral-900 text-sm">
                <FiMail /> Email
              </a>
              <a href="https://instagram.com/your-handle" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/20 text-sm">
                <FiInstagram /> Instagram
              </a>
              <a href="https://x.com/your-handle" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/20 text-sm">
                <FaXTwitter /> X
              </a>
              <a href="https://facebook.com/your-page" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/20 text-sm">
                <FaFacebook /> Facebook
              </a>
              <a href="https://wa.me/1234567890" target="_blank" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/20 text-sm">
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className="text-2xl sm:text-3xl font-semibold">Let’s work together</h2>
        <p className="mt-2 text-neutral-300 max-w-prose">Tell me about your project. I usually reply within 24 hours.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-6 rounded-xl bg-white/5 ring-1 ring-white/10">
            <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-sm mb-1">Name</label>
                <input className="w-full px-3 py-2 rounded-md bg-neutral-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm mb-1">Email</label>
                <input type="email" className="w-full px-3 py-2 rounded-md bg-neutral-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm mb-1">Subject</label>
                <input className="w-full px-3 py-2 rounded-md bg-neutral-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Project subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm mb-1">Message</label>
                <textarea rows={5} className="w-full px-3 py-2 rounded-md bg-neutral-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Tell me about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <div>
                <button disabled={loading} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-neutral-900 font-medium hover:shadow-lg disabled:opacity-50">
                  {loading ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          </div>
          <div className="p-6 rounded-xl bg-white/5 ring-1 ring-white/10 space-y-4">
            <div className="flex items-start gap-3">
              <FiMail className="mt-1" />
              <div>
                <div className="text-sm opacity-70">Email</div>
                <a href="mailto:hello@example.com" className="hover:underline">hello@example.com</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiPhone className="mt-1" />
              <div>
                <div className="text-sm opacity-70">Phone</div>
                <a href="tel:+1234567890" className="hover:underline">+1 (234) 567-890</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiInstagram className="mt-1" />
              <div>
                <div className="text-sm opacity-70">Instagram</div>
                <a target="_blank" href="https://instagram.com/your-handle" className="hover:underline">@your-handle</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaXTwitter className="mt-1" />
              <div>
                <div className="text-sm opacity-70">X</div>
                <a target="_blank" href="https://x.com/your-handle" className="hover:underline">@your-handle</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaFacebook className="mt-1" />
              <div>
                <div className="text-sm opacity-70">Facebook</div>
                <a target="_blank" href="https://facebook.com/your-page" className="hover:underline">facebook.com/your-page</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FaWhatsapp className="mt-1" />
              <div>
                <div className="text-sm opacity-70">WhatsApp</div>
                <a target="_blank" href="https://wa.me/1234567890" className="hover:underline">+1 (234) 567-890</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm opacity-70 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Beatrice Nkiruka</span>
          <span>Photography • Video • Editing</span>
        </div>
      </footer>
    </div>
  )
}

export default App
