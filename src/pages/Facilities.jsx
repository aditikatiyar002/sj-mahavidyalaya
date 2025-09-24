import React, { useMemo, useState } from 'react'
import Section from '../components/Section'
import facilitiesRaw from '../data/facilities.json'

const FACILITIES = (facilitiesRaw?.items) || []
const FAQ = (facilitiesRaw?.faq) || []

const CATEGORIES = ['All', ...Array.from(new Set(FACILITIES.map(f => f.category)))]

export default function Facilities() {
  const [activeCat, setActiveCat] = useState('All')
  const filtered = useMemo(
    () => (activeCat === 'All' ? FACILITIES : FACILITIES.filter(f => f.category === activeCat)),
    [activeCat]
  )

  return (
    <>
      <Section eyebrow="CAMPUS LIFE" title="Campus Facilities" subtitle="Spaces and services that make learning effective, inclusive and enjoyable.">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-xl border ${activeCat === cat ? 'bg-sjnavy text-white' : 'bg-white hover:bg-sjpaper text-sjnavy'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {filtered.map((it, i) => (
            <div key={i} className="rounded-2xl border bg-white overflow-hidden hover:shadow-soft transition-shadow">
              {it.img && (
                <div className="relative">
                  <img src={it.img} alt={it.title} className="h-40 w-full object-cover" />
                  {it.category && (
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-semibold text-sjnavy">
                      {it.category}
                    </div>
                  )}
                </div>
              )}
              <div className="p-5">
                <h4 className="text-lg font-bold text-sjnavy">{it.title}</h4>
                <div className="text-sm text-sjslate/70 mt-0.5">
                  {it.location || 'On Campus'}{it.hours ? ` • ${it.hours}` : ''}
                </div>
                <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
                  {(it.features || []).slice(0, 6).map((f, ix) => <li key={ix}>• {f}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  {(it.downloads || []).map((d, ix) => (
                    <a key={ix} className="btn-outline" href={d.href} target="_blank" rel="noreferrer">⬇ {d.label}</a>
                  ))}
                  <a className="btn-primary" href="/contact">Enquire / Booking</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Frequently Asked Questions">
        <div className="grid md:grid-cols-2 gap-4">
          {FAQ.map((f, i) => (
            <details key={i} className="rounded-2xl border bg-white open:shadow-soft">
              <summary className="cursor-pointer list-none p-4 md:p-5 border-b bg-sjpaper rounded-t-2xl font-semibold text-sjnavy">
                {f.q}
              </summary>
              <div className="p-4 md:p-5 text-sjslate/85">{f.a}</div>
            </details>
          ))}
        </div>
      </Section>
    </>
  )
}


// // src/pages/Facilities.jsx
// import React, { useMemo, useRef, useState, useEffect } from 'react'
// import { motion, AnimatePresence, useInView } from 'framer-motion'
// \1
// import facilitiesRaw from '../data/facilities.json'

// // Images already in your project
// import heroImg from '../assets/main-building.jpg'
// import building from '../assets/main-building.jpg'
// import campusHall from '../assets/campus-hall.jpg'
// import campusPlay from '../assets/campus-playground.jpg'
// import facultyGroup from '../assets/faculty-group.jpg'

// // -------------------------
// // Small helpers & motions
// // -------------------------
// const fadeUp = (delay = 0) => ({
//   initial: { opacity: 0, y: 16 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: '-100px' },
//   transition: { duration: 0.55, delay }
// })

// function useCountUp(target, start, duration = 1600) {
//   const [val, setVal] = useState(0)
//   useEffect(() => {
//     if (!start) return
//     let raf, t0
//     const tick = (t) => {
//       if (!t0) t0 = t
//       const p = Math.min((t - t0) / duration, 1)
//       setVal(Math.floor(target * p))
//       if (p < 1) raf = requestAnimationFrame(tick)
//     }
//     raf = requestAnimationFrame(tick)
//     return () => cancelAnimationFrame(raf)
//   }, [target, start, duration])
//   return val
// }

// // -------------------------
// // Data
// // -------------------------
// const CATEGORIES = [
//   'All',
//   'Academic',
//   'Amenities',
//   'Sports & Recreation',
//   'Clubs & NCC',
//   'Residential & Transport',
//   'Digital Infrastructure',
//   'Student Support',
//   'Safety & Accessibility',
// ]

// const FACILITIES = (facilitiesRaw?.items) || []
// ,
//     downloads: [{ label: 'Library Rules (PDF)', href: '#' }],
//     contact: { name: 'Librarian', email: 'library@sjmahavidyalaya.edu' },
//     gallery: [campusHall, building],
//   },
//   {
//     category: 'Academic',
//     title: 'Computer Center',
//     img: building,
//     hours: 'Mon–Sat: 10:00 AM – 5:00 PM',
//     location: 'Academic Block, 1st Floor',
//     features: [
//       'Projector-enabled lab',
//       'High-speed internet',
//       'Workshops & practicals',
//     ],
//     downloads: [{ label: 'Lab Usage Guidelines (PDF)', href: '#' }],
//     contact: { name: 'Lab In-charge', email: 'lab@sjmahavidyalaya.edu' },
//     gallery: [building, campusHall],
//   },
//   {
//     category: 'Academic',
//     title: 'Science Laboratories',
//     img: facultyGroup,
//     hours: 'As per timetable',
//     location: 'Science Block',
//     features: [
//       'Chemistry, Physics, Zoology, Botany',
//       'Safety-first environment',
//       'Demonstrations & practicals',
//     ],
//     downloads: [{ label: 'Lab Manual (PDF)', href: '#' }],
//     contact: { name: 'HoD (Sciences)', email: 'science@sjmahavidyalaya.edu' },
//     gallery: [facultyGroup, campusHall],
//   },
//   {
//     category: 'Academic',
//     title: 'Seminar Hall / Auditorium',
//     img: campusHall,
//     hours: 'As scheduled',
//     location: 'Main Block',
//     features: [
//       'Audio-visual setup',
//       'Seminars & guest lectures',
//       'Student presentations',
//     ],
//     downloads: [{ label: 'Hall Booking Form', href: '#' }],
//     contact: { name: 'Office', email: 'office@sjmahavidyalaya.edu' },
//     gallery: [campusHall, building],
//   },

//   // Amenities
//   {
//     category: 'Amenities',
//     title: 'Cafeteria',
//     img: campusPlay,
//     hours: 'Mon–Sat: 9:30 AM – 4:30 PM',
//     location: 'Near Main Block',
//     features: ['Hygienic snacks & meals', 'Tea/coffee counter', 'Water coolers'],
//     downloads: [],
//     contact: { name: 'Canteen Manager', email: 'canteen@sjmahavidyalyalaya.edu' },
//     gallery: [campusPlay, building],
//   },
//   {
//     category: 'Amenities',
//     title: 'Medical Room / First-aid',
//     img: building,
//     hours: 'Mon–Sat: 10:00 AM – 4:00 PM',
//     location: 'Ground Floor, Main Block',
//     features: ['First-aid & basic care', 'Emergency support', 'Health talks'],
//     downloads: [],
//     contact: { name: 'Nodal Officer', email: 'health@sjmahavidyalaya.edu' },
//     gallery: [building],
//   },
//   {
//     category: 'Amenities',
//     title: 'Stationery & Print Centre',
//     img: campusHall,
//     hours: 'Mon–Sat: 9:30 AM – 4:30 PM',
//     location: 'Academic Block',
//     features: ['Printing & photocopy', 'Lamination', 'Stationery supplies'],
//     downloads: [],
//     contact: { name: 'Centre Desk', email: 'print@sjmahavidyalaya.edu' },
//     gallery: [campusHall],
//   },
//   {
//     category: 'Amenities',
//     title: 'Prayer / Quiet Room',
//     img: facultyGroup,
//     hours: 'Mon–Sat: 9:30 AM – 4:30 PM',
//     location: 'Main Block, 2nd Floor',
//     features: ['Silent study & reflection', 'Supervised access'],
//     downloads: [],
//     contact: { name: 'Office', email: 'office@sjmahavidyalaya.edu' },
//     gallery: [facultyGroup],
//   },

//   // Sports & Recreation
//   {
//     category: 'Sports & Recreation',
//     title: 'Sports Ground & Track',
//     img: campusPlay,
//     hours: 'Morning & Evening slots',
//     location: 'Sports Complex',
//     features: ['Cricket, Football', 'Athletics, Kabaddi', 'Annual Sports Meet'],
//     downloads: [{ label: 'Ground Booking Form', href: '#' }],
//     contact: { name: 'Sports Officer', email: 'sports@sjmahavidyalaya.edu' },
//     gallery: [campusPlay, building],
//   },
//   {
//     category: 'Sports & Recreation',
//     title: 'Indoor Games',
//     img: campusHall,
//     hours: 'As scheduled',
//     location: 'Activity Room',
//     features: ['Badminton, TT (as available)', 'Chess, Carrom'],
//     downloads: [],
//     contact: { name: 'Sports Officer', email: 'sports@sjmahavidyalaya.edu' },
//     gallery: [campusHall],
//   },

//   // Clubs & NCC
//   {
//     category: 'Clubs & NCC',
//     title: 'NCC – UP 55 Battalion',
//     img: facultyGroup,
//     hours: 'As notified',
//     location: 'Parade Ground',
//     features: ['Senior Division', 'Drill & camps', 'Community service'],
//     downloads: [{ label: 'Enrollment Form', href: '#' }],
//     contact: { name: 'ANO', email: 'ncc@sjmahavidyalaya.edu' },
//     gallery: [facultyGroup, campusPlay],
//   },
//   {
//     category: 'Clubs & NCC',
//     title: 'Clubs & Societies',
//     img: campusHall,
//     hours: 'After classes',
//     location: 'Across campus',
//     features: ['Cultural, Literary, Tech, Eco', 'Fests & competitions'],
//     downloads: [],
//     contact: { name: 'Cultural Cell', email: 'clubs@sjmahavidyalaya.edu' },
//     gallery: [campusHall],
//   },

//   // Residential & Transport
//   {
//     category: 'Residential & Transport',
//     title: 'Hostels (if applicable)',
//     img: building,
//     hours: 'As per rules',
//     location: 'Residential Block',
//     features: ['Warden & caretakers', 'Study hours & quiet time', 'Mess & recreation (if available)'],
//     downloads: [{ label: 'Hostel Rules (PDF)', href: '#' }],
//     contact: { name: 'Warden Office', email: 'hostel@sjmahavidyalaya.edu' },
//     gallery: [building],
//   },
//   {
//     category: 'Residential & Transport',
//     title: 'Transport / College Bus',
//     img: campusPlay,
//     hours: 'Route-wise schedule',
//     location: 'Campus Gate',
//     features: ['Fixed routes & stops', 'Contact driver/office', 'Safety-first'],
//     downloads: [{ label: 'Bus Routes (PDF)', href: '#' }],
//     contact: { name: 'Transport Desk', email: 'transport@sjmahavidyalaya.edu' },
//     gallery: [campusPlay],
//   },

//   // Digital Infrastructure
//   {
//     category: 'Digital Infrastructure',
//     title: 'Wi-Fi Campus & E-Resources',
//     img: building,
//     hours: '24×7 (zones)',
//     location: 'Campus-wide',
//     features: ['Wi-Fi zones', 'ERP/LMS access', 'E-journals & databases'],
//     downloads: [{ label: 'Acceptable Use Policy', href: '#' }],
//     contact: { name: 'IT Support', email: 'it@sjmahavidyalaya.edu' },
//     gallery: [building, campusHall],
//   },

//   // Student Support
//   {
//     category: 'Student Support',
//     title: 'Counselling & Mentorship',
//     img: facultyGroup,
//     hours: 'By appointment',
//     location: 'Counselling Cell',
//     features: ['Academic & personal counselling', 'Mentor-mentee system'],
//     downloads: [{ label: 'Appointment Form', href: '#' }],
//     contact: { name: 'Counsellor', email: 'counselling@sjmahavidyalaya.edu' },
//     gallery: [facultyGroup],
//   },
//   {
//     category: 'Student Support',
//     title: 'Anti-Ragging & Grievance',
//     img: campusHall,
//     hours: 'Office hours',
//     location: 'Admin Block',
//     features: ['Undertaking (online)', 'Grievance redressal'],
//     downloads: [{ label: 'Anti-Ragging Undertaking', href: '#' }],
//     contact: { name: 'Anti-Ragging Cell', email: 'safety@sjmahavidyalaya.edu' },
//     gallery: [campusHall],
//   },

//   // Safety & Accessibility
//   {
//     category: 'Safety & Accessibility',
//     title: 'CCTV & Fire Safety',
//     img: building,
//     hours: '24×7 monitoring',
//     location: 'Campus-wide',
//     features: ['CCTV coverage', 'Fire extinguishers', 'Emergency procedures'],
//     downloads: [],
//     contact: { name: 'Security Office', email: 'security@sjmahavidyalaya.edu' },
//     gallery: [building],
//   },
//   {
//     category: 'Safety & Accessibility',
//     title: 'Accessible Campus',
//     img: campusHall,
//     hours: '—',
//     location: 'Key buildings',
//     features: ['Ramps/lifts', 'Accessible washrooms', 'Priority support'],
//     downloads: [],
//     contact: { name: 'Admin Office', email: 'office@sjmahavidyalaya.edu' },
//     gallery: [campusHall],
//   },
// ]

// const FAQ = (facilitiesRaw?.faq) || []
// // -------------------------
// // Lightbox / Details Modal
// // -------------------------
// function DetailsModal({ open, onClose, facility }) {
//   const [idx, setIdx] = useState(0)
//   useEffect(() => setIdx(0), [facility])
//   if (!open || !facility) return null
//   const imgs = facility.gallery?.length ? facility.gallery : [facility.img]

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
//         onClick={onClose}
//         initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//       />
//       <motion.div
//         className="fixed inset-0 z-[90] grid place-items-center p-4"
//         initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
//       >
//         <div className="max-w-4xl w-full rounded-2xl bg-white border shadow-soft overflow-hidden">
//           <div className="relative">
//             <img src={imgs[idx]} alt={facility.title} className="w-full h-72 md:h-96 object-cover" />
//             {imgs.length > 1 && (
//               <>
//                 <button
//                   className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full w-10 h-10 border"
//                   onClick={() => setIdx((idx - 1 + imgs.length) % imgs.length)}
//                 >‹</button>
//                 <button
//                   className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full w-10 h-10 border"
//                   onClick={() => setIdx((idx + 1) % imgs.length)}
//                 >›</button>
//               </>
//             )}
//           </div>
//           <div className="p-5">
//             <div className="flex items-start justify-between gap-4">
//               <div>
//                 <h3 className="text-xl font-bold text-sjnavy">{facility.title}</h3>
//                 <div className="text-sm text-sjslate/70 mt-0.5">{facility.location} • {facility.hours}</div>
//               </div>
//               <button className="px-3 py-1.5 rounded-lg border hover:bg-sjpaper" onClick={onClose}>Close</button>
//             </div>

//             <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
//               {facility.features.map((f, i) => <li key={i}>• {f}</li>)}
//             </ul>

//             <div className="mt-4 flex flex-wrap gap-3">
//               {facility.downloads?.map((d, i) => (
//                 <a key={i} className="btn-outline" href={d.href} target="_blank">⬇ {d.label}</a>
//               ))}
//               <a className="btn-primary" href="/contact">Enquire / Booking</a>
//             </div>

//             {imgs.length > 1 && (
//               <div className="mt-5 flex gap-3 overflow-x-auto">
//                 {imgs.map((g, i) => (
//                   <button key={i} onClick={() => setIdx(i)} className={`h-16 aspect-video rounded-lg overflow-hidden border ${i===idx ? 'ring-2 ring-sjblue' : ''}`}>
//                     <img src={g} alt="" className="w-full h-full object-cover" />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </motion.div>
//     </AnimatePresence>
//   )
// }

// // -------------------------
// // Stateless card
// // -------------------------
// function FacilityCard({ item, onOpen }) {
//   return (
//     <motion.div
//       {...fadeUp(0.05)}
//       className="rounded-2xl border bg-white overflow-hidden hover:shadow-soft transition-shadow"
//     >
//       <div className="relative">
//         <img src={item.img} alt={item.title} className="h-40 w-full object-cover" />
//         <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-sm font-semibold text-sjnavy">
//           {item.category}
//         </div>
//       </div>
//       <div className="p-5">
//         <h4 className="text-lg font-bold text-sjnavy">{item.title}</h4>
//         <div className="text-sm text-sjslate/70 mt-0.5">{item.location} • {item.hours}</div>
//         <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
//           {item.features.slice(0, 4).map((f, i) => <li key={i}>• {f}</li>)}
//         </ul>
//         <div className="mt-4 flex flex-wrap gap-3">
//           <button className="btn-primary" onClick={() => onOpen(item)}>View Details</button>
//           {item.downloads?.[0] && (
//             <a className="btn-outline" href={item.downloads[0].href} target="_blank">Download</a>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// // -------------------------
// // Main Page
// // -------------------------
// export default function Facilities() {
//   const [activeCat, setActiveCat] = useState('All')
//   const [openItem, setOpenItem] = useState(null)

//   const filtered = useMemo(() => {
//     if (activeCat === 'All') return FACILITIES
//     return FACILITIES.filter(f => f.category === activeCat)
//   }, [activeCat])

//   // Counters visibility
//   const statsRef = useRef(null)
//   const inView = useInView(statsRef, { once: true, margin: '-120px' })

//   const books = useCountUp(50000, inView, 1400)
//   const labs = useCountUp(6, inView, 1200)
//   const clubs = useCountUp(15, inView, 1200)
//   const sports = useCountUp(12, inView, 1200)

//   return (
//     <>
//       {/* Hero */}
//       <section className="relative overflow-hidden rounded-none md:rounded-3xl">
//         <motion.img
//           src={heroImg}
//           alt="Facilities"
//           className="absolute inset-0 w-full h-full object-cover"
//           initial={{ scale: 1.06, opacity: 0.85 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 12, ease: 'easeOut' }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
//         <div className="relative container-default py-20 md:py-28 text-white">
//           <motion.h1 {...fadeUp(0)} className="text-3xl md:text-5xl font-extrabold drop-shadow">
//             Campus Facilities
//           </motion.h1>
//           <motion.p {...fadeUp(0.08)} className="mt-3 max-w-3xl text-white/90">
//             Spaces and services that make learning effective, inclusive and enjoyable.
//           </motion.p>

//           {/* Quick chips */}
//           <motion.div {...fadeUp(0.15)} className="mt-6 flex flex-wrap gap-2">
//             {['Wi-Fi Campus', 'NCC Unit', 'Auditorium', 'Sports Ground', 'Counselling Cell'].map((c, i) => (
//               <span key={i} className="px-3 py-1.5 rounded-full bg-white/90 text-sjnavy text-sm border">{c}</span>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Animated Counters */}
//       <div ref={statsRef} className="container-default mt-8">
//         <div className="rounded-3xl border bg-gradient-to-r from-sjnavy to-sjblue text-white p-6 md:p-8 shadow-soft">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             <Stat label="Books & Journals" value={books} suffix="+" />
//             <Stat label="Science Labs" value={labs} suffix="+" />
//             <Stat label="Clubs & Societies" value={clubs} suffix="+" />
//             <Stat label="Sports Events / Year" value={sports} suffix="+" />
//           </div>
//         </div>
//       </div>

//       {/* Category Tabs */}
//       <Section title="Explore Facilities" subtitle="Filter by category and open details for photos, features, and downloads.">
//         <div className="flex flex-wrap gap-2">
//           {CATEGORIES.map(cat => (
//             <button
//               key={cat}
//               onClick={() => setActiveCat(cat)}
//               className={`px-4 py-2 rounded-xl border ${activeCat === cat ? 'bg-sjnavy text-white' : 'bg-white hover:bg-sjpaper text-sjnavy'}`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Cards */}
//         <div className="mt-6 grid md:grid-cols-2 gap-6">
//           {filtered.map((it, i) => (
//             <FacilityCard key={i} item={it} onOpen={setOpenItem} />
//           ))}
//         </div>
//       </Section>

//       {/* Map + Downloads & Contacts */}
//       <Section eyebrow="FIND US" title="Campus Map & Contacts" subtitle="Locate key facilities and reach out to in-charge staff.">
//         <div className="grid lg:grid-cols-2 gap-6">
//           {/* Map */}
//           <div className="rounded-2xl border overflow-hidden h-80">
//             <iframe
//               title="SJ Mahavidyalaya Location"
//               className="w-full h-full"
//               loading="lazy"
//               allowFullScreen
//               referrerPolicy="no-referrer-when-downgrade"
//               src={`https://www.google.com/maps?q=Ramaipur%20Kanpur&output=embed`}
//             />
//           </div>
//           {/* Contacts / Downloads */}
//           <div className="rounded-2xl border bg-white p-6">
//             <div className="font-semibold text-sjnavy">Facility Contacts</div>
//             <ul className="mt-2 text-sm text-sjslate/85 grid sm:grid-cols-2 gap-x-6">
//               <li>Library — <a className="text-sjblue underline" href="mailto:library@sjmahavidyalaya.edu">library@sjmahavidyalaya.edu</a></li>
//               <li>Sports — <a className="text-sjblue underline" href="mailto:sports@sjmahavidyalaya.edu">sports@sjmahavidyalaya.edu</a></li>
//               <li>IT/ERP — <a className="text-sjblue underline" href="mailto:it@sjmahavidyalaya.edu">it@sjmahavidyalaya.edu</a></li>
//               <li>NCC — <a className="text-sjblue underline" href="mailto:ncc@sjmahavidyalaya.edu">ncc@sjmahavidyalaya.edu</a></li>
//               <li>Counselling — <a className="text-sjblue underline" href="mailto:counselling@sjmahavidyalaya.edu">counselling@sjmahavidyalaya.edu</a></li>
//               <li>Office — <a className="text-sjblue underline" href="mailto:office@sjmahavidyalaya.edu">office@sjmahavidyalaya.edu</a></li>
//             </ul>

//             <div className="mt-5 font-semibold text-sjnavy">Downloads</div>
//             <div className="mt-2 flex flex-wrap gap-3">
//               <a className="btn-outline" href="#">Prospectus (PDF)</a>
//               <a className="btn-outline" href="#">Library Rules</a>
//               <a className="btn-outline" href="#">Bus Routes</a>
//               <a className="btn-outline" href="#">Anti-Ragging Undertaking</a>
//             </div>
//           </div>
//         </div>
//       </Section>

//       {/* FAQ */}
//       <Section eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Your quick answers regarding facilities, rules and bookings.">
//         <div className="grid md:grid-cols-2 gap-4">
//           {FAQ.map((f, i) => (
//             <motion.details
//               key={i}
//               {...fadeUp(i * 0.05)}
//               className="rounded-2xl border bg-white open:shadow-soft"
//             >
//               <summary className="cursor-pointer list-none p-4 md:p-5 border-b bg-sjpaper rounded-t-2xl font-semibold text-sjnavy">
//                 {f.q}
//               </summary>
//               <div className="p-4 md:p-5 text-sjslate/85">{f.a}</div>
//             </motion.details>
//           ))}
//         </div>
//         <div className="mt-6">
//           <a className="btn-primary" href="/contact">Can’t find your answer? Contact us</a>
//         </div>
//       </Section>

//       {/* Details Modal */}
//       <DetailsModal open={!!openItem} onClose={() => setOpenItem(null)} facility={openItem} />
//     </>
//   )
// }

// // Small stat chip component
// function Stat({ label, value, suffix = '' }) {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="w-12 h-12 rounded-xl bg-white/20 grid place-items-center text-lg">★</div>
//       <div>
//         <div className="text-2xl font-extrabold">{value.toLocaleString()}{suffix}</div>
//         <div className="text-white/85 text-sm">{label}</div>
//       </div>
//     </div>
//   )
// }
