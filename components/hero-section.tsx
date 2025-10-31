"use client"

import { useState } from "react"

export default function HeroSection() {
  const [isHovering, setIsHovering] = useState(false)

  const scrollToTimeline = () => {
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-muted to-secondary/5 flex items-center justify-center relative overflow-hidden px-4 py-20">
      {/* Background Circle Timeline */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border-4 border-primary/10 opacity-30" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border-4 border-primary/20 opacity-40" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-4 border-primary/30 opacity-50" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Animated Coin */}
        <div className="mb-12 flex justify-center">
          <div
            className="relative w-32 h-32 animate-spin-slow cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-primary to-secondary rounded-full flex items-center justify-center text-5xl shadow-2xl border-4 border-accent/50">
              🪙
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-secondary mb-4 font-montserrat animate-slide-in">
          HÀNH TRÌNH CỦA TRAO ĐỔI VÀ ĐỒNG TIỀN
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed animate-slide-in"
          style={{ animationDelay: "0.2s" }}
        >
          Khám phá sự thay đổi của cách con người mua – bán qua từng thời kỳ lịch sử. Từ trao đổi hàng hóa cho đến thời
          đại kỹ thuật số.
        </p>

        {/* CTA Button */}
        <button
          onClick={scrollToTimeline}
          className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 animate-slide-in font-montserrat"
          style={{ animationDelay: "0.4s" }}
        >
          <span>🔘 BẮT ĐẦU KHÁM PHÁ</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  )
}
