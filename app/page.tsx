'use client'

import { useStore } from '@/store/useStore'
import Navbar from '@/components/Navbar'
import SideMenu from '@/components/SideMenu'
import Hero from '@/components/Hero'

import Footer from '@/components/Footer'
import ProductSection from '@/components/ProductSection'

export default function Home() {
  const { isDark } = useStore()

  return (
    <main className={`min-h-screen ${isDark ? 'bg-[#0A0A0A]' : 'bg-[#F8F5F0]'}`}>
      <SideMenu />
      <Navbar />
      <Hero />
      <ProductSection />
      <Footer />
    </main>
  )
}