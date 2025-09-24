
import React from 'react'
import Section from '../components/Section'
import campus1 from '../assets/campus-playground.jpg'
import campus2 from '../assets/campus-hall.jpg'
import building from '../assets/main-building.jpg'
import faculty from '../assets/faculty-group.jpg'

export default function Gallery(){
  const imgs = [building, campus1, campus2, faculty]
  return (
    <>
      <Section title="Gallery" subtitle="Glimpses of our campus and community." />
      <div className="container-default pb-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {imgs.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border bg-white">
              <img src={src} className="w-full h-56 object-cover hover:scale-[1.02] transition" alt="Campus"/>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
