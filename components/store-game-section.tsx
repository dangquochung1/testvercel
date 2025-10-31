"use client"

import { useState } from "react"

const storeScenarios = [
  {
    id: 1,
    era: "Thời cổ đại",
    item: "Gốm sứ",
    correctPayment: "Đổi hàng lấy hàng",
    image: "/ancient-pottery-market.jpg",
    hint: "Lúc này chưa có tiền tệ",
  },
  {
    id: 2,
    era: "Thời tiền kim loại",
    item: "Vải lụa",
    correctPayment: "Đồng xu",
    image: "/silk-market-ancient-coins.jpg",
    hint: "Thời đại trao đổi bằng kim loại quý",
  },
  {
    id: 3,
    era: "Thời tiền giấy",
    item: "Đồ gốm",
    correctPayment: "Tiền giấy",
    image: "/ancient-paper-money-shop.jpg",
    hint: "Tiền giấy đã trở nên phổ biến",
  },
  {
    id: 4,
    era: "Thời ngân hàng",
    item: "Trang sức",
    correctPayment: "Thẻ ngân hàng",
    image: "/modern-jewelry-store.jpg",
    hint: "Giao dịch hiện đại với thẻ",
  },
]

const paymentMethods = ["Đổi hàng lấy hàng", "Đồng xu", "Tiền giấy", "Thẻ ngân hàng", "Quét QR"]

export default function StoreGameSection() {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0)
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [score, setScore] = useState(0)

  const scenario = storeScenarios[currentScenarioIndex]
  const isCorrect = selectedPayment === scenario.correctPayment

  const handlePaymentSelect = (method: string) => {
    setSelectedPayment(method)
    if (method === scenario.correctPayment) {
      setFeedback(`🎉 Đúng rồi! ${method} là phương thức thanh toán đúng cho thời kỳ ${scenario.era}`)
      setScore(score + 1)
    } else {
      setFeedback(`⏳ Chưa đúng! ${method} chưa được sử dụng vào ${scenario.era}. Gợi ý: ${scenario.hint}`)
    }
  }

  const handleNext = () => {
    if (currentScenarioIndex < storeScenarios.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1)
      setSelectedPayment(null)
      setFeedback(null)
    }
  }

  const handleReset = () => {
    setCurrentScenarioIndex(0)
    setSelectedPayment(null)
    setFeedback(null)
    setScore(0)
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-muted">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-secondary font-montserrat">
          🏪 Cửa hàng Thời gian
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Chọn phương thức thanh toán phù hợp cho mỗi thời kỳ
        </p>

        <div className="bg-card border-2 border-border rounded-2xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Store Image */}
            <div className="flex flex-col justify-center">
              <img
                src={scenario.image || "/placeholder.svg"}
                alt={scenario.era}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded">
                <p className="font-bold text-secondary mb-1">Gợi ý:</p>
                <p className="text-foreground">{scenario.hint}</p>
              </div>
            </div>

            {/* Choices */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-6">
                  <p className="text-sm font-bold text-primary mb-2">THỜI KỲ: {scenario.era}</p>
                  <h3 className="text-3xl font-bold text-foreground font-montserrat">
                    Chọn cách thanh toán cho {scenario.item}
                  </h3>
                </div>

                {/* Payment Options */}
                <div className="space-y-3 mb-6">
                  {paymentMethods.map((method) => (
                    <button
                      key={method}
                      onClick={() => handlePaymentSelect(method)}
                      disabled={selectedPayment !== null}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-medium ${
                        selectedPayment === method
                          ? isCorrect
                            ? "border-green-500 bg-green-50 text-green-900"
                            : "border-red-500 bg-red-50 text-red-900"
                          : "border-border hover:border-primary hover:bg-muted"
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        {method}
                        {selectedPayment === method && <span className="text-xl">{isCorrect ? "✓" : "✗"}</span>}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Feedback */}
                {feedback && (
                  <div
                    className={`p-4 rounded-lg font-bold mb-6 ${
                      isCorrect ? "bg-green-100 text-green-900" : "bg-blue-100 text-blue-900"
                    }`}
                  >
                    {feedback}
                  </div>
                )}
              </div>

              {/* Score and Navigation */}
              <div>
                <div className="mb-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Điểm số</p>
                  <p className="text-3xl font-bold text-primary font-montserrat">
                    {score}/{storeScenarios.length}
                  </p>
                </div>

                {currentScenarioIndex < storeScenarios.length - 1 ? (
                  <button
                    onClick={handleNext}
                    disabled={selectedPayment === null}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-50 font-montserrat"
                  >
                    Tiếp tục →
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-montserrat"
                  >
                    Chơi lại
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
