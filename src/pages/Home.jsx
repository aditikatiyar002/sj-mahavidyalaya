import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Section from '../components/Section'
import Hero from '../components/Hero'
import Carousel from '../components/Carousel'
import data from '../data/notices.json'
import StatsBand from '../components/StatsBand'
import campusHall from '../assets/campus-hall.jpg' // or any campus image
import youtubeimage from '../assets/youtube.jpg'
import FacilityTabs from '../components/FacilityTabs'


// Images used across the page
import campus1 from '../assets/campus-playground.jpg'
import campus2 from '../assets/campus-hall.jpg'
import building from '../assets/main-building.jpg'
import faculty from '../assets/faculty-group.jpg'

export default function Home(){
  // Carousel slides (top of page)
  const slides = [
    { src: campus1, alt: 'Playground & Lawn', caption: 'Green campus with well-maintained play areas' },
    { src: building, alt: 'Main Building', caption: 'Academic Block – SJ Mahavidyalaya' },
    { src: campus2, alt: 'Campus Hall', caption: 'Classical architecture & spacious corridors' },
    { src: faculty, alt: 'Faculty Group', caption: 'Dedicated & experienced faculty' },
  ]

  // Feature cards just below Hero
  const features = [
    { title: 'NAAC-Aligned Curriculum', text: 'Outcome-based education with continuous assessments and mentoring.' },
    { title: 'Experienced Faculty', text: 'Guidance from qualified faculty members across disciplines.' },
    { title: 'Scholarships', text: 'Merit-based and need-based scholarships for deserving students.' },
    { title: 'Clubs & Sports', text: 'Vibrant student life with cultural, technical clubs and sports.' }
  ]

  return (
    <>
      
        <Hero />

      {/* Campus features */}
      {/* <Section eyebrow="Discover" title="A Campus Designed for Learning" subtitle="Modern infrastructure, supportive staff, and an engaging culture." id="features">
        <div className="grid md:grid-cols-4 gap-3">
          {features.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="p-6 rounded-2xl border shadow-soft bg-white">
              <h4 className="font-bold text-sjnavy">{c.title}</h4>
              <p className="mt-2 text-sjslate/80">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </Section> */}

      <Section
        id="programs"
        eyebrow="Explore"
        title="Discover at a Glance"
        subtitle="Jump directly to Courses, Events, or Extra-Curricular life."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Courses',
              text: 'UG & PG across Arts, Science, Commerce, Law, Pharmacy, Computer & Teacher Education.',
              to: '/courses',
              img: building,
            },
            {
              title: 'Events',
              text: 'Ceremonies, competitions, seminars, fests, outreach and more throughout the year.',
              to: '/events',
              img: campus2,
            },
            {
              title: 'Extra-Curricular',
              text: 'NCC, clubs & societies, cultural fests, sports and community service.',
              to: '/activities',
              img: campus1,
            },
          ].map((c, i) => (
            <Link
              key={i}
              to={c.to}
              className="group rounded-2xl border bg-white p-0 overflow-hidden hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-sjsky/60"
            >
              <img
                src={c.img}
                alt={c.title}
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="p-6">
                <div className="text-2xl font-extrabold text-sjblue">{c.title}</div>
                <p className="mt-2 text-sjslate/80">{c.text}</p>
                <span className="inline-block mt-4 text-sjred font-medium">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="news"
        eyebrow="Updates"
        title="News & Notices"
        subtitle="Latest updates from the college. Hover the bulletin to pause the scroll."
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: YouTube channel card */}
          <div className="rounded-2xl border bg-white overflow-hidden">
            <div className="p-5">
              <div className="text-sjnavy font-semibold text-lg">SJMV YouTube Channel</div>
              <p className="text-sjslate/80 text-sm mt-1">
                Watch Lectures, events, and announcements.
              </p>
            </div>

            {/* Replace these with your real channel + a representative video ID */}
            {/*
              Example:
              const YT_CHANNEL_URL = 'https://www.youtube.com/@SJMahavidyalaya';
              const YT_VIDEO_ID = 'VIDEO_ID_HERE';
            */}
            <a
              href="https://www.youtube.com/@SJMahavidyalayaLectures"  /* <-- CHANGE ME to your channel URL */
              target="_blank" rel="noreferrer"
              className="block relative w-full pb-[56.25%] bg-sjpaper"
              aria-label="Go to College YouTube Channel"
              title="Go to College YouTube Channel"
            >
              {/* Thumbnail from a specific video (optional, change VIDEO_ID_HERE) */}
              <img
                src= {youtubeimage} 
                alt="YouTube video"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Play overlay */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur grid place-items-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </a>

            <div className="p-5">
              <a
                href="https://www.youtube.com/@SJMahavidyalaya"  /* <-- CHANGE ME */
                target="_blank" rel="noreferrer"
                className="btn-outline"
              >
                Visit Channel
              </a>
            </div>
          </div>

          {/* Right: News bulletin (auto-scrolling) */}
          <div className="relative rounded-2xl border bg-white overflow-hidden">
            <div className="px-5 pt-5">
              <div className="text-sjnavy font-semibold text-lg">News Bulletin</div>
              <p className="text-sjslate/70 text-sm">Hover to pause • Click to read more</p>
            </div>

            {/* Fading edges for nicer look */}
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-white to-transparent z-10" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent z-10" />

            <div className="h-80 md:h-96 overflow-hidden">
              <div className="news-ticker">
                {[...data, ...data].map((n, idx) => (
                  <a
                    key={idx}
                    href={n.link || '/notices'}
                    className="flex items-start gap-3 px-5 py-3 border-b hover:bg-sjpaper/60"
                  >
                    <span className="text-sm text-sjred font-semibold min-w-[88px]">{n.date}</span>
                    <div>
                      <div className="font-medium text-sjnavy">{n.title}</div>
                      <div className="text-sm text-sjslate/80 line-clamp-2">{n.summary}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>


      {/* WHY US / COUNTERS BAND */}
      <div className="container-default mt-8 ">
        <StatsBand background={campusHall} />
      </div>

      {/* Facilities / Info tabs */}
      <div className="mt-10">
        <FacilityTabs
          id="campus-life"
          eyebrow="CAMPUS LIFE"
          title="Campus Facilities & Student Life"
          subtitle="Library, Computer Center, Sports, Clubs & Societies, and Value Education."
        />
      </div>

      {/* Latest Notices */}
      {/* News + YouTube split */}
      

      {/* CTA */}
      <Section id="apply" eyebrow="Admissions" title="Ready to Join?" subtitle="Applications are open. Start your journey with SJ Mahavidyalaya.">
        <div className="flex flex-wrap gap-3">
          <a className="btn-primary" href="/admissions">Admission Process</a>
          <a className="btn-outline" href="/contact">Enquiry Form</a>
        </div>
      </Section>
    </>
  )
}
