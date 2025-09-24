import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Core pages
import Home from './pages/Home'
import About from './pages/About'
import Admissions from './pages/Admissions'
import Departments from './pages/Departments'
import Facilities from './pages/Facilities'
import Gallery from './pages/Gallery'
import Notices from './pages/Notices'
import Contact from './pages/Contact'

// New pages for the three cards
import Courses from './pages/Courses'
import Faculty from './pages/Faculty'
import Activities from './pages/Activities'
import Events from './pages/Events'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-sjslate">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/contact" element={<Contact />} />

          {/* New routes */}
          <Route path="/courses" element={<Courses />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/events" element={<Events />} />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}




// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Footer from './components/Footer'
// import Home from './pages/Home'
// import About from './pages/About'
// import Admissions from './pages/Admissions'
// import Departments from './pages/Departments'
// import Facilities from './pages/Facilities'
// import Gallery from './pages/Gallery'
// import Notices from './pages/Notices'
// import Contact from './pages/Contact'

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col font-sans text-sjslate">
//       <Navbar />
//       <main className="flex-1">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/admissions" element={<Admissions />} />
//           <Route path="/departments" element={<Departments />} />
//           <Route path="/facilities" element={<Facilities />} />
//           <Route path="/gallery" element={<Gallery />} />
//           <Route path="/notices" element={<Notices />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   )
// }
