import React from 'react'
import Section from '../components/Section'
import courses from '../data/courses.json'
import building from '../assets/main-building.jpg'

export default function Courses() {
  return (
    <>
      <div className="relative overflow-hidden rounded-none md:rounded-3xl">
        <img src={building} alt="Courses" className="w-full h-[32vh] md:h-[40vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sjnavy/70 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold">Courses</h1>
          <p className="text-white/90">Undergraduate, Postgraduate & Professional programs</p>
        </div>
      </div>

      <Section subtitle="Browse programmes and subject combinations. For dates & eligibility, see Admission Notices.">
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(courses).map(([stream, degrees]) => (
            <div key={stream} className="rounded-2xl border bg-white p-6">
              <div className="text-xl font-bold text-sjnavy">{stream}</div>
              <div className="mt-3 space-y-4">
                {Object.entries(degrees).map(([degree, subjects]) => (
                  <div key={degree}>
                    <div className="font-semibold text-sjblue">{degree}</div>
                    {subjects.length ? (
                      <ul className="mt-2 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
                        {subjects.map((s, i) => <li key={i}>• {s}</li>)}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-sjslate/70">As per university norms.</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a href="/admissions" className="btn-primary">Admission Process</a>
          <a href="/notices" className="btn-outline">Admission Notices</a>
        </div>
      </Section>
    </>
  )
}
