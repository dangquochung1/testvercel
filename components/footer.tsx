export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-6">
          <p className="text-3xl mb-2">🪙</p>
          <h3 className="text-2xl font-bold mb-2 font-montserrat">Coppy Coin</h3>
          <p className="text-secondary-foreground/80 max-w-md mx-auto">Hành Trình Của Trao Đổi Và Đồng Tiền</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 py-8 border-t border-secondary-foreground/20">
          <div>
            <h4 className="font-bold mb-2 font-montserrat">Khám Phá</h4>
            <p className="text-sm text-secondary-foreground/80">Tìm hiểu lịch sử tiền tệ qua 5 thời kỳ</p>
          </div>
          <div>
            <h4 className="font-bold mb-2 font-montserrat">Học Tập</h4>
            <p className="text-sm text-secondary-foreground/80">Tham gia trò chơi và kiểm tra kiến thức</p>
          </div>
          <div>
            <h4 className="font-bold mb-2 font-montserrat">Sưu Tập</h4>
            <p className="text-sm text-secondary-foreground/80">Xem bộ sưu tập đồng tiền quý hiếm</p>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-6">
          <p className="text-sm text-secondary-foreground/80">© 2025 Coppy Coin. Tất cả quyền được bảo lưu.</p>
          <p className="text-xs text-secondary-foreground/60 mt-2">Tạo ra với ❤️ cho giáo dục về lịch sử tiền tệ</p>
        </div>
      </div>
    </footer>
  )
}
