// src/pages/About.jsx
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Section from '../components/Section'

// Use your real photos when ready
import heroImg from '../assets/main-building.jpg'
import chairmanImg from '../assets/faculty-group.jpg'
import principalImg from '../assets/campus-hall.jpg'
import building1 from '../assets/main-building.jpg'
import building2 from '../assets/campus-hall.jpg'
import building3 from '../assets/campus-playground.jpg'

// Reusable animation helpers
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay }
})
const slideLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay }
})
const slideRight = (delay = 0) => ({
  initial: { opacity: 0, x: 28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay }
})

export default function About() {
  // Parallax on hero image
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.06, 1])

  return (
    <>
      {/* Hero Banner with parallax + tint */}
      <section ref={heroRef} className="relative overflow-hidden rounded-none md:rounded-3xl">
        <motion.img
          src={heroImg}
          alt="SJ Mahavidyalaya Campus"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y: heroY, scale: heroScale }}
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
        <div className="relative container-default py-24 md:py-32 text-white">
          <motion.h1
            {...fadeUp(0)}
            className="text-3xl md:text-5xl font-extrabold drop-shadow"
          >
            About SJ Mahavidyalaya
          </motion.h1>
          <motion.p
            {...fadeUp(0.08)}
            className="mt-3 max-w-3xl text-white/90"
          >
            A student-centric institution fostering academic excellence, values and innovation.
          </motion.p>
        </div>
      </section>

      {/* Chairman's Message */}
      <Section eyebrow="LEADERSHIP" title="Chairman’s Message" subtitle="Words of guidance and vision for the institution.">
        <div className="grid md:grid-cols-5 gap-6 items-start">
          <motion.img
            src={chairmanImg}
            alt="Chairman"
            className="md:col-span-2 h-64 w-full object-cover rounded-2xl border"
            {...slideLeft(0)}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          />
          <motion.div className="md:col-span-3" {...slideRight(0.05)}>
            <p className="text-sjslate/80">
              At SJ Mahavidyalaya, we believe education is a commitment to nation building.
              Our goal is to nurture responsible citizens with a strong academic foundation,
              character, and a spirit of service. We constantly upgrade our infrastructure,
              enrich our curriculum, and support each learner to discover their potential.
            </p>
            <div className="mt-4">
              <div className="font-bold text-sjnavy">Chairman</div>
              <div className="text-sm text-sjslate/70">SJ Mahavidyalaya</div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Principal's Message (reversed) */}
      <Section title="Principal’s Message" subtitle="Academic leadership focused on outcomes and values.">
        <div className="grid md:grid-cols-5 gap-6 items-start">
          <motion.div className="md:col-span-3 order-2 md:order-1" {...slideLeft(0)}>
            <p className="text-sjslate/80">
              We strive to provide an inclusive, engaging and outcome-based learning environment.
              Along with classroom teaching, our clubs, projects and outreach initiatives help
              students gain essential skills for life and work. I invite you to explore our
              programmes and be part of a vibrant community.
            </p>
            <div className="mt-4">
              <div className="font-bold text-sjnavy">Principal</div>
              <div className="text-sm text-sjslate/70">SJ Mahavidyalaya</div>
            </div>
          </motion.div>
          <motion.img
            src={principalImg}
            alt="Principal"
            className="md:col-span-2 order-1 md:order-2 h-64 w-full object-cover rounded-2xl border"
            {...slideRight(0.05)}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          />
        </div>
      </Section>

      {/* Brief History - animated timeline */}
      <Section eyebrow="HERITAGE" title="Brief History" subtitle="A snapshot of our journey.">
        <div className="relative p-6 rounded-2xl border bg-white overflow-hidden">
          {/* Animated vertical line */}
          <motion.div
            className="hidden md:block absolute left-6 top-6 bottom-6 w-[2px] origin-top bg-sjblue/20"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          <div className="space-y-6">
            {[
              {year: '2002', text: 'Foundation of SJ Mahavidyalaya with a vision to provide accessible higher education.'},
              {year: '2008', text: 'Expansion of Science and Arts streams; library and laboratories upgraded.'},
              {year: '2015', text: 'Launch of professional programmes and community outreach initiatives.'},
              {year: '2022', text: 'Digital learning facilities, smart classrooms and student support services strengthened.'},
            ].map((item, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.05)}
                className="md:pl-10 relative"
              >
                {/* Pop-in bullet */}
                <motion.span
                  className="hidden md:block absolute left-4 top-2 w-3 h-3 rounded-full bg-sjblue shadow"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
                />
                <div className="text-sjred font-semibold">{item.year}</div>
                <div className="text-sjslate/80">{item.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Aims & Objectives */}
      <Section eyebrow="VISION" title="Aims & Objectives" subtitle="What guides us every day.">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            'Deliver outcome-based, value-oriented education.',
            'Foster research mindset, creativity and problem-solving.',
            'Promote discipline, inclusivity and social responsibility.',
            'Enable holistic growth through sports, clubs and outreach.',
            'Continuously improve infrastructure and teaching practices.',
            'Strengthen industry & community partnerships.'
          ].map((aim, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.03)}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="rounded-2xl border bg-white p-5 flex items-start gap-3"
            >
              <div className="mt-0.5 text-sjblue text-xl">✔︎</div>
              <p className="text-sjslate/85">{aim}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Buildings Gallery */}
      <Section eyebrow="INFRASTRUCTURE" title="Buildings & Facilities" subtitle="A campus designed for learning and growth.">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {img: building1, title: 'Academic Block'},
            {img: building2, title: 'Library & Reading Hall'},
            {img: building3, title: 'Sports Ground & Play Area'},
          ].map((b, i) => (
            <motion.div
              key={i}
              {...fadeUp(i * 0.05)}
              className="overflow-hidden rounded-2xl border bg-white group"
            >
              <div className="relative">
                <motion.img
                  src={b.img}
                  alt={b.title}
                  className="h-56 w-full object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.35 }}
                />
                <motion.div
                  className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-semibold text-sjnavy"
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  {b.title}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  )
}
