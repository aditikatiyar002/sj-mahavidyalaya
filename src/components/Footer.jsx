
import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/sj-logo.png'

export default function Footer(){
  return (
    <footer className="bg-sjnavy text-white mt-12">
      <div className="container-default py-10 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} className="h-9 w-9" alt="logo" />
            <span className="font-semibold">SJ Mahavidyalaya</span>
          </div>
          <p className="mt-3 text-white/80">An institute committed to quality education and holistic development.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-white/80">
            <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
            <li><Link to="/departments" className="hover:text-white">Departments</Link></li>
            <li><Link to="/notices" className="hover:text-white">Notices</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-white/80">Ramaipur, Uttar Pradesh, India</p>
          <p className="text-white/80">Email: info@sjmahavidyalaya.edu</p>
          <p className="text-white/80">Phone: +91-90000 00000</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Downloads</h4>
          <a href="#" className="block hover:text-white text-white/80">Prospectus (PDF)</a>
          <a href="#" className="block hover:text-white text-white/80">Fee Structure</a>
          <a href="#" className="block hover:text-white text-white/80">Academic Calendar</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-default py-4 text-sm text-white/70">© {new Date().getFullYear()} SJ Mahavidyalaya. All rights reserved.</div>
      </div>
    </footer>
  )
}
