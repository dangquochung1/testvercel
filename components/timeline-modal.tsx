"use client"

import { useState } from "react"
import { useEffect } from "react"

interface TimelineItem {
  id: number
  icon: string
  title: string
  description: string
  image: string
  quiz: string
  quizOptions: string[]
  correctAnswer: number
}

interface TimelineModalProps {
  item: TimelineItem
  isOpen: boolean
  onClose: () => void
}

export default function TimelineModal({ item, isOpen, onClose }: TimelineModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [playSound, setPlaySound] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === item.correctAnswer) {
      setPlaySound(true)
      // Phát âm thanh xu rơi
      setTimeout(() => setPlaySound(false), 500)
    }
  }

  const isCorrect = selectedAnswer === item.correctAnswer

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card border-2 border-primary rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{item.icon}</span>
            <h2 className="text-2xl font-bold text-primary-foreground font-montserrat">{item.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-primary-foreground hover:opacity-80 text-2xl w-10 h-10 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Image */}
          <img
            src={item.image || "/placeholder.svg"}
            alt={item.title}
            className="w-full h-48 object-cover rounded-lg mb-6"
          />

          {/* Description */}
          <p className="text-lg text-foreground mb-8 leading-relaxed">{item.description}</p>

          {/* Quiz */}
          <div className="bg-muted rounded-lg p-6 mb-6">
            <h3 className="font-bold text-lg mb-4 text-secondary font-montserrat">{item.quiz}</h3>

            <div className="space-y-3">
              {item.quizOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !answered && handleAnswer(index)}
                  disabled={answered}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-medium ${
                    selectedAnswer === index
                      ? isCorrect
                        ? "border-green-500 bg-green-50 text-green-900"
                        : "border-red-500 bg-red-50 text-red-900"
                      : answered && index === item.correctAnswer
                        ? "border-green-500 bg-green-50 text-green-900"
                        : "border-border hover:border-primary"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {selectedAnswer === index && <span>{isCorrect ? "✓" : "✗"}</span>}
                    {answered && index === item.correctAnswer && selectedAnswer !== index && <span>✓</span>}
                    {option}
                  </span>
                </button>
              ))}
            </div>

            {answered && (
              <div
                className={`mt-6 p-4 rounded-lg font-bold text-lg ${
                  isCorrect ? "bg-green-100 text-green-900" : "bg-blue-100 text-blue-900"
                }`}
              >
                {isCorrect ? "🎉 Bạn chọn chính xác!" : "⏳ Thời kỳ này chưa có phương thức đó đâu!"}
              </div>
            )}
          </div>

          {/* Continue Button */}
          <button
            onClick={onClose}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-montserrat"
          >
            Tiếp tục hành trình →
          </button>
        </div>
      </div>
    </div>
  )
}
