import React, { useMemo, useState } from 'react'
import Section from '../components/Section'
import courses from '../data/courses.json'
import coursesCmsRaw from '../data/courses_cms.json'
import { normalizeCourses } from '../utils/normalizeCourses'

const coursesObj = normalizeCourses(courses, coursesCmsRaw)

export default function Admissions() {
  const streams = Object.keys(coursesObj)
  const [active, setActive] = useState(streams[0] || '')
  const [query, setQuery] = useState('')

  const degrees = useMemo(
    () => Object.entries(coursesObj[active] || {}),
    [active]
  )

  const filteredDegrees = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return degrees
    return degrees
      .map(([deg, subs]) => [deg, subs.filter(s => s.toLowerCase().includes(q))])
      .filter(([, subs]) => subs.length)
  }, [degrees, query])

  return (
    <>
      <Section eyebrow="PROCESS" title="How to Apply" subtitle="Follow these steps to complete your application.">
        <div className="grid md:grid-cols-5 gap-4">
          {[
            ['Fill Application', 'Online/Offline application form.'],
            ['Attach Documents', 'Marksheets, ID, photos, caste/income.'],
            ['Pay Fees', 'As per programme & norms.'],
            ['Verification', 'Document verification at the office.'],
            ['Merit / Admission', 'Merit list & seat confirmation.'],
          ].map(([t, s], i) => (
            <div key={i} className="rounded-2xl border bg-white p-5">
              <div className="text-2xl font-extrabold text-sjblue">{i + 1}</div>
              <div className="font-semibold text-sjnavy mt-1">{t}</div>
              <div className="text-sm text-sjslate/80 mt-1">{s}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="PROGRAMMES" title="Courses & Subject Combinations" subtitle="Search subjects or browse by stream.">
        <div className="flex flex-wrap gap-2">
          {streams.map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`px-4 py-2 rounded-xl border ${active === s ? 'bg-sjnavy text-white' : 'bg-white hover:bg-sjpaper text-sjnavy'}`}
            >
              {s}
            </button>
          ))}
          <div className="ml-auto w-full md:w-80">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subject…"
              className="w-full rounded-xl border px-3 py-2"
            />
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {filteredDegrees.map(([degree, subjects]) => (
            <div key={degree} className="rounded-2xl border bg-white p-6">
              <div className="text-xl font-bold text-sjnavy">{degree}</div>
              {subjects?.length ? (
                <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
                  {subjects.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sjslate/70 text-sm">Subject combination as per norms.</p>
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}



// import React, { useMemo, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import Section from '../components/Section'
// import courses from '../data/courses.json'
// import coursesCmsRaw from '../data/courses_cms.json'
// import { normalizeCourses } from '../utils/normalizeCourses'
// import notices from '../data/notices.json'
// import banner from '../assets/main-building.jpg'
// import img1 from '../assets/campus-hall.jpg'
// import img2 from '../assets/campus-playground.jpg'

// const fadeUp = (d = 0) => ({
//   initial: { opacity: 0, y: 16 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, margin: '-100px' },
//   transition: { duration: 0.5, delay: d }
// })

// export default function Admissions(){
//   const coursesObj = normalizeCourses(courses, coursesCmsRaw)
//   const streams = Object.keys(coursesObj)
//   const [active, setActive] = useState(streams[0] || '')
//   const [query, setQuery] = useState('')

//   const degrees = useMemo(() => Object.entries(coursesObj[active] || {}), [active])
//   const filteredDegrees = useMemo(() => {
//     const q = query.trim().toLowerCase()
//     if (!q) return degrees
//     return degrees
//       .map(([deg, subs]) => [deg, subs.filter(s => s.toLowerCase().includes(q))])
//       .filter(([, subs]) => subs.length || q === '')
//   }, [degrees, query])

//   const admNotices = useMemo(() =>
//     notices.filter(n => (n.category || '').toLowerCase().includes('admission')).slice(0, 3), [])

//   return (
//     <>
//       {/* Hero */}
//       <section className="relative overflow-hidden rounded-none md:rounded-3xl">
//         <motion.img
//           src={banner}
//           alt="Admissions"
//           className="absolute inset-0 w-full h-full object-cover"
//           initial={{ scale: 1.06, opacity: 0.85 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 12, ease: 'easeOut' }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
//         <div className="relative container-default py-20 md:py-28 text-white">
//           <motion.h1 {...fadeUp(0)} className="text-3xl md:text-5xl font-extrabold drop-shadow">Admissions</motion.h1>
//           <motion.p {...fadeUp(0.08)} className="mt-3 max-w-3xl text-white/90">
//             Explore programmes, eligibility, important dates, and how to apply.
//           </motion.p>
//           <motion.div {...fadeUp(0.15)} className="mt-6 flex flex-wrap gap-2">
//             {['UG & PG Programmes', 'Professional Courses', 'Merit-based'].map((c, i) => (
//               <span key={i} className="px-3 py-1.5 rounded-full bg-white/90 text-sjnavy text-sm border">{c}</span>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Steps to Apply */}
//       <Section eyebrow="PROCESS" title="How to Apply" subtitle="Follow these simple steps to complete your application.">
//         <div className="grid md:grid-cols-5 gap-4">
//           {[
//             ['Fill Application', 'Online/Offline application form.'],
//             ['Attach Documents', 'Marksheets, ID, photos, caste/income (if applicable).'],
//             ['Pay Fees', 'As per programme & university norms.'],
//             ['Verification', 'Document verification at the office.'],
//             ['Merit / Admission', 'Merit list & seat confirmation.'],
//           ].map(([t, s], i) => (
//             <motion.div key={i} {...fadeUp(i * 0.05)} className="rounded-2xl border bg-white p-5">
//               <div className="text-2xl font-extrabold text-sjblue">{i + 1}</div>
//               <div className="font-semibold text-sjnavy mt-1">{t}</div>
//               <div className="text-sm text-sjslate/80 mt-1">{s}</div>
//             </motion.div>
//           ))}
//         </div>
//       </Section>

//       {/* Streams Tabs + Degrees/Subjects */}
//       <Section eyebrow="PROGRAMMES" title="Courses & Subject Combinations" subtitle="Search subjects or browse by stream.">
//         <div className="flex flex-wrap gap-2">
//           {streams.map((s) => (
//             <button
//               key={s}
//               onClick={() => setActive(s)}
//               className={`px-4 py-2 rounded-xl border ${active === s ? 'bg-sjnavy text-white' : 'bg-white hover:bg-sjpaper text-sjnavy'}`}
//             >
//               {s}
//             </button>
//           ))}
//           <div className="ml-auto w-full md:w-80">
//             <input
//               value={query}
//               onChange={(e)=>setQuery(e.target.value)}
//               placeholder="Search subject…"
//               className="w-full rounded-xl border px-3 py-2"
//             />
//           </div>
//         </div>

//         <div className="mt-6 grid md:grid-cols-2 gap-6">
//           <AnimatePresence mode="wait">
//             {filteredDegrees.map(([degree, subjects]) => (
//               <motion.div
//                 key={degree}
//                 {...fadeUp(0.05)}
//                 className="rounded-2xl border bg-white p-6"
//               >
//                 <div className="text-xl font-bold text-sjnavy">{degree}</div>
//                 {subjects?.length ? (
//                   <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
//                     {subjects.map((s, i) => <li key={i}>• {s}</li>)}
//                   </ul>
//                 ) : (
//                   <p className="mt-3 text-sjslate/70 text-sm">Subject combination as per university norms.</p>
//                 )}
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>
//       </Section>

//       {/* Eligibility & Documents */}
//       <Section eyebrow="ELIGIBILITY" title="Eligibility & Documents" subtitle="General guidance (refer to notices for exact rules).">
//         <div className="grid md:grid-cols-2 gap-6">
//           <motion.div {...fadeUp(0)} className="rounded-2xl border bg-white p-6">
//             <div className="text-lg font-bold text-sjnavy">Eligibility (Indicative)</div>
//             <ul className="mt-3 text-sm text-sjslate/90 space-y-2">
//               <li>• UG: 10+2 in relevant stream (as per programme).</li>
//               <li>• PG: Graduation in the concerned subject/stream.</li>
//               <li>• Professional courses as per regulatory norms.</li>
//               <li>• Reservation/relaxation as per government policy.</li>
//             </ul>
//           </motion.div>
//           <motion.div {...fadeUp(0.05)} className="rounded-2xl border bg-white p-6">
//             <div className="text-lg font-bold text-sjnavy">Documents Required</div>
//             <ul className="mt-3 text-sm text-sjslate/90 space-y-2">
//               <li>• Mark sheets (10th/12th/Graduation)</li>
//               <li>• Transfer/Migration Certificate (if applicable)</li>
//               <li>• ID Proof & Photos</li>
//               <li>• Caste/Income/Category Certificates (if applicable)</li>
//             </ul>
//             <div className="mt-4 flex flex-wrap gap-3">
//               <a className="btn-outline" href="#">Prospectus (PDF)</a>
//               <a className="btn-outline" href="#">Fee Structure</a>
//             </div>
//           </motion.div>
//         </div>
//       </Section>

//       {/* Important Dates */}
//       <Section eyebrow="DATES" title="Important Dates" subtitle="Keep an eye on key deadlines.">
//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             ['Applications Open', '2025-06-01', img1],
//             ['Last Date to Apply', '2025-07-15', img2],
//             ['Merit List Publication', '2025-07-25', img1],
//           ].map(([t, d, img], i) => (
//             <motion.div key={i} {...fadeUp(i * 0.05)} className="rounded-2xl border bg-white overflow-hidden">
//               <img src={img} alt={t} className="h-32 w-full object-cover" />
//               <div className="p-5">
//                 <div className="text-sm text-sjred font-semibold">{new Date(d).toLocaleDateString()}</div>
//                 <div className="font-bold text-sjnavy">{t}</div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </Section>

//       {/* Admissions Notices Preview */}
//       <Section eyebrow="UPDATES" title="Admissions Notices" subtitle="Latest announcements related to admissions.">
//         <div className="grid md:grid-cols-3 gap-6">
//           {(admNotices.length ? admNotices : notices.slice(0,3)).map((n, i) => (
//             <motion.a key={i} href={n.link || '/notices'} {...fadeUp(i * 0.04)} className="rounded-2xl border bg-white p-5 hover:shadow-soft">
//               <div className="text-sm text-sjred font-semibold">{n.date}</div>
//               <div className="mt-1 font-semibold text-sjnavy">{n.title}</div>
//               <div className="text-sm text-sjslate/80 line-clamp-2 mt-1">{n.summary}</div>
//               <span className="inline-block mt-3 text-sjblue font-medium">Open →</span>
//             </motion.a>
//           ))}
//         </div>
//         <div className="mt-6">
//           <a className="btn-primary" href="/notices">View All Notices</a>
//         </div>
//       </Section>

//       {/* CTA */}
//       <Section eyebrow="READY?" title="Start Your Application" subtitle="Have questions? We’re here to help.">
//         <div className="flex flex-wrap gap-3">
//           <a className="btn-primary" href="/contact">Enquiry / Help</a>
//           <a className="btn-outline" href="#">Download Prospectus</a>
//         </div>
//       </Section>
//     </>
//   )
// }


// // import React from 'react'
// // import Section from '../components/Section'
// // import courses from '../data/courses.json'
// import coursesCmsRaw from '../data/courses_cms.json'
// import { normalizeCourses } from '../utils/normalizeCourses'

// // export default function Admissions(){
//   const coursesObj = normalizeCourses(courses, coursesCmsRaw)
// //   return (
// //     <>
// //       <Section
// //         title="Admissions"
// //         subtitle="Explore programmes and subject combinations. For dates, eligibility and documents, contact the college office."
// //       />
// //       <div className="container-default pb-16 space-y-8">

// //         {/* Quick info */}
// //         <div className="rounded-2xl border bg-white p-6">
// //           <ul className="grid md:grid-cols-3 gap-3 text-sm">
// //             <li>• UG Programmes: B.A., B.Sc., B.Com., B.C.A., B.Ed., D.El.Ed./B.T.C.</li>
// //             <li>• PG Programmes: M.A., M.Sc., M.Com.</li>
// //             <li>• Professional: LL.B., B.A. LL.B., D.Pharm., B.Pharm.</li>
// //           </ul>
// //         </div>

// //         {/* Course accordion */}
// //         <div className="grid md:grid-cols-2 gap-6">
// //           {Object.entries(courses).map(([stream, degrees]) => (
// //             <details key={stream} className="rounded-2xl border bg-white open:shadow-soft">
// //               <summary className="cursor-pointer list-none p-5 border-b bg-sjpaper rounded-t-2xl font-semibold text-sjnavy">
// //                 {stream}
// //               </summary>
// //               <div className="p-5 space-y-5">
// //                 {Object.entries(degrees).map(([degree, subjects]) => (
// //                   <div key={degree}>
// //                     <div className="font-semibold text-sjblue">{degree}</div>
// //                     {subjects.length ? (
// //                       <ul className="mt-2 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
// //                         {subjects.map((s, i) => <li key={i}>• {s}</li>)}
// //                       </ul>
// //                     ) : (
// //                       <p className="mt-2 text-sm text-sjslate/70">Subject combination as per university norms.</p>
// //                     )}
// //                   </div>
// //                 ))}
// //               </div>
// //             </details>
// //           ))}
// //         </div>

// //         {/* Call to action */}
// //         <div id="apply" className="rounded-2xl border bg-white p-6 flex flex-wrap gap-3">
// //           <a className="btn-primary" href="/contact">Enquiry / Prospectus</a>
// //           <a className="btn-outline" href="/notices">Admission Notices</a>
// //         </div>
// //       </div>
// //     </>
// //   )
// // }
