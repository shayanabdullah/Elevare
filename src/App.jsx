import React, { useEffect, useState } from 'react'
import Navber from './components/Navber'
import Hero from './components/Hero'
import CompanyLogo from './components/CompanyLogo'
import PurposeSection from './components/PurposeSection'
import FeatureSection from './components/FeatureSection'
import ScheduleSection from './components/ScheduleSection'
import Monitor from './components/Monitor'
import PricingSection from './components/PricingSection'
import Services from './components/Services'
import Clients from './components/Clients'
import Subsrcibe from './components/Subsrcibe'
import Footer from './components/Footer'
import loader from './assets/loader.gif'
const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => setLoading(false), 100);
    };
    
      if (document.readyState === 'complete') {
        handleLoad();
      } else {
        window.addEventListener('load', handleLoad);
        return () => window.removeEventListener('load', handleLoad);
      }
    
  }, [])

  if (loading) {
    return (
      <div className="preloader">
        <div className='loader-box' id='loader'>
          <div className="loader-img">
            <img src={loader} alt="" />
          </div>
        </div>
      </div>
    )
  }



  return (
    <main className='relative min-h-screen overflow-x-hidden'>
      <div className="absolute md:-top-28 md:-left-28 -top-46 -left-28 w-[500px] h-[500px] bg-gradient-to-tr  from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] z-40"></div>
      <div className="overflow-hidden">
        <Navber />
        <Hero />
        <CompanyLogo />
        <PurposeSection />
        <FeatureSection />
        <ScheduleSection />
        <Monitor />
        <PricingSection />
        <Services />
        <Clients />
        <Subsrcibe />
        <Footer />
      </div>
    </main>
  )
}

export default App