// src/components/FacilityTabs.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Images you already have
import campusPlay from '../assets/campus-playground.jpg'
import campusHall from '../assets/campus-hall.jpg'
import building from '../assets/main-building.jpg'
import facultyGroup from '../assets/faculty-group.jpg'

const SECTIONS = [
  {
    key: 'library',
    title: 'Library',
    img: campusHall,
    desc:
      'The Central Library supports teaching and research with a rich collection and quiet study spaces.',
    points: [
      '50,000+ books & journals',
      'Archive with rare artefacts and photographs',
      'Open access, reading room & reference section',
      'Library automation in progress',
    ],
  },
  {
    key: 'computer',
    title: 'Computer Center',
    img: building,
    desc:
      'Modern computing labs with guided practicals, internet access and e-learning resources.',
    points: [
      'Well-equipped lab with projectors',
      'High-speed internet for students',
      'Hands-on sessions and workshops',
    ],
  },
  {
    key: 'sports',
    title: 'Sports Activities',
    img: campusPlay,
    desc:
      'Ample space for field & track events; annual meets cultivate sportsmanship and teamwork.',
    points: [
      'Annual Football & Cricket tournaments',
      'Inter-faculty Badminton & Athletics',
      'Well-maintained grounds',
    ],
  },
  {
    key: 'extracurricular',
    title: 'Extracurricular Activities',
    img: facultyGroup,
    desc:
      'Vibrant student life with clubs and societies that encourage leadership and creativity.',
    points: [
      'Cultural, Literary, Tech & Eco clubs',
      'Community service & outreach',
      'Fests, exhibitions and competitions',
    ],
  },
  {
    key: 'spirituality',
    title: 'Spirituality / Values',
    img: campusHall,
    desc:
      'Value education and wellness programmes that nurture integrity, empathy and responsibility.',
    points: [
      'Counselling & mentorship',
      'Yoga/meditation sessions',
      'Seminars on ethics & citizenship',
    ],
  },
]

/**
 * Props:
 * - eyebrow, title, subtitle: heading texts
 * - id: optional anchor id
 * - sections: override default sections
 */
export default function FacilityTabs({
  eyebrow = 'EXPLORE',
  title = 'Discover at a Glance',
  subtitle = 'Jump directly to Courses, Faculty, or Extra-Curricular life.',
  id = 'facilities',
  sections = SECTIONS,
}) {
  const [active, setActive] = useState(0)
  const current = sections[active]

  return (
    <section id={id} className="container-default">
      {/* Heading block (like your screenshot) */}
      <div className="mb-6 md:mb-8">
        <div className="text-sjred font-semibold tracking-wider uppercase text-sm">{eyebrow}</div>
        <h3 className="text-2xl md:text-3xl font-bold text-sjnavy mt-1">{title}</h3>
        <p className="text-sjslate/80 mt-1 max-w-3xl">{subtitle}</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Left: vertical tabs */}
        <div className="rounded-2xl border bg-white p-2 md:col-span-1">
          <div className="space-y-2">
            {sections.map((s, i) => (
              <button
                key={s.key}
                onClick={() => setActive(i)}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition
                  ${i === active
                    ? 'bg-sjnavy text-white shadow-sm'
                    : 'text-sjnavy hover:bg-sjpaper'}`}
                aria-current={i === active ? 'page' : undefined}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right: content card */}
        <div className="rounded-2xl border bg-white p-4 md:p-6 overflow-hidden md:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid md:grid-cols-5 gap-5 items-start">
                <motion.img
                  src={current.img}
                  alt={current.title}
                  className="md:col-span-2 h-56 w-full object-cover rounded-xl border"
                  initial={{ opacity: 0.85, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="md:col-span-3">
                  <h4 className="text-2xl font-bold text-sjnavy">{current.title}</h4>
                  <p className="mt-2 text-sjslate/80">{current.desc}</p>
                  {current.points?.length > 0 && (
                    <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
                      {current.points.map((p, idx) => (
                        <li key={idx}>• {p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
