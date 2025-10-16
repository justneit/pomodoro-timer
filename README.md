⏱️ Ứng dụng Pomodoro Timer

Pomodoro Timer là một ứng dụng được xây dựng bằng Expo
 sử dụng công cụ create-expo-app
.
Ứng dụng giúp bạn quản lý thời gian làm việc hiệu quả hơn thông qua phương pháp Pomodoro — chia nhỏ thời gian làm việc thành các khoảng ngắn xen kẽ với thời gian nghỉ ngắn để duy trì sự tập trung và năng suất.

🧩 Tính năng nổi bật

🕒 Đồng hồ Pomodoro:
Cho phép bạn thiết lập và bắt đầu các phiên làm việc (Work) và nghỉ ngơi (Break) với thời lượng tùy chỉnh.

📊 Thống kê phiên làm việc:
Hiển thị biểu đồ hoặc số liệu thống kê về số lượng phiên Pomodoro bạn đã hoàn thành trong ngày, giúp bạn theo dõi tiến độ học tập và làm việc.

🔔 Thông báo & Âm thanh:
Cảnh báo khi kết thúc phiên làm việc hoặc nghỉ ngơi, giúp bạn không bị mất tập trung.

⚙️ Tùy chỉnh thời gian:
Người dùng có thể dễ dàng điều chỉnh độ dài phiên làm việc và nghỉ ngắn/nghỉ dài theo thói quen cá nhân.

🌗 Giao diện thân thiện:
Thiết kế tối giản, trực quan, dễ sử dụng trên cả Android, iOS, và Web (qua Expo).

🚀 Bắt đầu sử dụng
1️⃣ Cài đặt môi trường

Trước khi bắt đầu, hãy đảm bảo rằng bạn đã cài đặt:

Node.js
 (phiên bản LTS khuyến nghị)

Expo CLI

Trình giả lập Android hoặc iOS (nếu muốn chạy thử trên máy tính)

2️⃣ Cài đặt dependencies

Mở terminal tại thư mục dự án và chạy:

npm install

3️⃣ Khởi động ứng dụng

Chạy lệnh sau để khởi động dự án:

npx expo start


Sau khi chạy, bạn sẽ thấy menu trong terminal với các lựa chọn sau:

Press a → Mở ứng dụng trong trình giả lập Android

Press i → Mở ứng dụng trong trình giả lập iOS

Press w → Mở ứng dụng trong trình duyệt Web

Scan mã QR bằng Expo Go App trên điện thoại để chạy trực tiếp (Android/iOS)

🧠 Phương pháp Pomodoro là gì?

Phương pháp Pomodoro là một kỹ thuật quản lý thời gian được phát triển bởi Francesco Cirillo.
Nó dựa trên nguyên tắc làm việc trong các chu kỳ ngắn (thường 25 phút), gọi là “Pomodoro”, xen kẽ với các khoảng nghỉ ngắn (5 phút) và nghỉ dài hơn (15–30 phút) sau mỗi 4 chu kỳ.
Mục tiêu là giúp bạn:

Tăng khả năng tập trung

Giảm sự trì hoãn

Quản lý thời gian hiệu quả hơn

🛠️ Công nghệ sử dụng

Expo / React Native – xây dựng ứng dụng đa nền tảng

React Hooks – quản lý trạng thái và logic

Reanimated / Animated API – hiệu ứng chuyển động mượt mà

AsyncStorage – lưu trữ dữ liệu cục bộ

Victory / Recharts (hoặc tương tự) – hiển thị biểu đồ thống kê
📱 Nền tảng hỗ trợ

Ứng dụng hoạt động tốt trên:

Android 7.0+

iOS 13+

Web (qua trình duyệt hỗ trợ Expo)

💡 Gợi ý phát triển thêm

Đăng nhập và đồng bộ dữ liệu người dùng

Lưu lịch sử làm việc theo ngày/tháng

Chế độ nền (background mode)

Tùy chọn âm thanh thông báo

Widget đếm ngược trên màn hình chính

👨‍💻 Người thực hiện

Tên: Nguyễn Chánh Tiến

Dự án cá nhân học tập – phục vụ việc rèn luyện kỹ năng React Native và Expo.
