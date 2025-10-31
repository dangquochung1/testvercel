"use client"

import { useState, useEffect } from "react"
import HeroSection from "@/components/hero-section"
import TimelineSection from "@/components/timeline-section"
import StoreGameSection from "@/components/store-game-section"
import CoinCollectionSection from "@/components/coin-collection-section"
import QuizSection from "@/components/quiz-section"
import Footer from "@/components/footer"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      setScrollProgress((scrolled / totalScroll) * 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="overflow-x-hidden">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-primary z-50" style={{ width: `${scrollProgress}%` }} />

      <HeroSection />
      <TimelineSection />
      <StoreGameSection />
      <CoinCollectionSection />
      <QuizSection />
      <Footer />
    </div>
  )
}
