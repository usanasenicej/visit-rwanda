import { Analytics } from '@vercel/analytics/next'
import { DM_Serif_Display, Geist } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SiteShell } from '@/components/site-shell'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-dm-serif' })
export const metadata: Metadata = { title: 'Rwanda — A journey in every direction', description: 'Discover Rwanda through its landscapes, history, people, aviation, economy, and roads.' }
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#0b211b' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${geist.variable} ${dmSerif.variable} bg-[#0b211b]`}><body className="font-sans antialiased"><SiteShell>{children}</SiteShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
