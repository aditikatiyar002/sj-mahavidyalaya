
import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Carousel({ slides = [], interval = 4500 }){
  const [index, setIndex] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(()=> setIndex(prev => (prev + 1) % slides.length), interval)
    return () => clearInterval(timerRef.current)
  }, [slides.length, interval])

  const prev = () => setIndex((index - 1 + slides.length) % slides.length)
  const next = () => setIndex((index + 1) % slides.length)

  if(!slides.length) return null

  return (
    <div className="relative overflow-hidden rounded-3xl border shadow-soft bg-white">
      <div className="relative h-[46vh] md:h-[60vh]">
        <AnimatePresence initial={false}>
          <motion.img
            key={index}
            src={slides[index]?.src}
            alt={slides[index]?.alt || ''}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2, scale: 1.02 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        {slides[index]?.caption && (
          <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-auto">
            <div className="backdrop-blur bg-black/30 text-white px-4 py-2 rounded-xl shadow">
              {slides[index]?.caption}
            </div>
          </div>
        )}
      </div>
      <button onClick={prev} aria-label="Previous slide" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-10 h-10 grid place-items-center shadow border">‹</button>
      <button onClick={next} aria-label="Next slide" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-10 h-10 grid place-items-center shadow border">›</button>
      <div className="absolute bottom-3 w-full flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={()=>setIndex(i)} className={`h-2.5 rounded-full transition-all ${i===index ? 'w-6 bg-sjred' : 'w-2.5 bg-white/70'}`} aria-label={`Go to slide ${i+1}`} />
        ))}
      </div>
    </div>
  )
}
