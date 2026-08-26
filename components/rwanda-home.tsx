'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Compass, Menu, Play, X } from 'lucide-react'

const destinations = [
  { name: 'Volcanoes', place: 'Musanze', number: '01', image: 'https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1200&q=85', eyebrow: 'Meet the giants', body: 'Wake beneath the Virunga peaks and follow the mist into the forest, where mountain gorillas move through ancient green.' },
  { name: 'The Canopy', place: 'Nyungwe Forest', number: '02', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85', eyebrow: 'Into the wild', body: 'A suspended bridge above one of Africa’s oldest rainforests. Listen for chimpanzees, colobus monkeys, and a thousand birds.' },
  { name: 'Lake Kivu', place: 'Karongi', number: '03', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85', eyebrow: 'Slow waters', body: 'Trade the road for a wooden boat and let the afternoon drift by on one of the Great Lakes of Africa.' },
  { name: 'Akagera', place: 'Eastern Rwanda', number: '04', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85', eyebrow: 'Wild again', body: 'Golden savannah, papyrus wetlands, and the Big Five returning to a landscape alive with possibility.' },
]

const timeline = [
  ['11th c.', 'Kingdom of Rwanda', 'A sophisticated kingdom takes shape across the hills, connected by cattle, craft, poetry, and a powerful oral tradition.'],
  ['1890s', 'A changing horizon', 'The arrival of European rule reshapes the region and leaves a complicated legacy that still matters to understand.'],
  ['1994', 'Remembering together', 'The Genocide against the Tutsi takes the lives of more than one million people. Rwanda remembers through truth, dignity, and unity.'],
  ['Today', 'A new chapter', 'A resilient country looks forward: clean, creative, safe, and welcoming visitors into a story still being written.'],
]

export function RwandaHome() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<(typeof destinations)[number] | null>(null)
  const [showFilm, setShowFilm] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const featured = useMemo(() => destinations[1], [])

  return (
    <main className="overflow-hidden bg-[#0b211b] text-[#f5f0e5]">
      <div className="fixed left-0 top-0 z-50 h-1 bg-[#d7ad58] transition-[width] duration-150" style={{ width: `${progress}%` }} />
      <section id="top" className="relative min-h-[100svh] overflow-hidden">
        <div className="hero-image absolute inset-0 bg-[url('/rwanda-hills.png')] bg-cover bg-[center_58%]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,18,13,.8),rgba(10,31,23,.12)_72%),linear-gradient(0deg,rgba(5,19,14,.82),transparent_58%)]" />
        <header className={`absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 transition-all duration-500 md:px-12 ${scrolled ? 'bg-[#0b211b]/75 py-4 backdrop-blur-lg' : ''}`}>
          <a href="#top" className="flex items-center gap-3 font-serif text-2xl tracking-[-.05em]"><span className="grid h-10 w-7 place-items-center overflow-hidden rounded-[50%] border border-[#d7ad58] p-1" aria-label="Map of Rwanda"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Rwanda_location_map.svg/96px-Rwanda_location_map.svg.png" alt="Map of Rwanda" className="h-full w-full object-contain" /></span>rwanda<span className="text-[#d7ad58]">.</span></a>
          <nav className="hidden items-center gap-9 text-[10px] uppercase tracking-[.22em] md:flex"><a className="text-[#d7ad58]" href="#discover">Discover</a><a className="transition-colors hover:text-[#d7ad58]" href="#history">History</a><a className="transition-colors hover:text-[#d7ad58]" href="#journey">Plan a journey</a></nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-3 text-[10px] uppercase tracking-[.2em]" aria-expanded={menuOpen} aria-label="Toggle navigation"><span className="hidden md:inline">Menu</span>{menuOpen ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}</button>
        </header>
        {menuOpen && <div className="absolute right-6 top-20 z-20 w-64 border border-[#f5f0e5]/20 bg-[#0b211b]/95 p-6 shadow-2xl backdrop-blur-xl md:right-12"><div className="flex flex-col gap-5 text-xs uppercase tracking-[.2em]"><a href="#discover" onClick={() => setMenuOpen(false)}>Discover Rwanda</a><a href="#history" onClick={() => setMenuOpen(false)}>Our history</a><a href="#journey" onClick={() => setMenuOpen(false)}>Plan your journey</a></div></div>}
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-8 pt-32 md:px-12 md:pb-12 md:pt-40">
          <div className="flex items-start justify-between"><p className="max-w-[220px] text-[10px] uppercase leading-[1.8] tracking-[.19em] text-[#d8d9c9]/80">The land of a thousand hills<br />A journey in every direction</p><div className="hidden items-center gap-3 text-[10px] uppercase tracking-[.18em] md:flex"><Compass size={16} /> 01° 56′ S / 30° 04′ E</div></div>
          <div className="hero-copy max-w-6xl"><p className="mb-5 text-[11px] uppercase tracking-[.32em] text-[#d7ad58]">Welcome to</p><h1 className="font-serif text-[clamp(5.5rem,19vw,18rem)] font-normal leading-[.7] tracking-[-.09em]">Rwanda</h1><div className="mt-10 flex flex-col gap-7 md:ml-[31%] md:flex-row md:items-end md:justify-between"><p className="max-w-sm text-sm leading-7 text-[#e0dfd2]/85">A small country with a vast spirit. Come closer to wild landscapes, warm hearts, and a history that asks to be remembered.</p><a href="#discover" className="group flex w-fit items-center gap-5 border-b border-[#d7ad58]/60 pb-3 text-[10px] uppercase tracking-[.2em]">Begin exploring <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d7ad58] text-[#0b211b] transition-transform group-hover:rotate-45"><ArrowDown size={15} /></span></a></div></div>
          <div className="flex items-end justify-between text-[10px] uppercase tracking-[.2em] text-[#e0dfd2]/70"><span>01 — 04</span><span className="hidden md:inline">Turn your gaze toward the hills</span><span>Scroll to explore</span></div>
        </div>
      </section>

      <section id="discover" className="px-6 py-28 md:px-12 md:py-44"><div className="mx-auto max-w-7xl"><div className="mb-20 flex flex-col justify-between gap-8 md:mb-28 md:flex-row md:items-end"><div><p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#d7ad58]">A world apart</p><h2 className="max-w-3xl font-serif text-5xl leading-[.9] tracking-[-.06em] md:text-8xl">Every hill holds<br /><em className="text-[#d7ad58]">a new story.</em></h2></div><p className="max-w-xs text-sm leading-7 text-[#b8c2b4]">Rwanda is small in size, but immense in wonder. Choose a direction. Let the road surprise you.</p></div><div className="grid gap-5 md:grid-cols-4">{destinations.map((destination, index) => <button key={destination.name} onClick={() => setSelected(destination)} className={`destination-card group relative overflow-hidden text-left ${index % 2 === 1 ? 'md:translate-y-14' : ''}`}><div className="aspect-[.7] overflow-hidden bg-[#1d4132]"><div className="h-full w-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `linear-gradient(0deg, rgba(8,25,19,.78), transparent 62%), url('${destination.image}')` }} /></div><div className="absolute inset-x-5 bottom-5 flex items-end justify-between"><div><p className="mb-2 text-[9px] uppercase tracking-[.25em] text-[#d7ad58]">{destination.number} / {destination.place}</p><h3 className="font-serif text-3xl tracking-[-.04em]">{destination.name}</h3></div><span className="grid h-9 w-9 place-items-center rounded-full border border-[#f5f0e5]/50 transition-all group-hover:rotate-45 group-hover:bg-[#d7ad58] group-hover:text-[#0b211b]"><ArrowUpRight size={15} /></span></div></button>)}</div></div></section>

      <section id="history" className="border-y border-[#d7d8c8]/15 bg-[#102d24] px-6 py-28 md:px-12 md:py-44"><div className="mx-auto max-w-7xl"><div className="flex flex-col gap-12 md:flex-row md:justify-between"><div className="max-w-xl"><p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#d7ad58]">Know the place</p><h2 className="font-serif text-5xl leading-[.9] tracking-[-.06em] md:text-8xl">A country is<br />more than<br /><em className="text-[#d7ad58]">a view.</em></h2></div><p className="max-w-sm text-sm leading-7 text-[#b8c2b4] md:pt-16">To visit Rwanda is to meet a living story. Its past is not a footnote—it is the ground from which today’s remarkable resilience grows.</p></div><div className="mt-20 grid border-t border-[#d7d8c8]/20 md:grid-cols-4">{timeline.map(([date, title, body]) => <article key={date} className="border-b border-[#d7d8c8]/20 py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"><p className="font-mono text-xs text-[#d7ad58]">{date}</p><h3 className="mt-7 font-serif text-3xl">{title}</h3><p className="mt-5 text-sm leading-6 text-[#b8c2b4]">{body}</p></article>)}</div></div></section>

      <section id="journey" className="relative overflow-hidden px-6 py-28 md:px-12 md:py-44"><div className="absolute right-[-10%] top-16 h-[70%] w-[45%] bg-[url('https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center opacity-30 mix-blend-screen transition-transform duration-1000 hover:scale-105" /><div className="relative mx-auto max-w-7xl"><p className="mb-6 text-[11px] uppercase tracking-[.3em] text-[#d7ad58]">Make it yours</p><h2 className="max-w-4xl font-serif text-6xl leading-[.86] tracking-[-.06em] md:text-[9rem]">Leave room<br />for the <em className="text-[#d7ad58]">unexpected.</em></h2><div className="mt-14 flex flex-col gap-8 md:ml-[36%] md:max-w-md"><p className="text-sm leading-7 text-[#b8c2b4]">From sunrise over the Virunga volcanoes to the pulse of Kigali after dark, Rwanda rewards the curious.</p><div className="flex flex-wrap gap-4"><a href="#discover" className="group flex items-center gap-4 border border-[#d7ad58] px-5 py-4 text-[10px] uppercase tracking-[.2em] transition-colors hover:bg-[#d7ad58] hover:text-[#0b211b]">Explore destinations <ArrowUpRight size={15} /></a><button onClick={() => setShowFilm(true)} className="group flex items-center gap-4 px-2 py-4 text-[10px] uppercase tracking-[.2em]">Watch the story <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d7ad58] text-[#0b211b]"><Play size={13} fill="currentColor" /></span></button></div></div></div></section>

      <footer className="border-t border-[#d7d8c8]/15 px-6 py-16 md:px-12"><div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between"><p className="font-serif text-3xl">rwanda<span className="text-[#d7ad58]">.</span></p><p className="max-w-xs text-[10px] uppercase leading-6 tracking-[.2em] text-[#b8c2b4]">A living, breathing invitation<br />to come closer.</p><a href="#top" className="flex items-center gap-3 text-[10px] uppercase tracking-[.2em]">Back to top <ArrowUp size={15} /></a></div></footer>

      {selected && <div className="fixed inset-0 z-50 grid place-items-center bg-[#06130e]/80 p-6 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={`${selected.name} details`}><div className="relative grid max-h-[90vh] w-full max-w-4xl overflow-auto bg-[#102d24] md:grid-cols-2"><button onClick={() => setSelected(null)} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#0b211b]/80" aria-label="Close details"><X size={18} /></button><div className="min-h-72 bg-cover bg-center" style={{ backgroundImage: `url('${selected.image}')` }} /><div className="p-8 md:p-12"><p className="text-[10px] uppercase tracking-[.25em] text-[#d7ad58]">{selected.eyebrow} / {selected.place}</p><h2 className="mt-5 font-serif text-6xl leading-none">{selected.name}</h2><p className="mt-7 text-sm leading-7 text-[#b8c2b4]">{selected.body}</p><a href="#journey" onClick={() => setSelected(null)} className="mt-10 inline-flex items-center gap-3 border-b border-[#d7ad58] pb-3 text-[10px] uppercase tracking-[.2em]">Add to your journey <ArrowUpRight size={15} /></a></div></div></div>}
      {showFilm && <div className="fixed inset-0 z-50 grid place-items-center bg-[#06130e]/90 p-6 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Rwanda film"><div className="relative aspect-video w-full max-w-4xl overflow-hidden bg-[url('/rwanda-hills.png')] bg-cover bg-center"><button onClick={() => setShowFilm(false)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#0b211b]/80" aria-label="Close film"><X size={18} /></button><div className="absolute inset-0 grid place-items-center bg-[#0b211b]/30"><div className="text-center"><Play size={38} fill="currentColor" className="mx-auto text-[#d7ad58]" /><p className="mt-5 text-[10px] uppercase tracking-[.3em]">A film still to come</p></div></div></div></div>}
    </main>
  )
}

export default RwandaHome
