'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const links = [['Discover', '/destinations'], ['History', '/history'], ['Rwanda Air', '/rwanda-air'], ['Economy', '/economy'], ['Transport', '/transport']]
  return <div className="min-h-screen bg-[#0b211b] text-[#f5f0e5]">
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-[#f5f0e5]/10 bg-[#0b211b]/75 px-6 py-5 backdrop-blur-xl md:px-12">
      <Link href="/" className="flex items-center gap-3 font-serif text-2xl tracking-[-.06em]"><span className="rwanda-mark" aria-label="Map of Rwanda"><svg viewBox="0 0 40 56" aria-hidden="true"><path d="M17 2 28 7l-1 7 9 7-5 8 3 8-8 3-5 13-9-7-7 2-2-10 5-8-3-8 7-8-2-7z" /></svg></span>rwanda<span className="text-[#d7ad58]">.</span></Link>
      <nav className="hidden items-center gap-7 text-[10px] uppercase tracking-[.18em] lg:flex">{links.map(([label, href]) => <Link key={href} className={path === href ? 'text-[#d7ad58]' : 'transition-colors hover:text-[#d7ad58]'} href={href}>{label}</Link>)}</nav>
      <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center border border-[#f5f0e5]/20 lg:hidden" aria-label="Toggle navigation">{open ? <X size={18} /> : <Menu size={18} />}</button>
      {open && <nav className="absolute right-6 top-20 flex w-56 flex-col gap-5 border border-[#f5f0e5]/15 bg-[#102d24] p-6 text-[10px] uppercase tracking-[.2em] lg:hidden">{links.map(([label, href]) => <Link key={href} onClick={() => setOpen(false)} href={href}>{label}</Link>)}</nav>}
    </header>
    <div className="page-transition">{children}</div>
  </div>
}

export const destinations: Record<string, { title: string; kicker: string; image: string; intro: string; facts: string[]; copy: string }> = {
  'lake-kivu': { title: 'Lake Kivu', kicker: 'The western shore', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=85', intro: 'A lake with a slow pulse, tucked between green hills and fishing villages.', facts: ['90 km shoreline', '1,460 m elevation', 'Rubavu · Karongi · Rusizi'], copy: 'Kivu is where Rwanda exhales. Swim, kayak, cycle the Congo Nile Trail, or watch the evening light turn the water into bronze.' },
  'volcanoes': { title: 'Volcanoes', kicker: 'Virunga highlands', image: 'https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1800&q=85', intro: 'Misty slopes, rare mountain gorillas, and five volcanoes shaping the northern sky.', facts: ['5 volcanoes', '2,000–4,500 m', 'Musanze'], copy: 'The Virunga range is a meeting place between cloud and earth. Trek with expert guides, visit local makers, and feel the mountain weather change by the minute.' },
  nyungwe: { title: 'Nyungwe', kicker: 'Ancient canopy', image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1800&q=85', intro: 'One of Africa’s oldest rainforests, alive with primates, orchids, and birdsong.', facts: ['1,019 km² forest', '13 primate species', 'Southern Rwanda'], copy: 'Walk above the canopy on East Africa’s first treetop walkway, then follow forest trails through a landscape that has outlived empires.' },
  akagera: { title: 'Akagera', kicker: 'Wild again', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85', intro: 'Savannah, wetlands, and a conservation story written in the return of the Big Five.', facts: ['1,122 km² park', 'Big Five habitat', 'Eastern Rwanda'], copy: 'Akagera is proof that restoration can be spectacular. Dawn game drives move from papyrus marshes to open grassland beneath an enormous sky.' },
}

export type DestinationSlug = keyof typeof destinations
