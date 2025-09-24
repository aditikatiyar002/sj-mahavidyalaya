import React from 'react'
import Section from '../components/Section'
import courses from '../data/courses.json'

export default function Departments() {
  const entries = Object.entries(courses).filter(([k]) => k !== 'NCC')
  return (
    <>
      <Section
        title="Departments & Subjects"
        subtitle="Browse departments by stream and view available subjects at UG/PG levels."
      />
      <div className="container-default pb-16 grid md:grid-cols-2 gap-6">
        {entries.map(([stream, degrees]) => {
          // collect unique subjects across degrees for this stream
          const subjects = Array.from(
            new Set(Object.values(degrees).flat().filter(Boolean))
          )
          return (
            <div key={stream} className="rounded-2xl border bg-white p-6">
              <div className="text-xl font-bold text-sjnavy">{stream}</div>
              <div className="text-sm text-sjslate/70 mt-1">
                Degrees: {Object.keys(degrees).join(', ')}
              </div>
              {subjects.length > 0 && (
                <>
                  <div className="mt-4 font-semibold text-sjblue">Subjects</div>
                  <ul className="mt-2 grid sm:grid-cols-2 gap-x-6 text-sm text-sjslate/90">
                    {subjects.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </>
              )}
            </div>
          )
        })}
        {/* NCC panel */}
        {'NCC' in courses && (
          <div className="rounded-2xl border bg-white p-6">
            <div className="text-xl font-bold text-sjnavy">NCC</div>
            <div className="mt-2 text-sm text-sjslate/80">
              UP 55 Battalion – Senior Division
            </div>
          </div>
        )}
      </div>
    </>
  )
}
