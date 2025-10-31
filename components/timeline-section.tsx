"use client"

import { useState } from "react"
import TimelineModal from "./timeline-modal"

const timelineItems = [
  {
    id: 1,
    icon: "🐂",
    title: "Hàng – hàng",
    description: "Con người trao đổi hàng hóa trực tiếp.",
    image: "/ancient-barter-forest-pottery.jpg",
    color: "from-amber-100 to-amber-200",
    quiz: "Phương thức nào là cách trao đổi hàng hóa sơ khai nhất?",
    quizOptions: ["Trao đổi trực tiếp", "Dùng tiền kim loại", "Dùng tiền giấy"],
    correctAnswer: 0,
  },
  {
    id: 2,
    icon: "🪙",
    title: "Tiền kim loại",
    description: "Kim loại quý được đúc thành tiền.",
    image: "/ancient-gold-coins-dynasty.jpg",
    color: "from-yellow-100 to-yellow-200",
    quiz: "Tiền kim loại được làm từ những vật liệu gì?",
    quizOptions: ["Gỗ", "Kim loại quý", "Giấy"],
    correctAnswer: 1,
  },
  {
    id: 3,
    icon: "💵",
    title: "Tiền giấy",
    description: "Tiền giấy ra đời, tiện dụng hơn.",
    image: "/ancient-paper-money-asia.jpg",
    color: "from-green-100 to-green-200",
    quiz: "Tiền giấy xuất hiện lần đầu tiên ở đâu?",
    quizOptions: ["Châu Âu", "Châu Á", "Châu Phi"],
    correctAnswer: 1,
  },
  {
    id: 4,
    icon: "💳",
    title: "Thẻ – Ngân hàng",
    description: "Thẻ và ngân hàng tạo nên thương mại toàn cầu.",
    image: "/modern-city-skyline-banking.jpg",
    color: "from-blue-100 to-blue-200",
    quiz: "Thẻ ngân hàng giúp gì cho thương mại?",
    quizOptions: ["Giảm tiền tệ", "Tạo thương mại toàn cầu", "Loại bỏ tiền giấy"],
    correctAnswer: 1,
  },
  {
    id: 5,
    icon: "💻",
    title: "Tiền điện tử",
    description: "Giao dịch online, không cần tiền mặt.",
    image: "/digital-space-bitcoin-qr-code.jpg",
    color: "from-purple-100 to-purple-200",
    quiz: "Tiền điện tử là gì?",
    quizOptions: ["Tiền giấy kỹ thuật số", "Giao dịch trực tuyến không tiền mặt", "Một loại tiền ảo"],
    correctAnswer: 1,
  },
]

export default function TimelineSection() {
  const [selectedItem, setSelectedItem] = useState<(typeof timelineItems)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (item: (typeof timelineItems)[0]) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  return (
    <section id="timeline" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-secondary font-montserrat">
          Hành Trình Qua Thời Đại
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Khám phá 5 giai đoạn chính trong sự phát triển của tiền tệ và thương mại
        </p>

        {/* Horizontal Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary transform -translate-y-1/2" />

          {/* Timeline Items */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {timelineItems.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-col items-center"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: "fade-in 0.8s ease-out forwards",
                }}
              >
                {/* Circle Node */}
                <button
                  onClick={() => openModal(item)}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent border-4 border-background shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center text-4xl transform hover:scale-110 cursor-pointer mb-6 md:mb-0"
                >
                  {item.icon}
                </button>

                {/* Info Card */}
                <div className="bg-card border border-border rounded-lg p-4 text-center cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <h3 className="font-bold text-lg text-secondary mb-2 font-montserrat">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                  <button
                    onClick={() => openModal(item)}
                    className="mt-3 text-primary hover:text-accent font-bold text-sm inline-flex items-center gap-1 transition-colors"
                  >
                    Chi tiết <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedItem && <TimelineModal item={selectedItem} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </section>
  )
}
