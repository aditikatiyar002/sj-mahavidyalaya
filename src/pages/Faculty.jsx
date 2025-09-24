import React from 'react'
import Section from '../components/Section'
import facultyImg from '../assets/faculty-group.jpg'

const sample = [
  { name: 'Dr. A. Sharma', role: 'Principal', dept: 'Administration' },
  { name: 'Prof. R. Verma', role: 'Dean (Arts)', dept: 'Arts' },
  { name: 'Dr. S. Gupta', role: 'HOD', dept: 'Physics' },
  { name: 'Prof. P. Singh', role: 'HOD', dept: 'Commerce' },
]

export default function Faculty() {
  return (
    <>
      <div className="relative overflow-hidden rounded-none md:rounded-3xl">
        <img src={facultyImg} alt="Faculty" className="w-full h-[28vh] md:h-[36vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sjnavy/70 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold">Faculty</h1>
          <p className="text-white/90">Experienced & student-centric</p>
        </div>
      </div>

      <Section subtitle="(Replace the sample entries with your official faculty list.)">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {sample.map((f, i) => (
            <div key={i} className="rounded-2xl border bg-white p-6">
              <div className="text-lg font-bold text-sjnavy">{f.name}</div>
              <div className="text-sjblue font-medium">{f.role}</div>
              <div className="text-sm text-sjslate/80 mt-1">{f.dept}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
