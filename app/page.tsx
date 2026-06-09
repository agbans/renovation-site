'use client'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ONas from './components/ONas'
import DlaczegoMy from './components/DlaczegoMy'
import CTABanner from './components/CTABanner'
import Oferta from './components/Oferta'
import JakDzialamy from './components/JakDzialamy'
import Realizacje from './components/Realizacje'
import Kontakt from './components/Kontakt'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div id="o-nas"><ONas /></div>
      <div id="dlaczego-my"><DlaczegoMy /></div>
      <CTABanner />
      <div id="oferta"><Oferta /></div>
      <JakDzialamy />
      <div id="realizacje"><Realizacje /></div>
      <div id="kontakt"><Kontakt /></div>
      <Footer />
    </main>
  )
}