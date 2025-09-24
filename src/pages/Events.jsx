import React from 'react'
import Section from '../components/Section'
import eventsRaw from '../data/events.json'
import { list } from '../utils/normalize'

const events = list(eventsRaw)

export default function Events() {
  return (
    <>
      <Section eyebrow="HAPPENING NOW" title="College Events" subtitle="Ceremonies, competitions, seminars, fests, outreach and more.">
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((e, i) => (
            <article key={i} className="rounded-2xl border bg-white overflow-hidden hover:shadow-soft transition-shadow">
              {e.image && (
                <div className="relative">
                  <img src={e.image} alt={e.title} className="h-44 w-full object-cover" />
                  {e.date && (
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-semibold text-sjnavy">
                      {e.date}
                    </div>
                  )}
                </div>
              )}
              <div className="p-5">
                <h3 className="text-xl font-bold text-sjnavy">{e.title}</h3>
                {e.venue && <div className="text-sm text-sjslate/70 mt-0.5">Venue: {e.venue}</div>}
                {e.blurb && <p className="text-sjslate/85 mt-2">{e.blurb}</p>}
                <div className="mt-4 flex gap-3">
                  <a href="/contact" className="btn-outline">Enquire</a>
                  <a href="/notices" className="btn-primary">See Notice</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}


// import React from 'react'
// import { motion } from 'framer-motion'
// \1
// import eventsRaw from '../data/events.json'
// import { list } from '../utils/normalize'

// // Images you already have
// import banner from '../assets/campus-hall.jpg'
// import alt1 from '../assets/main-building.jpg'
// import alt2 from '../assets/campus-playground.jpg'

// const fade = (delay = 0) => ({
//   initial: { opacity: 0, y: 16 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: '-80px' },
//   transition: { duration: 0.5, delay }
// })

// const EVENTS = [
//   {
//     date: '2025-10-05',
//     title: 'Science Exhibition',
//     venue: 'Science Block',
//     img: alt1,
//     blurb: 'Student projects and live demos from Physics, Chemistry and Biology.',
//   },
//   {
//     date: '2025-11-14',
//     title: 'Cultural Fest',
//     venue: 'Main Stage & Auditorium',
//     img: alt2,
//     blurb: 'Music, dance, theatre and fine arts exhibition by college clubs.',
//   },
//   {
//     date: '2025-12-03',
//     title: 'Placement Drive',
//     venue: 'Training & Placement Cell',
//     img: alt1,
//     blurb: 'Company interactions, aptitude tests and on-spot interviews.',
//   },
//   {
//     date: '2026-01-26',
//     title: 'Republic Day Celebration',
//     venue: 'Grounds',
//     img: alt2,
//     blurb: 'Parade, flag hoisting and award felicitation.',
//   },
// ]

// export default function Events(){
//   const events = list(eventsRaw)
//   return (
//     <>
//       {/* Hero Banner */}
//       <section className="relative overflow-hidden rounded-none md:rounded-3xl">
//         <motion.img
//           src={banner}
//           alt="Events"
//           className="absolute inset-0 w-full h-full object-cover"
//           initial={{ scale: 1.06, opacity: 0.85 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 10, ease: 'easeOut' }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
//         <div className="relative container-default py-20 md:py-28 text-white">
//           <motion.h1 {...fade(0)} className="text-3xl md:text-5xl font-extrabold drop-shadow">
//             College Events
//           </motion.h1>
//           <motion.p {...fade(0.1)} className="mt-3 max-w-3xl text-white/90">
//             Ceremonies, competitions, seminars, fests, outreach and more throughout the year.
//           </motion.p>
//         </div>
//       </section>

//       {/* Events Grid */}
//       <Section eyebrow="HAPPENING NOW" title="Upcoming & Featured Events" subtitle="Mark your calendar and participate.">
//         <div className="grid md:grid-cols-2 gap-6">
//           {events.map((e, i) => (
//             <motion.article
//               key={i}
//               {...fade(i * 0.05)}
//               className="rounded-2xl border bg-white overflow-hidden hover:shadow-soft transition-shadow"
//             >
//               <div className="relative">
//                 <img src={e.img} alt={e.title} className="h-44 w-full object-cover" />
//                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-semibold text-sjnavy">
//                   {e.date}
//                 </div>
//               </div>
//               <div className="p-5">
//                 <h3 className="text-xl font-bold text-sjnavy">{e.title}</h3>
//                 <div className="text-sm text-sjslate/70 mt-0.5">Venue: {e.venue}</div>
//                 <p className="text-sjslate/85 mt-2">{e.blurb}</p>
//                 <div className="mt-4 flex gap-3">
//                   <a href="/contact" className="btn-outline">Enquire</a>
//                   <a href="/notices" className="btn-primary">See Notice</a>
//                 </div>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </Section>
//     </>
//   )
// }
