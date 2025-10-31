"use client"

import { useState } from "react"

const quizQuestions = [
  {
    question: "Thời kỳ nào là sự khởi đầu của tiền tệ?",
    options: ["Thời cổ đại", "Thời Trung cổ", "Thời Phục Hưng", "Thời hiện đại"],
    correct: 0,
  },
  {
    question: "Tiền giấy được phát minh bởi đất nước nào?",
    options: ["La Mã", "Trung Quốc", "Ả Rập", "Ấn Độ"],
    correct: 1,
  },
  {
    question: "Thẻ tín dụng được phát triển vào thế kỷ nào?",
    options: ["Thế kỷ XVIII", "Thế kỷ XIX", "Thế kỷ XX", "Thế kỷ XXI"],
    correct: 2,
  },
  {
    question: "Bitcoin được tạo ra vào năm nào?",
    options: ["2005", "2008", "2010", "2012"],
    correct: 1,
  },
  {
    question: "Phương thức thanh toán nào không phải là tiền điện tử?",
    options: ["Bitcoin", "PayPal", "Tiền mặt", "Ethereum"],
    correct: 2,
  },
]

const resultMessages = [
  "💻 Bạn thuộc kỷ nguyên kỹ thuật số! Chuyên gia về thanh toán điện tử.",
  "💳 Bạn là nhà giao dịch hiện đại! Hiểu rõ về hệ thống ngân hàng.",
  "💵 Bạn có kiến thức vừa phải! Cần tìm hiểu thêm về tiền tệ.",
  "🪙 Bạn là thương nhân thời cổ đại! Hiểu rõ nền tảng của thương mại.",
  "🐂 Bạn là người theo dõi sơ khai! Bắt đầu hành trình khám phá tiền tệ.",
]

export default function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[currentQuestion]

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index)
    setAnswered(true)
    if (index === question.correct) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setFinished(true)
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setFinished(false)
  }

  const resultIndex = Math.floor((score / quizQuestions.length) * resultMessages.length)

  return (
    <section className="py-20 px-4 md:px-8 bg-muted">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-secondary font-montserrat">
          🧠 Bạn Thuộc Thời Kỳ Nào?
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Trả lời 5 câu hỏi nhanh để khám phá kiến thức của bạn về tiền tệ
        </p>

        {!finished ? (
          <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-lg">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-bold text-primary">
                  Câu hỏi {currentQuestion + 1}/{quizQuestions.length}
                </p>
                <p className="text-sm font-bold text-primary">Điểm: {score}</p>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h3 className="text-2xl font-bold text-foreground mb-6 font-montserrat">{question.question}</h3>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !answered && handleAnswer(index)}
                  disabled={answered}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-medium ${
                    selectedAnswer === index
                      ? index === question.correct
                        ? "border-green-500 bg-green-50 text-green-900"
                        : "border-red-500 bg-red-50 text-red-900"
                      : answered && index === question.correct
                        ? "border-green-500 bg-green-50 text-green-900"
                        : "border-border hover:border-primary"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    {option}
                    {selectedAnswer === index && (
                      <span className="text-xl">{index === question.correct ? "✓" : "✗"}</span>
                    )}
                    {answered && index === question.correct && selectedAnswer !== index && (
                      <span className="text-xl">✓</span>
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={!answered}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-50 font-montserrat"
            >
              {currentQuestion === quizQuestions.length - 1 ? "Xem Kết Quả" : "Câu Tiếp Theo"}
            </button>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary rounded-2xl p-8 shadow-lg text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4 animate-bounce">
                {score >= 4 ? "🏆" : score >= 3 ? "⭐" : score >= 2 ? "✨" : "🌟"}
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-2 font-montserrat">
                Kết Quả: {score}/{quizQuestions.length} Điểm
              </h3>
              <p className="text-lg text-foreground mb-6">
                {resultMessages[Math.min(resultIndex, resultMessages.length - 1)]}
              </p>
            </div>

            {/* Result Message */}
            <div className="bg-card border border-border rounded-lg p-4 mb-6">
              {score === 5 && <p className="text-foreground">🎯 Xuất sắc! Bạn là chuyên gia về lịch sử tiền tệ!</p>}
              {score === 4 && <p className="text-foreground">👏 Rất tốt! Bạn hiểu rõ về sự phát triển của tiền tệ.</p>}
              {score === 3 && <p className="text-foreground">📚 Bạn có kiến thức cơ bản tốt, hãy tiếp tục học hỏi!</p>}
              {score < 3 && (
                <p className="text-foreground">🚀 Bắt đầu tốt! Hãy khám phá thêm về tiền tệ qua các thời đại.</p>
              )}
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-montserrat"
            >
              Chơi Lại
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
