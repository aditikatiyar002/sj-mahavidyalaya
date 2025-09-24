import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Section from '../components/Section'
import banner from '../assets/campus-hall.jpg'

const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.5, delay: d }
})

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const to = 'admissions@sjmahavidyalaya.edu'
    const subject = `Website enquiry: ${form.subject || 'General'}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    window.open(`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-none md:rounded-3xl">
        <motion.img
          src={banner}
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sjnavy/80 via-sjnavy/60 to-sjnavy/40" />
        <div className="relative container-default py-20 md:py-28 text-white">
          <motion.h1 {...fadeUp(0)} className="text-3xl md:text-5xl font-extrabold drop-shadow">Contact Us</motion.h1>
          <motion.p {...fadeUp(0.08)} className="mt-3 max-w-3xl text-white/90">
            Reach us for admissions, academics, and general enquiries.
          </motion.p>
        </div>
      </section>

      <Section subtitle="">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Address & Hours */}
          <motion.div {...fadeUp(0)} className="rounded-2xl border bg-white p-6">
            <div className="text-xl font-bold text-sjnavy">SJ Mahavidyalaya</div>
            <div className="text-sjslate/80 mt-1">Ramaipur, Kanpur Nagar, Uttar Pradesh</div>
            <div className="mt-4 space-y-2 text-sm text-sjslate/85">
              <div><span className="font-medium">Email:</span> <a className="text-sjblue underline" href="mailto:info@sjmahavidyalaya.edu">info@sjmahavidyalaya.edu</a></div>
              <div><span className="font-medium">Admissions:</span> 9936153035, 9792850444, 9451443133</div>
              <div><span className="font-medium">Office:</span> +91-90000 00000</div>
              <div><span className="font-medium">Hours:</span> Mon–Sat 9:30 AM – 4:30 PM</div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="btn-outline" href="/notices">Latest Notices</a>
              <a className="btn-primary" href="/admissions">Admissions</a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div {...fadeUp(0.05)} className="rounded-2xl border overflow-hidden h-72 lg:h-auto">
            <iframe
              title="SJ Mahavidyalaya Map"
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Ramaipur%20Kanpur&output=embed"
            />
          </motion.div>

          {/* Enquiry form */}
          <motion.form onSubmit={submit} {...fadeUp(0.1)} className="rounded-2xl border bg-white p-6">
            <div className="text-xl font-bold text-sjnavy mb-4">Enquiry Form</div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-sjslate/70">Name</label>
                <input value={form.name} onChange={set('name')} required className="mt-1 w-full rounded-xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-xs text-sjslate/70">Email</label>
                <input type="email" value={form.email} onChange={set('email')} required className="mt-1 w-full rounded-xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-xs text-sjslate/70">Phone</label>
                <input value={form.phone} onChange={set('phone')} className="mt-1 w-full rounded-xl border px-3 py-2" />
              </div>
              <div>
                <label className="text-xs text-sjslate/70">Subject</label>
                <input value={form.subject} onChange={set('subject')} className="mt-1 w-full rounded-xl border px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs text-sjslate/70">Message</label>
                <textarea value={form.message} onChange={set('message')} rows={5} className="mt-1 w-full rounded-xl border px-3 py-2"/>
              </div>
            </div>
            <button className="btn-primary mt-4">Send via Email</button>
            <div className="text-xs text-sjslate/70 mt-2">We’ll open your email app with details pre-filled.</div>
          </motion.form>
        </div>

        {/* Offices grid */}
        <motion.div {...fadeUp(0.15)} className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            ['Admissions Office','admissions@sjmahavidyalaya.edu','Block A, Ground Floor'],
            ['Examinations','exam@sjmahavidyalaya.edu','Admin Block'],
            ['Library','library@sjmahavidyalaya.edu','Library Block'],
            ['Sports','sports@sjmahavidyalaya.edu','Sports Complex'],
            ['NCC / Clubs','ncc@sjmahavidyalaya.edu','Parade Ground / Cultural Cell'],
            ['IT / ERP','it@sjmahavidyalaya.edu','Main Block'],
          ].map(([name, email, loc], i) => (
            <div key={i} className="rounded-2xl border bg-white p-5">
              <div className="font-semibold text-sjnavy">{name}</div>
              <div className="text-sm text-sjslate/80 mt-1">{loc}</div>
              <a className="text-sm text-sjblue underline mt-1 inline-block" href={`mailto:${email}`}>{email}</a>
            </div>
          ))}
        </motion.div>
      </Section>
    </>
  )
}
