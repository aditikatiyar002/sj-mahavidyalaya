// src/components/Hero.jsx
import React from 'react'
import { motion } from 'framer-motion'
import building from '../assets/mainheader.jpg' // change to any campus image you prefer


export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image with subtle Ken-Burns effect */}
      <motion.img
        src={building}
        alt="SJ Mahavidyalaya campus"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 14, ease: 'easeOut' }}
      />

      {/* Readability overlay (brand-tinted) */}
      <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/60 via-sjnavy/40 to-transparent" />

      {/* Content */}
      <div className="relative container-default py-24 md:py-32">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-4xl md:text-6xl font-extrabold text-white drop-shadow"
        >
          Welcome to <span className="text-sjblue">SJ Mahavidyalaya</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 max-w-2xl text-lg md:text-xl text-white/90"
        >
          A vibrant campus where academic excellence meets values and innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-7 flex flex-wrap gap-3"
        >
          <a href="#apply" className="inline-flex items-center rounded-xl bg-white text-sjnavy px-5 py-2.5 font-medium shadow-soft hover:bg-sjsky/90 hover:text-white transition">
            Apply Now
          </a>
          <a href="#programs" className="inline-flex items-center rounded-xl border border-white/80 text-white px-5 py-2.5 font-medium hover:bg-white/10 transition">
            Explore Programs
          </a>
        </motion.div>

        {/* Small stats/chips (optional, looks full & alive) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl"
        >
          {[
            ['30+','Experienced Faculty'],
            ['15+','Clubs & Societies'],
            ['100%','Anti-ragging Campus'],
          ].map(([num, label], i) => (
            <div key={i} className="rounded-xl bg-white/85 backdrop-blur px-4 py-3 shadow border border-white/40">
              <div className="text-sjnavy font-extrabold text-2xl leading-none">{num}</div>
              <div className="text-sjslate/80 text-sm mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative wave divider (echoes logo’s waves) */}
      <svg
        className="absolute -bottom-px left-0 w-full h-16 md:h-24"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,64 C320,128 1120,0 1440,64 L1440,100 L0,100 Z" fill="#0A3AA9" fillOpacity="0.08" />
        <path d="M0,80 C420,140 1020,20 1440,80 L1440,100 L0,100 Z" fill="#0A3AA9" fillOpacity="0.12" />
      </svg>
    </section>
  )
}
