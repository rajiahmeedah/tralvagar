// import React from 'react'
// import { BrowserRouter, Routes, Route  } from 'react-router-dom'
// import Navbar from './component/Navbar'
// import Hero from './pages/Hero'
// import Footer from './component/Footer'
// import About from './pages/About'
// import Contact from './pages/Contact'

// const Display = () => {
//   return (
//     <>
//     <BrowserRouter>
//         <Navbar />
//         <Routes>
//             <Route path='/' element={<Hero />} />
//             <Route path='/about' element= {<About />} />
//             <Route path="/contact" element={<Contact  />} />
//         </Routes>
//          <Footer />
        
//     </BrowserRouter>
     
//     </>
//   )
// }

// export default Display

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Hero from './pages/Hero';
import Footer from './component/Footer';
import About from './pages/About';
import Contact from './pages/Contact';

const Display = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Display;