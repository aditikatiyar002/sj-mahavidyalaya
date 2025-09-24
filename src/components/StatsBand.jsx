// src/components/StatsBand.jsx
import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

/** Count-up hook that starts only when the section is in view */
function useCountUp(end, start, duration = 1600) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf, t0
    const tick = (t) => {
      if (!t0) t0 = t
      const p = Math.min((t - t0) / duration, 1)
      setVal(Math.floor(p * end))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, start, duration])
  return val
}

/** A full-bleed band with background image + overlay + counters */
export default function StatsBand({
  background, // pass an image import
  title = 'Why SJ Mahavidyalaya',
  blurb = 'A premier institution focused on academic excellence, values and responsible citizenship.',
  items = [
    { icon: '🏆', value: 162, suffix: '+', label: 'Years Imparting Education' },
    { icon: '👩‍🏫', value: 50, suffix: '+', label: 'Faculties' },
    { icon: '👨‍🎓', value: 4000, suffix: '+', label: 'Students' },
    { icon: '📚', value: 6, suffix: '+', label: 'Available Courses' },
    { icon: '🎓', value: 1, suffix: '+', label: 'Professional Course' },
  ],
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })

  return (
    <section ref={ref} className="relative overflow-hidden rounded-3xl border shadow-soft">
      {/* Background */}
      {background && (
        <motion.img
          src={background}
          alt="Campus background"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.06, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 10, ease: 'easeOut' }}
        />
      )}
      {/* Brand overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/90 via-sjnavy/80 to-sjnavy/70 backdrop-blur-sm" />


      <div className="relative container-default py-10 md:py-14">
        <h3 className="text-2xl md:text-4xl font-extrabold text-white">{title}</h3>
        <div className="h-[2px] w-24 bg-white/70 mt-3 mb-5" />
        <p className="max-w-3xl text-white/90">{blurb}</p>

        <div className="my-6 h-px bg-white/30" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {items.map((it, i) => {
            const n = useCountUp(it.value, inView, 1300 + i * 120)
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex items-center gap-4"
              >
                <div className="flex-none w-14 h-14 rounded-full bg-white/15 backdrop-blur grid place-items-center text-2xl text-white">
                  <span aria-hidden>{it.icon}</span>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                    {n.toLocaleString()}
                    {it.suffix || ''}
                  </div>
                  <div className="text-white/85 text-sm">{it.label}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
