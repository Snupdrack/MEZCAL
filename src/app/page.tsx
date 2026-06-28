'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  MessageCircle, Phone, MapPin, ChevronDown,
  Leaf, Flame, Droplets, Wind, GlassWater,
  ArrowUp, Menu, X, Package, Droplet,
} from 'lucide-react'

/* ── WhatsApp ── */
const WA1 = '529512012826'
const WA2 = '529516510457'

function wa(num: string, product?: string) {
  const msg = product
    ? encodeURIComponent(`¡Hola! Me interesa el ${product}. ¿Podrían darme más información y precios?`)
    : encodeURIComponent('¡Hola! Me interesa sus productos de mezcal. ¿Podrían darme más información y precios?')
  window.open(`https://wa.me/${num}?text=${msg}`, '_blank')
}

/* ── Products ── */
const EMBOTELLADOS = [
  {
    id: 1,
    name: 'Mezcal Francisco Ruiz Joven',
    subtitle: 'Embotellado Artesanal · 750 ml',
    description: 'Elaborado con maguey Espadín maduro de 8–12 años, cocido en hornos cónicos de piedra, molido con tahona, fermentado con levaduras silvestres y destilado en alambique de cobre. Notas herbales, cítricas y ahumado suave que capturan la esencia de la tierra zapoteca.',
    alcohol: '45% Alc. Vol.',
    volume: '750 ml',
    origin: 'Mitla, Oaxaca',
    image: '/mezcal-bottle.png',
    featured: true,
  },
  {
    id: 2,
    name: 'Mezcal a Granel',
    subtitle: 'Para restaurantes, eventos y conocedores',
    description: 'El mismo mezcal artesanal de calidad premium, disponible en presentación a granel. Ideal para cantinas, restaurantes, bodas y eventos especiales. Volumen y precio según necesidad. Consulta disponibilidad directo con el productor.',
    alcohol: '45% Alc. Vol.',
    volume: 'Consultar volumen',
    origin: 'Mitla, Oaxaca',
    image: '/granel.png',
    featured: false,
  },
]

const CREMAS = [
  { id: 10, name: 'Crema de Maracuyá', emoji: '🟡', flavor: 'maracuya',
    desc: 'Tropical y vibrante. La acidez de la maracuyá fresca equilibra el ahumado del mezcal en una crema sedosa con final dulce. Perfecta con hielo o en coctelería tropical.' },
  { id: 11, name: 'Crema de Tamarindo', emoji: '🟤', flavor: 'tamarindo',
    desc: 'Profunda y nostálgica. La dulzura ácida del tamarindo se funde con el carácter del mezcal artesanal, evocando los sabores más tradicionales del mercado oaxaqueño.' },
  { id: 12, name: 'Crema de Nanche', emoji: '🟡', flavor: 'nanche',
    desc: 'Fruta amarilla aromática del trópico oaxaqueño. Notas afrutadas y dulzor natural que complementan el espíritu del mezcal con frescura y originalidad.' },
  { id: 13, name: 'Crema de Jamaica', emoji: '🔴', flavor: 'jamaica',
    desc: 'Color rubí intenso y acidez floral característica. La flor de jamaica crea un equilibrio elegante entre lo cítrico, lo floral y el ahumado suave del mezcal.' },
]

const PROCESS = [
  { icon: Leaf,       title: 'Cosecha',          step: '01', desc: 'Seleccionamos maguey Espadín maduro de 8 a 12 años cultivado en las tierras fértiles de Mitla, Oaxaca.' },
  { icon: Flame,      title: 'Cocción',           step: '02', desc: 'Cocido lentamente 3–5 días en hornos cónicos de piedra, transformando almidones en azúcares fermentables.' },
  { icon: Droplets,   title: 'Molienda',          step: '03', desc: 'Molido con tahona de piedra tirada por caballo, preservando los sabores auténticos del agave.' },
  { icon: Wind,       title: 'Fermentación',      step: '04', desc: 'Fermentación natural con levaduras silvestres en tinas de madera. Proceso de hasta una semana.' },
  { icon: GlassWater, title: 'Doble Destilación', step: '05', desc: 'Doble destilación en alambiques de cobre para concentrar aromas y alcanzar la perfección artesanal.' },
]

/* ── Hooks ── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ── Smoke particles ── */
function SmokeParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[
        { left: '20%', w: 80, delay: '0s', dur: '9s' },
        { left: '45%', w: 60, delay: '2s', dur: '11s' },
        { left: '70%', w: 90, delay: '4s', dur: '8s' },
        { left: '85%', w: 50, delay: '1s', dur: '12s' },
        { left: '10%', w: 70, delay: '3s', dur: '10s' },
      ].map((p, i) => (
        <div
          key={i}
          className="smoke-particle absolute bottom-32 rounded-full blur-2xl bg-[#C9A84C]"
          style={{ left: p.left, width: p.w, height: p.w * 1.5, '--delay': p.delay, '--dur': p.dur } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Mezcal', href: '#embotellados' },
    { label: 'Cremas', href: '#cremas' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#0D0B08]/96 backdrop-blur-xl border-b border-[#C9A84C]/15 shadow-[0_2px_20px_rgba(0,0,0,0.5)]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full border border-[#C9A84C]/60 flex items-center justify-center overflow-hidden group-hover:border-[#C9A84C] transition-colors">
              <div className="absolute inset-0 bg-gradient-to-b from-[#C9A84C]/10 to-transparent" />
              <span className="font-serif text-[#C9A84C] text-xl font-bold relative z-10">R</span>
            </div>
            <div className="hidden sm:block leading-none">
              <p className="font-serif text-[#C9A84C] text-[15px] tracking-[0.22em] uppercase">Mezcal Francisco Ruiz</p>
              <p className="text-[#7A7668] text-[9px] tracking-[0.35em] uppercase mt-0.5">Artesanal · Mitla, Oaxaca</p>
            </div>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-[#7A7668] hover:text-[#C9A84C] transition-colors text-[11px] tracking-[0.25em] uppercase font-medium">
                {l.label}
              </a>
            ))}
            <button
              onClick={() => wa(WA1)}
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:scale-105 shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir ahora
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-[#C9A84C] p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0D0B08]/98 backdrop-blur-xl border-t border-[#C9A84C]/15 px-5 py-6 space-y-1">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block text-[#7A7668] hover:text-[#C9A84C] transition-colors text-sm tracking-[0.2em] uppercase font-medium py-3 border-b border-[#C9A84C]/08">
              {l.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button onClick={() => { setOpen(false); wa(WA1) }}
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full py-3 font-semibold text-sm">
              <MessageCircle className="w-4 h-4" /> WhatsApp 1: 951 201 2826
            </button>
            <button onClick={() => { setOpen(false); wa(WA2) }}
              className="flex items-center justify-center gap-2 border border-[#25D366]/50 text-[#25D366] rounded-full py-3 font-semibold text-sm hover:bg-[#25D366]/10 transition-colors">
              <MessageCircle className="w-4 h-4" /> WhatsApp 2: 951 651 0457
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ── Hero ── */
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0 z-0">
        <Image src="/mezcal-bottle.png" alt="Mezcal Francisco Ruiz Artesanal" fill sizes="100vw" className="object-cover" priority quality={90} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0B08]/85 via-[#0D0B08]/55 to-[#0D0B08]" />
        {/* Vignette sides */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B08]/60 via-transparent to-[#0D0B08]/60" />
      </div>

      <SmokeParticles />

      {/* Top gold line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent z-10" />

      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
        <Reveal>
          <div className="inline-flex items-center gap-3 border border-[#C9A84C]/30 rounded-full px-5 py-2 mb-8 backdrop-blur-sm bg-[#C9A84C]/05">
            <span className="text-[#C9A84C] text-[10px] tracking-[0.35em] uppercase">100% Maguey</span>
            <span className="w-1 h-1 rounded-full bg-[#C9A84C]/50" />
            <span className="text-[#C9A84C] text-[10px] tracking-[0.35em] uppercase">Denominación de Origen</span>
            <span className="w-1 h-1 rounded-full bg-[#C9A84C]/50" />
            <span className="text-[#C9A84C] text-[10px] tracking-[0.35em] uppercase">Mitla, Oaxaca</span>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h1 className="font-serif text-[clamp(4rem,14vw,10rem)] font-bold leading-[0.9] gold-shimmer mb-2">
            MEZCAL
          </h1>
          <h2 className="font-serif text-[clamp(2rem,7vw,5.5rem)] text-[#C9A84C]/80 tracking-[0.3em] mb-8">
            FRANCISCO RUIZ
          </h2>
        </Reveal>

        <Reveal delay={300}>
          <div className="agave-divider w-32 mx-auto mb-8" />
          <p className="text-[#7A7668] text-base sm:text-lg tracking-[0.18em] uppercase mb-2">
            Mezcal Artesanal · 45% Alc. Vol.
          </p>
          <p className="text-[#C9A84C]/60 text-sm tracking-widest mb-10">
            Embotellado · A Granel · Cremas de Mezcal
          </p>
        </Reveal>

        <Reveal delay={450}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => wa(WA1, 'Mezcal Francisco Ruiz')}
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full px-10 py-4 text-base font-semibold shadow-xl shadow-[#25D366]/25 transition-all hover:scale-105 whatsapp-pulse"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </button>
            <a href="#embotellados">
              <button className="flex items-center gap-2 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C]/08 rounded-full px-10 py-4 text-base transition-all hover:border-[#C9A84C]/70">
                Ver Catálogo <ChevronDown className="w-4 h-4 animate-bounce" />
              </button>
            </a>
          </div>
        </Reveal>

        {/* Emblem */}
        <Reveal delay={600}>
          <div className="mt-16 flex items-center justify-center gap-5">
            <div className="agave-divider flex-1 max-w-[80px]" />
            <div className="w-14 h-14 rounded-full border border-[#C9A84C]/40 flex items-center justify-center bg-[#C9A84C]/05 backdrop-blur-sm">
              <span className="font-serif text-[#C9A84C] text-2xl font-bold">R</span>
            </div>
            <div className="agave-divider flex-1 max-w-[80px]" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Section Header ── */
function SectionHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <Reveal>
      <div className="text-center mb-16">
        <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-4">{eyebrow}</p>
        <h2 className="font-serif text-[clamp(2.2rem,5vw,4rem)] gold-text mb-5">{title}</h2>
        <div className="agave-divider w-20 mx-auto mb-6" />
        <p className="text-[#7A7668] max-w-xl mx-auto text-base leading-relaxed">{body}</p>
      </div>
    </Reveal>
  )
}

/* ── Embotellado Card ── */
function EmbotelladoCard({ p, i }: { p: typeof EMBOTELLADOS[0]; i: number }) {
  return (
    <Reveal delay={i * 150}>
      <div className="bg-[#161410] border border-[#C9A84C]/18 rounded-2xl overflow-hidden card-hover cursor-default">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-b from-[#1C1A16] to-[#0D0B08] overflow-hidden">
          <Image src={p.image} alt={p.name} fill sizes="(max-width:768px)100vw,50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161410] via-transparent to-transparent" />
          {p.featured && (
            <span className="absolute top-4 left-4 bg-[#C9A84C] text-[#0D0B08] text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
              Destacado
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-6 lg:p-8 space-y-4">
          <div>
            <p className="text-[#7A7668] text-[10px] tracking-[0.25em] uppercase mb-1">{p.subtitle}</p>
            <h3 className="font-serif text-2xl text-[#C9A84C]">{p.name}</h3>
          </div>

          <p className="text-[#7A7668] text-sm leading-relaxed">{p.description}</p>

          <div className="flex flex-wrap gap-4 text-[11px] text-[#7A7668]">
            <span className="flex items-center gap-1.5"><GlassWater className="w-3.5 h-3.5 text-[#C9A84C]" />{p.alcohol}</span>
            <span className="flex items-center gap-1.5"><Package className="w-3.5 h-3.5 text-[#C9A84C]" />{p.volume}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />{p.origin}</span>
          </div>

          <button
            onClick={() => wa(WA1, p.name)}
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full py-3.5 text-sm font-semibold transition-all hover:scale-[1.02] shadow-lg shadow-[#25D366]/15"
          >
            <MessageCircle className="w-4 h-4" /> Consultar Precio
          </button>
        </div>
      </div>
    </Reveal>
  )
}

/* ── Crema Card ── */
function CremaCard({ c, i }: { c: typeof CREMAS[0]; i: number }) {
  return (
    <Reveal delay={i * 100}>
      <div className={`flavor-${c.flavor} flavor-card bg-[#161410] border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-400 cursor-default`}>
        <div className="flex items-start gap-4">
          <div className={`flavor-icon w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl`}>
            {c.emoji}
          </div>
          <div>
            <p className="text-[#7A7668] text-[9px] tracking-[0.3em] uppercase mb-1">Crema de Mezcal</p>
            <h3 className="font-serif text-xl text-[#F0EAD6]">{c.name}</h3>
          </div>
        </div>

        <p className="text-[#7A7668] text-sm leading-relaxed flex-1">{c.desc}</p>

        <div className="text-[10px] text-[#7A7668] flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-[#C9A84C]" /> Mitla, Oaxaca
        </div>

        <button
          onClick={() => wa(WA1, c.name)}
          className="flavor-btn w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all hover:scale-[1.02]"
        >
          <MessageCircle className="w-4 h-4" /> Consultar Precio
        </button>
      </div>
    </Reveal>
  )
}

/* ── Sections ── */
function Embotellados() {
  return (
    <section id="embotellados" className="py-24 md:py-32 px-5 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader
        eyebrow="Mezcal Artesanal"
        title="Embotellado y a Granel"
        body="Nuestro mezcal Espadín disponible en presentación embotellada para el disfrute personal y a granel para restaurantes, cantinas y eventos. Cada lote refleja el alma de la tierra zapoteca."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {EMBOTELLADOS.map((p, i) => <EmbotelladoCard key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}

function Cremas() {
  return (
    <section id="cremas" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/mezcal-served.png" alt="Cremas" fill sizes="100vw" className="object-cover" quality={80} />
        <div className="absolute inset-0 bg-[#0D0B08]/93" />
      </div>

      <div className="relative z-10 px-5 lg:px-8 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Cremas de Mezcal"
          title="Nuestras Cremas"
          body="Cuatro sabores únicos elaborados con frutas frescas y mezcal artesanal. Suaves, cremosas y con el carácter inconfundible de Oaxaca."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CREMAS.map((c, i) => <CremaCard key={c.id} c={c} i={i} />)}
        </div>

        {/* Paquete CTA */}
        <Reveal delay={300}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl border border-[#C9A84C]/20 bg-[#161410]/80 backdrop-blur-sm gold-glow">
            <div>
              <p className="font-serif text-[#C9A84C] text-lg mb-1">¿Quieres probar todos los sabores?</p>
              <p className="text-[#7A7668] text-sm">Pregunta por nuestro paquete de cremas con los 4 sabores.</p>
            </div>
            <button
              onClick={() => wa(WA1, 'Paquete de cremas (todos los sabores)')}
              className="flex-shrink-0 flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full px-7 py-3.5 text-sm font-semibold transition-all hover:scale-105 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" /> Pedir Paquete
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Proceso() {
  return (
    <section id="proceso" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/mezcal-process.png" alt="Proceso" fill sizes="100vw" className="object-cover" quality={80} />
        <div className="absolute inset-0 bg-[#0D0B08]/90" />
      </div>

      <div className="relative z-10 px-5 lg:px-8 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Tradición Viva"
          title="Nuestro Proceso"
          body="Cada paso es un tributo a la tradición mezcalera transmitida de generación en generación en el palenque de Mitla, Oaxaca."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROCESS.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="group relative p-6 rounded-2xl border border-[#C9A84C]/12 bg-[#0D0B08]/70 backdrop-blur-sm hover:border-[#C9A84C]/35 transition-all duration-400 hover:bg-[#161410]/80 text-center">
                <div className="absolute top-4 right-4 font-serif text-[#C9A84C]/15 text-4xl font-bold leading-none group-hover:text-[#C9A84C]/25 transition-colors">
                  {s.step}
                </div>
                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-[#C9A84C]/25 flex items-center justify-center bg-[#C9A84C]/06 group-hover:bg-[#C9A84C]/12 transition-colors">
                  <s.icon className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <h3 className="font-serif text-[#C9A84C] text-lg mb-3">{s.title}</h3>
                <p className="text-[#7A7668] text-xs leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  const contacts = [
    { icon: MessageCircle, title: 'WhatsApp 1', detail: '951 201 2826', label: 'Enviar Mensaje', fn: () => wa(WA1), color: '#25D366' },
    { icon: MessageCircle, title: 'WhatsApp 2', detail: '951 651 0457', label: 'Enviar Mensaje', fn: () => wa(WA2), color: '#25D366' },
    { icon: Phone,         title: 'Llamar',     detail: '951 201 2826', label: 'Llamar Ahora',   fn: () => window.open('tel:+529512012826'), color: '#C9A84C' },
    { icon: MapPin,        title: 'Visítanos',  detail: 'Loma Bonita #16, Col. Shaguibloo, Mitla, Oax.', label: 'Ver Mapa', fn: () => window.open('https://maps.google.com/?q=Loma+Bonita+16+Shaguibloo+Mitla+Oaxaca', '_blank'), color: '#C9A84C' },
  ]

  return (
    <section id="contacto" className="py-24 md:py-32 bg-[#0F0D0A]">
      <div className="px-5 lg:px-8 max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Contáctanos"
          title="Haz Tu Pedido"
          body="Estamos listos para atenderte. Escríbenos por WhatsApp para pedir, conocer precios o resolver cualquier duda."
        />

        <Reveal delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {contacts.map(c => (
              <div key={c.title} className="p-6 rounded-2xl border border-[#C9A84C]/15 bg-[#161410] hover:border-[#C9A84C]/35 transition-all text-center group">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: `${c.color}18` }}>
                  <c.icon className="w-6 h-6" style={{ color: c.color }} />
                </div>
                <h3 className="font-serif text-[#C9A84C] text-lg mb-1">{c.title}</h3>
                <p className="text-[#7A7668] text-xs mb-4 leading-relaxed">{c.detail}</p>
                <button
                  onClick={c.fn}
                  className="border border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full px-5 py-2 text-xs font-medium transition-colors"
                >
                  {c.label}
                </button>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Big CTA */}
        <Reveal delay={250}>
          <div className="text-center p-10 md:p-14 rounded-3xl border border-[#C9A84C]/20 bg-[#161410] gold-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#C9A84C]/03 to-transparent pointer-events-none" />
            <p className="text-[#7A7668] text-[10px] tracking-[0.35em] uppercase mb-3">Directo del Productor</p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#C9A84C] mb-3">
              ¿Listo para el auténtico sabor de Oaxaca?
            </h3>
            <p className="text-[#7A7668] text-sm mb-8 max-w-md mx-auto">
              Mezcal embotellado, a granel y cremas de sabor. Envíos disponibles. Consulta precios y disponibilidad.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => wa(WA1)}
                className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full px-10 py-4 text-base font-semibold shadow-xl shadow-[#25D366]/25 transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" /> 951 201 2826
              </button>
              <button
                onClick={() => wa(WA2)}
                className="flex items-center gap-3 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 rounded-full px-10 py-4 text-base font-semibold transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" /> 951 651 0457
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0A0800] border-t border-[#C9A84C]/10 py-14">
      <div className="px-5 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full border border-[#C9A84C]/50 flex items-center justify-center">
                <span className="font-serif text-[#C9A84C] text-xl font-bold">R</span>
              </div>
              <div>
                <p className="font-serif text-[#C9A84C] text-[15px] tracking-[0.2em] uppercase">Mezcal Francisco Ruiz</p>
                <p className="text-[#7A7668] text-[9px] tracking-[0.3em] uppercase">Artesanal de Oaxaca</p>
              </div>
            </div>
            <p className="text-[#7A7668] text-xs leading-relaxed">
              Mezcal artesanal en pequeños lotes con maguey Espadín maduro. Denominación de Origen Protegida. Hecho en Mitla, Oaxaca, México.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-[#C9A84C] text-base mb-5 tracking-wide">Navegación</h4>
            <ul className="space-y-2.5">
              {[['Inicio','#hero'],['Mezcal','#embotellados'],['Cremas','#cremas'],['Proceso','#proceso'],['Contacto','#contacto']].map(([l,h]) => (
                <li key={h}><a href={h} className="text-[#7A7668] hover:text-[#C9A84C] transition-colors text-xs tracking-wide">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-[#C9A84C] text-base mb-5 tracking-wide">Contacto</h4>
            <ul className="space-y-3">
              <li><button onClick={() => wa(WA1)} className="flex items-center gap-2 text-[#7A7668] hover:text-[#25D366] transition-colors text-xs"><MessageCircle className="w-3.5 h-3.5" />951 201 2826</button></li>
              <li><button onClick={() => wa(WA2)} className="flex items-center gap-2 text-[#7A7668] hover:text-[#25D366] transition-colors text-xs"><MessageCircle className="w-3.5 h-3.5" />951 651 0457</button></li>
              <li><span className="flex items-start gap-2 text-[#7A7668] text-xs"><MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />Loma Bonita #16, Col. Shaguibloo, Mitla, Oaxaca</span></li>
            </ul>
          </div>
        </div>

        <div className="agave-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#7A7668]/50 text-[10px] tracking-wide">
            © {new Date().getFullYear()} Mezcal Francisco Ruiz · Todos los derechos reservados · NOM-070X · Envasado de Origen
          </p>
          <div className="flex items-center gap-1.5 text-[#7A7668]/50 text-[10px]">
            <span>Hecho en</span><span>🇲🇽</span><span>Mitla, Oaxaca</span>
          </div>
        </div>

        <div className="mt-5 text-center">
          <p className="text-[#7A7668]/40 text-[10px]">
            Desarrollo digital por{' '}
            <a href="https://synkdata.online" target="_blank" rel="noopener noreferrer" className="text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors font-semibold">
              synkdata.online
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ── Floating buttons ── */
function FloatingWA() {
  return (
    <button
      onClick={() => wa(WA1)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBF5A] text-white rounded-full px-5 py-3.5 shadow-2xl shadow-[#25D366]/30 whatsapp-pulse transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-semibold">Pedir por WhatsApp</span>
    </button>
  )
}

function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-50 w-11 h-11 bg-[#C9A84C] hover:bg-[#E8D48B] text-[#0D0B08] rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

/* ── Page ── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0D0B08]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Embotellados />
        <Cremas />
        <Proceso />
        <Contacto />
      </main>
      <Footer />
      <FloatingWA />
      <ScrollTop />
    </div>
  )
}
