// src/pages/Notices.jsx
import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Section from '../components/Section'
import noticesRaw from '../data/notices.json'
import { list } from '../utils/normalize'

// Optional hero image (reuse any campus image you have)
import banner from '../assets/campus-hall.jpg'

const PAGE_SIZE = 8

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, delay }
})

function toDate(d) {
  // expects "YYYY-MM-DD"
  try { return new Date(d + 'T00:00:00') } catch { return new Date() }
}
function isNew(d) {
  const diff = (Date.now() - toDate(d).getTime()) / (1000 * 60 * 60 * 24)
  return diff <= 14 // last 14 days
}
function formatDate(d) {
  const dt = toDate(d)
  return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function Notices(){
  // derive facets
  const categories = useMemo(() => {
    const set = new Set(data.map(n => n.category || 'General'))
    return ['All', ...Array.from(set)]
  }, [])
  const years = useMemo(() => {
    const set = new Set(data.map(n => String(toDate(n.date).getFullYear())))
    return ['All', ...Array.from(set).sort((a,b)=>b.localeCompare(a))]
  }, [])

  // controls
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [yr, setYr] = useState('All')
  const [sort, setSort] = useState('Newest') // 'Oldest'
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase()
    let items = data.slice()
    if (cat !== 'All') items = items.filter(n => (n.category || 'General') === cat)
    if (yr !== 'All') items = items.filter(n => String(toDate(n.date).getFullYear()) === yr)
    if (ql) {
      items = items.filter(n =>
        (n.title || '').toLowerCase().includes(ql) ||
        (n.summary || '').toLowerCase().includes(ql)
      )
    }
    items.sort((a,b) => {
      const da = toDate(a.date).getTime(), db = toDate(b.date).getTime()
      return sort === 'Newest' ? db - da : da - db
    })
    return items
  }, [q, cat, yr, sort])

  const show = filtered.slice(0, visible)

  return (
    <>
      {/* Hero banner */}
      <section className="relative overflow-hidden rounded-none md:rounded-3xl">
        <motion.img
          src={banner}
          alt="Notices"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
        <div className="relative container-default py-16 md:py-24 text-white">
          <motion.h1 {...fadeUp(0)} className="text-3xl md:text-5xl font-extrabold drop-shadow">
            Notices & Announcements
          </motion.h1>
          <motion.p {...fadeUp(0.06)} className="mt-3 max-w-3xl text-white/90">
            Admissions, examinations, events and circulars — find the latest updates here.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <Section className="pt-6" subtitle="">
        <div className="rounded-2xl border bg-white p-4 md:p-5">
          <div className="grid md:grid-cols-4 gap-3">
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-sjslate/70">Search</label>
              <input
                value={q}
                onChange={e=>{ setQ(e.target.value); setVisible(PAGE_SIZE) }}
                placeholder="Search title or summary…"
                className="mt-1 w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sjsky/50"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-sjslate/70">Category</label>
              <select
                value={cat}
                onChange={e=>{ setCat(e.target.value); setVisible(PAGE_SIZE) }}
                className="mt-1 w-full rounded-xl border px-3 py-2 bg-white"
              >
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-sjslate/70">Year</label>
                <select
                  value={yr}
                  onChange={e=>{ setYr(e.target.value); setVisible(PAGE_SIZE) }}
                  className="mt-1 w-full rounded-xl border px-3 py-2 bg-white"
                >
                  {years.map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-sjslate/70">Sort</label>
                <select
                  value={sort}
                  onChange={e=>{ setSort(e.target.value); setVisible(PAGE_SIZE) }}
                  className="mt-1 w-full rounded-xl border px-3 py-2 bg-white"
                >
                  <option>Newest</option>
                  <option>Oldest</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mt-4 text-sm text-sjslate/70">
          <div>{filtered.length} result{filtered.length!==1?'s':''}</div>
          <a className="text-sjblue underline" href="/notices">View archive</a>
        </div>

        {/* Grid of cards */}
        <div className="mt-4 grid md:grid-cols-2 gap-6">
          {show.map((n, i) => (
            <motion.article
              key={n.id ?? i}
              {...fadeUp(i * 0.04)}
              className="rounded-2xl border bg-white p-5 hover:shadow-soft transition-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm text-sjred font-semibold">{formatDate(n.date)}</div>
                  <h3 className="mt-1 font-semibold text-sjnavy">{n.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {isNew(n.date) && (
                    <span className="inline-flex items-center rounded-md bg-sjred/10 text-sjred text-xs font-semibold px-2 py-1">NEW</span>
                  )}
                  <span className="inline-flex items-center rounded-md bg-sjblue/10 text-sjblue text-xs font-medium px-2 py-1">
                    {n.category || 'General'}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm text-sjslate/80 line-clamp-3">{n.summary}</p>

              <div className="mt-4 flex gap-3">
                {n.link ? (
                  <a href={n.link} target="_blank" rel="noreferrer" className="btn-primary">Open</a>
                ) : (
                  <a href="/notices" className="btn-primary">Read</a>
                )}
                <a href="/contact" className="btn-outline">Enquiry</a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border bg-white p-8 text-center text-sjslate/70 mt-6">
            No notices found. Try clearing filters or searching different keywords.
          </div>
        )}

        {/* Load more */}
        {visible < filtered.length && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setVisible(v => v + PAGE_SIZE)}
              className="btn-outline"
            >
              Load more
            </button>
          </div>
        )}
      </Section>
    </>
  )
}
