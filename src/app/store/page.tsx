'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, ArrowRight, CheckCircle2, Bell, Download, BookOpen, Wrench, Rocket, Heart } from 'lucide-react'

import Reveal from '@/components/Reveal'
import Eyebrow from '@/components/Eyebrow'
import Backdrop from '@/components/Backdrop'
import { contact } from '@/content/site'

// DEXUS Lab app colors
const C = { navy: '#081225', navyLight: '#1E3A5F', soft: '#64748B', surface: '#F1F5F9', border: '#E2E8F0', blue: '#2563EB', page: '#F4F6F9' }

const books = [
  { title: 'Robotique Moderne', sub: 'Complete Robotics Guide · French', price: '$9.99', tag: 'Available', img: '/representation.png', real: true },
  { title: 'Arduino Mastery', sub: 'Fundamentals & Projects', price: '$19.99', tag: 'Coming 2027', img: '/arduino-cover.png', real: false },
  { title: 'ESP32 In Action', sub: 'Advanced IoT Guide', price: '$19.99', tag: 'Coming 2027', img: '/esp32-cover.png', real: false },
  { title: 'Drone Technology', sub: 'Build & Program Drones', price: '$24.99', tag: 'Coming 2027', img: '/drone-cover.png', real: false },
  { title: 'AI & ML Guide', sub: 'Machine Learning Basics', price: '$19.99', tag: 'Coming 2027', img: '/ai-ml-cover.png', real: false },
  { title: 'Python for Engineers', sub: 'Zero to Automation', price: '$14.99', tag: 'Coming 2027', img: '/python-cover.png', real: false },
]

const chapters = [
  'Introduction to Robotics',
  'Arduino Fundamentals',
  'ESP32 — WiFi & Bluetooth',
  'Sensors & Actuators',
  'C/C++ Programming',
  'Artificial Intelligence',
  'Drones & Autonomous Vehicles',
  'Wireless Communication',
  'Guided Hands-on Projects',
  'Resources & Next Steps',
]

const features = [
  'Arduino & ESP32 programming',
  'Sensors, motors & electronics',
  'AI & machine learning for robotics',
  'Drones & autonomous vehicles',
  'Step-by-step practical projects',
]

export default function StorePage() {
  const [buying, setBuying] = useState(false)

  /* Checkout behaviour is unchanged from the original implementation. */
  async function handleBuy() {
    setBuying(true)
    try {
      const res = await fetch('/api/checkout', { method: 'POST' })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else alert('Payment system is being configured. Please check back soon or contact support@dexatomes.com')
    } catch {
      alert('Something went wrong. Please try again.')
    } finally {
      setBuying(false)
    }
  }

  return (
    <>
      {/* Masthead */}
      <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 grid-tex overflow-hidden">
        <div className="absolute inset-0 hero-bg z-0" />
        <Backdrop src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1800&h=1000&fit=crop" opacity={0.26} position="50% 50%" priority />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10">
          <Reveal>
            <Eyebrow num="01" label="Bookstore" className="mb-12" />
          </Reveal>
          <Reveal delay={90}>
            <h1 className="display text-[var(--ink)] text-[clamp(2.5rem,6.5vw,5rem)] max-w-[14ch]">
              Engineering <span className="text-[var(--blue)]">Library</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="text-[var(--muted)] text-[17px] leading-[1.85] mt-8 max-w-lg">
              Ebooks and guides written by an engineer, for builders. Pair them with the DEXUS Lab courses and the parts kits.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured title */}
      <section className="py-16 lg:py-20" style={{ background: C.page }}>
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
          <Reveal>
            <div className="bg-white rounded-[24px] border shadow-[0_4px_16px_rgba(14,31,61,0.08)] grid lg:grid-cols-12 gap-10 lg:gap-14 p-6 sm:p-10" style={{ borderColor: C.border }}>
              <div className="lg:col-span-5 rounded-[18px] flex items-center justify-center p-8 sm:p-12" style={{ background: C.surface }}>
                <div className="relative w-full max-w-[340px] aspect-[2/3] rounded-[6px] overflow-hidden shadow-[0_30px_60px_-24px_rgba(8,18,37,.55)]">
                  <Image src="/representation.png" alt="Robotique Moderne — Guide Complet pour Débutants" fill sizes="(max-width: 1024px) 90vw, 30vw" className="object-cover" priority />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[11px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full" style={{ color: '#15803D', background: '#F0FDF4' }}>Available now · eBook</span>
                  <div className="flex items-center rounded-full p-0.5" style={{ background: C.surface }}>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full text-white" style={{ background: C.blue }}>FR</span>
                    <span className="text-[11px] font-bold px-3 py-1 cursor-not-allowed" style={{ color: C.soft }} title="English version coming soon">EN</span>
                  </div>
                  <span className="text-[12px] italic" style={{ color: C.soft }}>English version coming soon</span>
                </div>

                <h2 className="display text-[clamp(2rem,4vw,3.2rem)] mt-6" style={{ color: C.navy }}>Robotique Moderne</h2>
                <p className="text-[16px] italic mt-1" style={{ color: C.navyLight }}>Guide Complet pour Débutants</p>
                <p className="text-[12.5px] mt-2" style={{ color: C.soft }}>By Jean-Claude J. Desulme · Dex Atomes LLC</p>

                <p className="text-[15.5px] leading-[1.8] mt-6 max-w-xl" style={{ color: C.navyLight }}>
                  The practical guide to robotics, Arduino, ESP32, sensors, AI, drones, and real-world projects. Written in French
                  for beginners and future engineers. From theory to practice — learn, understand, and build your own robots.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7">
                  {[[BookOpen, '129 pages'], [Wrench, '10 chapters'], [Rocket, 'Hands-on projects'], [Heart, 'Fully illustrated']].map(([I, t]: any) => (
                    <div key={t} className="rounded-[14px] px-3 py-3 flex items-center gap-2 text-[13px] font-semibold" style={{ background: C.surface, color: C.navy }}>
                      <I size={15} color={C.blue} /> {t}
                    </div>
                  ))}
                </div>

                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mt-7">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-[14px]" style={{ color: C.navyLight }}>
                      <CheckCircle2 size={15} color="#22C55E" className="shrink-0" /> {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-6 flex-wrap mt-9">
                  <span className="text-[34px] font-bold tracking-[-0.02em]" style={{ color: C.navy }}>$9.99</span>
                  <button onClick={handleBuy} disabled={buying}
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-[14px] text-white text-[15px] font-semibold shadow-[0_10px_24px_-10px_rgba(37,99,235,.8)] hover:brightness-110 disabled:opacity-50"
                    style={{ background: C.blue }}>
                    <ShoppingCart size={16} />
                    {buying ? 'Processing...' : 'Buy eBook — $9.99'}
                    <ArrowRight size={15} />
                  </button>
                </div>
                <p className="text-[12.5px] mt-3" style={{ color: C.soft }}>Instant download after payment · Secure checkout</p>

                {/* Table of contents */}
                <div className="mt-9 rounded-[18px] p-5 sm:p-6" style={{ background: C.surface }}>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: C.blue }}>Table of contents</p>
                  <div className="grid sm:grid-cols-2 gap-x-8 mt-3">
                    {chapters.map((ch, i) => (
                      <div key={ch} className="flex items-baseline gap-3 py-2.5 border-b last:border-b-0" style={{ borderColor: C.border }}>
                        <span className="text-[12px] font-bold w-6" style={{ color: C.blue }}>{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-[14px]" style={{ color: C.navy }}>{ch}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Full catalogue */}
          <div className="flex flex-wrap items-end justify-between gap-4 mt-20">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: C.blue }}>All books</p>
              <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)] mt-2" style={{ color: C.navy }}>The DexAtomes library</h2>
            </div>
            <Link href="/parts" className="inline-flex items-center gap-2 text-[14px] font-semibold" style={{ color: C.blue }}>
              <Wrench size={15} /> Get the parts used in the books <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {books.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 70}>
                <article className="bg-white rounded-[20px] border shadow-[0_4px_16px_rgba(14,31,61,0.08)] p-5 h-full flex flex-col transition-transform hover:-translate-y-1" style={{ borderColor: C.border }}>
                  <div className="rounded-[14px] flex items-center justify-center py-8" style={{ background: C.surface }}>
                    <div className="relative w-[58%] aspect-[3/4] rounded-[4px] overflow-hidden shadow-[0_20px_36px_-16px_rgba(8,18,37,.55)]">
                      <Image src={b.img} alt={b.title} fill sizes="(max-width: 640px) 60vw, 20vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-5">
                    {b.real
                      ? <span className="text-[10.5px] font-bold tracking-[0.06em] uppercase px-2.5 py-1 rounded-full" style={{ color: '#15803D', background: '#F0FDF4' }}>Available now</span>
                      : <span className="text-[10.5px] font-bold tracking-[0.06em] uppercase px-2.5 py-1 rounded-full" style={{ color: '#B45309', background: '#FFFBEB' }}>{b.tag}</span>}
                    <span className="text-[18px] font-bold" style={{ color: C.navy }}>{b.price}</span>
                  </div>
                  <p className="text-[17px] font-bold mt-3" style={{ color: C.navy }}>{b.title}</p>
                  <p className="text-[13px] mt-1 flex-1" style={{ color: C.soft }}>{b.sub}</p>
                  {b.real ? (
                    <button onClick={handleBuy} disabled={buying}
                      className="mt-5 h-11 rounded-[12px] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:brightness-110 disabled:opacity-50"
                      style={{ background: C.blue }}>
                      <Download size={15} /> Buy eBook
                    </button>
                  ) : (
                    <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`Notify me — ${b.title}`)}`}
                      className="mt-5 h-11 rounded-[12px] text-[14px] font-semibold inline-flex items-center justify-center gap-2 border hover:bg-[#F8FAFC]"
                      style={{ borderColor: C.border, color: C.navy }}>
                      <Bell size={15} /> Notify me when it&apos;s out
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-14">
            <Link href="/contact" className="inline-flex items-center h-11 px-5 rounded-[12px] text-[14px] font-semibold border bg-white" style={{ borderColor: C.border, color: C.navy }}>Ask a question</Link>
            <Link href="/" className="inline-flex items-center h-11 px-5 rounded-[12px] text-[14px] font-semibold border bg-white" style={{ borderColor: C.border, color: C.navy }}>Back home</Link>
          </div>
        </div>
      </section>
    </>
  )
}
