import React from 'react'
import Section from '../components/Section'
import campusPlay from '../assets/campus-playground.jpg'
import campusHall from '../assets/campus-hall.jpg'

export default function Activities() {
  return (
    <>
      <div className="relative overflow-hidden rounded-none md:rounded-3xl">
        <img src={campusPlay} alt="Activities" className="w-full h-[28vh] md:h-[36vh] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sjnavy/70 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold">Extra-Curricular</h1>
          <p className="text-white/90">NCC, clubs & societies, cultural fests and sports</p>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border bg-white overflow-hidden">
            <img src={campusHall} alt="NCC" className="h-40 w-full object-cover" />
            <div className="p-6">
              <div className="text-xl font-bold text-sjnavy">NCC</div>
              <p className="text-sjslate/80 mt-1">UP 55 Battalion – Senior Division.</p>
            </div>
          </div>

          <div className="rounded-2xl border bg-white overflow-hidden">
            <img src={campusPlay} alt="Clubs" className="h-40 w-full object-cover" />
            <div className="p-6">
              <div className="text-xl font-bold text-sjnavy">Clubs & Societies</div>
              <p className="text-sjslate/80 mt-1">Cultural, Literary, Tech, Eco, Fine Arts, Community Service.</p>
            </div>
          </div>

          <div className="rounded-2xl border bg-white overflow-hidden">
            <img src={campusPlay} alt="Sports" className="h-40 w-full object-cover" />
            <div className="p-6">
              <div className="text-xl font-bold text-sjnavy">Sports</div>
              <p className="text-sjslate/80 mt-1">Cricket, Football, Athletics, Badminton, Kabaddi and more.</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
