'use client'

import Link from 'next/link'
import { ArrowRight, BarChart3, Boxes, Cloud, CreditCard, ShieldCheck, Smartphone, Store } from 'lucide-react'
import { AltavoxHeader } from '@/components/altavox-header'
import { AltavoxFooter } from '@/components/altavox-footer'

const pillars = [
  { icon: Store, title: 'Sales & checkout', text: 'A focused point-of-sale workflow for everyday retail operations.' },
  { icon: Boxes, title: 'Inventory control', text: 'Product, stock movement and operational visibility in one workflow.' },
  { icon: CreditCard, title: 'Payments & records', text: 'Track tender methods and keep transaction records organized.' },
  { icon: BarChart3, title: 'Business insight', text: 'Turn recorded activity into clearer decisions and useful reports.' },
  { icon: Smartphone, title: 'Mobile-first workflow', text: 'Designed around practical use on Android devices.' },
  { icon: Cloud, title: 'Hybrid-ready foundation', text: 'Local persistence and cloud synchronization are part of the application architecture.' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <AltavoxHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#071b35] via-[#0b2d53] to-[#111827]">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#fff1_1px,transparent_1px),linear-gradient(to_bottom,#fff1_1px,transparent_1px)] [background-size:36px_36px]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-orange-300/30 bg-orange-400/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-orange-200">ALTAVOX TECH · PRODUCT PRIORITY</p>
              <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">Universal POS<span className="text-orange-400">.</span><br/>Run your business with clarity.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">A retail operations platform initiative from Altavox Tech, bringing sales, inventory, customer records and business workflows into a practical point-of-sale experience.</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="mailto:engineering@altavox.space?subject=Universal%20POS%20enquiry" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-bold text-white transition hover:bg-orange-400">Contact about Universal POS <ArrowRight className="size-4"/></a>
                <a href="https://github.com/yurian51/universal-pos" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/10">Explore project repository</a>
              </div>
              <p className="mt-5 text-xs text-slate-400">Product information only. Availability, payment gateway activation and hosted API status must be confirmed before onboarding.</p>
            </div>
            <div className="mx-auto w-full max-w-xl">
              <div className="rounded-[2rem] border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div><p className="text-xs uppercase tracking-widest text-slate-400">Product focus</p><p className="mt-1 text-xl font-bold">Universal POS</p></div>
                  <span className="rounded-full bg-orange-400/15 px-3 py-1 text-xs text-orange-200">Retail operations</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {['Checkout','Stock ledger','Customer records','Reports'].map((item, i) => <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"><div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300"><ShieldCheck className="size-5"/></div><p className="font-semibold">{item}</p><p className="mt-1 text-xs text-slate-400">{['Sales workflow','Inventory workflow','CRM workflow','Management insight'][i]}</p></div>)}
                </div>
                <div className="mt-4 rounded-2xl bg-orange-500 px-5 py-4"><p className="text-sm font-bold">Built for practical business workflows</p><p className="mt-1 text-sm text-orange-50/90">Clear records. Thoughtful controls. A foundation designed to evolve.</p></div>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">Product foundations</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">One operational view. Core workflows connected.</h2><p className="mt-4 leading-7 text-slate-400">The public site now leads with Universal POS while the Altavox portfolio and legacy homepage content remain preserved in the archive branch for future restoration or re-use.</p></div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{pillars.map(({icon:Icon,title,text})=><article key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"><Icon className="size-6 text-orange-400"/><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 leading-6 text-slate-400">{text}</p></article>)}</div>
        </section>
        <section className="border-y border-white/10 bg-slate-900/60"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between"><div><h2 className="text-2xl font-bold">Universal POS is the current product focus.</h2><p className="mt-2 text-slate-400">Altavox Tech continues as the parent engineering brand.</p></div><Link href="mailto:engineering@altavox.space?subject=Universal%20POS" className="inline-flex w-fit items-center gap-2 rounded-xl border border-orange-400/40 px-5 py-3 font-semibold text-orange-300 hover:bg-orange-400/10">Talk to the team <ArrowRight className="size-4"/></Link></div></section>
      </main>
      <AltavoxFooter />
    </div>
  )
}
