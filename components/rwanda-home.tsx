'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Compass, Menu, Play, Plus } from 'lucide-react'

const destinations = [
  { name: 'Volcanoes', place: 'Musanze', image: '/rwanda-hills.png', number: '01' },
  { name: 'The Canopy', place: 'Nyungwe Forest', image: '/rwanda-hills.png', number: '02' },
  { name: 'Lake Kivu', place: 'Karongi', image: '/rwanda-hills.png', number: '03' },
]

export function RwandaHome() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main className="overflow-hidden bg-[#0d211c] text-[#f4f0e4]">
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 hero-image bg-[url('/rwanda-hills.png')] bg-cover bg-[center_58%]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,20,16,.68),rgba(10,28,22,.22)_62%,rgba(7,20,16,.16)),linear-gradient(0deg,rgba(6,19,15,.68),transparent_50%)]" />

        <header className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 transition-all duration-500 md:px-12 ${scrolled ? 'bg-[#0d211c]/70 backdrop-blur-md' : ''}`}>
          <a href="#top" className="font-serif text-xl tracking-[-0.04em]">rwanda<span className="text-[#d6a84f]">.</span></a>
          <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[.22em] md:flex">
            <a className="text-[#d6a84f]" href="#discover">Discover</a>
            <a className="transition-colors hover:text-[#d6a84f]" href="#journey">Your journey</a>
            <a className="transition-colors hover:text-[#d6a84f]" href="#stories">Stories</a>
          </nav>
          <button className="flex items-center gap-3 text-[11px] uppercase tracking-[.2em]" aria-label="Open menu">
            <span className="hidden md:inline">Menu</span><Menu size={20} strokeWidth={1.4} />
          </button>
        </header>

        <div id="top" className="relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-8 pt-32 md:px-12 md:pb-12 md:pt-40">
          <div className="flex items-start justify-between">
            <p className="max-w-[180px] text-[10px] uppercase leading-[1.7] tracking-[.19em] text-[#d8d9c9]/80 md:max-w-[230px]">The land of a thousand hills<br />A journey in every direction</p>
            <div className="hidden items-center gap-3 text-[10px] uppercase tracking-[.18em] md:flex"><Compass size={16} /> 01° 56′ S / 30° 04′ E</div>
          </div>

          <div className="hero-copy max-w-5xl">
            <p className="mb-4 text-[11px] uppercase tracking-[.32em] text-[#d6a84f] md:mb-6">Welcome to</p>
            <h1 className="font-serif text-[clamp(5.5rem,19vw,18rem)] font-normal leading-[.72] tracking-[-.08em] text-[#f4f0e4]">Rwanda</h1>
            <div className="mt-8 flex flex-col gap-6 md:ml-[29%] md:mt-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-sm text-sm leading-6 text-[#e0dfd2]/85">Come closer to a place where wild landscapes, warm hearts, and unforgettable stories meet.</p>
              <a href="#discover" className="group flex w-fit items-center gap-5 border-b border-[#d6a84f]/60 pb-3 text-[11px] uppercase tracking-[.2em]">Begin exploring <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d6a84f] text-[#0d211c] transition-transform group-hover:rotate-45"><ArrowDown size={15} /></span></a>
            </div>
          </div>

          <div className="flex items-end justify-between text-[10px] uppercase tracking-[.2em] text-[#e0dfd2]/70">
            <span>01 — 04</span><span className="hidden md:inline">Turn your gaze toward the hills</span><span>Scroll to explore</span>
          </div>
        </div>
      </section>

      <section id="discover" className="px-6 py-24 md:px-12 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col justify-between gap-8 md:mb-28 md:flex-row md:items-end">
            <div><p className="mb-5 text-[11px] uppercase tracking-[.3em] text-[#d6a84f]">A world apart</p><h2 className="max-w-3xl font-serif text-5xl font-normal leading-[.95] tracking-[-.05em] md:text-8xl">Every hill holds<br /><em className="text-[#d6a84f]">a new story.</em></h2></div>
            <p className="max-w-xs text-sm leading-6 text-[#b8c2b4]">Rwanda is small in size, but immense in wonder. Trace ancient forests, meet mountain giants, and slow down beside the lake.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {destinations.map((destination, index) => <article key={destination.name} className={`destination-card group relative overflow-hidden ${index === 1 ? 'md:translate-y-16' : ''}`}><div className="aspect-[.78] overflow-hidden bg-[#1d4132]"><div className="h-full w-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `linear-gradient(0deg, rgba(8,25,19,.7), transparent 60%), url('${destination.image}')` }} /></div><div className="absolute inset-x-5 bottom-5 flex items-end justify-between"><div><p className="mb-2 text-[10px] uppercase tracking-[.25em] text-[#d6a84f]">{destination.number} / {destination.place}</p><h3 className="font-serif text-4xl tracking-[-.04em]">{destination.name}</h3></div><span className="grid h-10 w-10 place-items-center rounded-full border border-[#f4f0e4]/50 transition-colors group-hover:bg-[#d6a84f] group-hover:text-[#0d211c]"><ArrowUpRight size={17} /></span></div></article>)}
          </div>
        </div>
      </section>

      <section id="journey" className="relative border-y border-[#d7d8c8]/15 px-6 py-24 md:px-12 md:py-36"><div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-center md:justify-between"><div className="max-w-xl"><p className="mb-6 text-[11px] uppercase tracking-[.3em] text-[#d6a84f]">Made for wonder</p><h2 className="font-serif text-5xl leading-[.95] tracking-[-.05em] md:text-8xl">Leave room<br />for the <em className="text-[#d6a84f]">unexpected.</em></h2></div><div className="max-w-sm"><p className="mb-8 text-sm leading-7 text-[#b8c2b4]">From sunrise over the Virunga volcanoes to the pulse of Kigali after dark, Rwanda rewards the curious.</p><button className="group flex items-center gap-4 text-[11px] uppercase tracking-[.22em]">Plan your journey <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d6a84f] text-[#d6a84f] transition-all group-hover:bg-[#d6a84f] group-hover:text-[#0d211c]"><Plus size={16} /></span></button></div></div></section>

      <section id="stories" className="px-6 py-20 md:px-12 md:py-28"><div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between"><p className="font-serif text-3xl tracking-[-.04em]">rwanda<span className="text-[#d6a84f]">.</span></p><p className="text-[10px] uppercase tracking-[.25em] text-[#b8c2b4]">A living, breathing invitation</p><div className="flex gap-4"><button aria-label="Play film" className="grid h-11 w-11 place-items-center rounded-full bg-[#d6a84f] text-[#0d211c]"><Play size={15} fill="currentColor" /></button><button aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full border border-[#f4f0e4]/30"><ArrowUp size={15} /></button></div></div></section>
    </main>
  )
}

export default RwandaHome
