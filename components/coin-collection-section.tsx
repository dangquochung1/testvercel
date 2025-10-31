"use client"

import { useState } from "react"

const coins = [
  {
    id: 1,
    name: "Đồng xu Đông Sơn",
    era: "Việt Nam, thế kỷ III TCN",
    image: "/dong-son-bronze-drum-coin.jpg",
  },
  {
    id: 2,
    name: "Đồng xu La Mã",
    era: "La Mã cổ đại, thế kỷ I-II",
    image: "/roman-gold-coin-caesar.jpg",
  },
  {
    id: 3,
    name: "Đồng xu Trung Quốc",
    era: "Triều đại Minh, thế kỷ XV",
    image: "/chinese-dynasty-coin-dragon.jpg",
  },
  {
    id: 4,
    name: "Đồng xu Anh",
    era: "Anh quốc, thế kỷ XVIII",
    image: "/british-gold-sovereign-coin.jpg",
  },
  {
    id: 5,
    name: "Đồng xu Mỹ",
    era: "Mỹ, thế kỷ XIX",
    image: "/american-gold-eagle-coin.jpg",
  },
  {
    id: 6,
    name: "Đồng xu Nhật",
    era: "Nhật Bản, thế kỷ XX",
    image: "/japanese-yen-coin.jpg",
  },
]

export default function CoinCollectionSection() {
  const [hoveredCoin, setHoveredCoin] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-secondary font-montserrat">
          💰 Bộ Sưu Tập Đồng Tiền
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Khám phá các đồng tiền quý hiếm từ các nền văn minh khác nhau
        </p>

        {/* Coins Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coins.map((coin, index) => (
            <div
              key={coin.id}
              className="group"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: "fade-in 0.8s ease-out forwards",
              }}
              onMouseEnter={() => setHoveredCoin(coin.id)}
              onMouseLeave={() => setHoveredCoin(null)}
            >
              <div className="relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 cursor-pointer">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100">
                  <img
                    src={coin.image || "/placeholder.svg"}
                    alt={coin.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  {/* Glow Effect */}
                  {hoveredCoin === coin.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 pointer-events-none" />
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-lg text-secondary mb-1 font-montserrat">{coin.name}</h3>
                  <p className="text-sm text-muted-foreground">{coin.era}</p>

                  {/* Hover Info */}
                  {hoveredCoin === coin.id && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-xs font-bold text-primary mb-2">🔍 Chi tiết</p>
                      <p className="text-xs text-foreground leading-relaxed">
                        Đồng tiền quý giá này đại diện cho nền văn minh phát triển và các hệ thống thương mại toàn cầu.
                      </p>
                    </div>
                  )}
                </div>

                {/* Border Animation */}
                {hoveredCoin === coin.id && (
                  <div className="absolute inset-0 border-2 border-primary rounded-xl pointer-events-none animate-pulse" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
