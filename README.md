# My Personal Journal

**Nhật ký cá nhân - Ứng dụng ghi chép, theo dõi tâm trạng và lập kế hoạch riêng tư**

Một ứng dụng desktop/web offline giúp bạn ghi nhật ký hàng ngày, chụp ảnh cá nhân, theo dõi mood qua ảnh thật, lập kế hoạch và lưu trữ mọi thứ **hoàn toàn cục bộ trên máy tính**.

---

## 🌟 Mô tả dự án

**My Personal Journal** là dự án cá nhân giúp người dùng:
- Ghi chép suy nghĩ, cảm xúc hàng ngày một cách tự do
- Theo dõi tâm trạng bằng **ảnh mood thực tế** (không dùng emoji cố định)
- Lưu ảnh cá nhân kèm mô tả
- Lập kế hoạch ngắn hạn & dài hạn
- Xem lại lịch sử và thống kê cá nhân

**Tất cả dữ liệu được lưu trữ trực tiếp trên máy tính**, không cần internet, không gửi dữ liệu lên server nào.

---

## 🎯 Mục tiêu dự án

- Học và thực hành **CRUD** operations với SQLite
- Xây dựng giao diện **Glassmorphism** hiện đại, thân thiện
- Tạo ứng dụng **offline-first**, tập trung vào quyền riêng tư
- Hỗ trợ tùy chỉnh cao (background, mood images)
- Xây dựng thói quen ghi nhật ký và tự phản ánh bản thân

---

## ✨ Tính năng chính

### Core Features
- **Daily Notes**: Viết note tự do (hỗ trợ markdown cơ bản), thêm tiêu đề, tags
- **Mood Tracker**: Chọn mood từ thư mục ảnh `moods/` (*.jpg)
- **Photo Attachment**: Chụp ảnh hoặc chọn từ thư viện, lưu kèm mô tả
- **Planning**: To-do list hàng ngày, mục tiêu tuần/tháng
- **History & Timeline**: Xem lại theo ngày, filter theo tag/mood
- **Statistics**: Biểu đồ mood, calendar heatmap, insights cá nhân

### Nâng cao & Cá nhân hóa
- **Glass Bottom Navigation**: Home, Thống kê, +, Yêu thích, Tài khoản
- **Background Customization**: Điều chỉnh độ sáng, tone màu, upload ảnh nền
- **Favorites**: Lưu mood kỷ niệm đặc biệt
- **Export**: Xuất dữ liệu thành JSON hoặc PDF
- **Search & Filter** mạnh mẽ
- **Streak counter** (số ngày ghi liên tiếp)

---

## 🛠 Công nghệ sử dụng (Tech Stack)

- **Frontend**: React + Tailwind CSS (Glassmorphism)
- **Backend / Storage**: SQLite (qua `better-sqlite3` hoặc `sql.js` cho web)
- **State Management**: Zustand hoặc Context API
- **Charts**: Chart.js hoặc Recharts
- **Date handling**: date-fns
- **Image handling**: Native File API + camera access
- **Export**: jsPDF
- **Desktop (khuyến nghị)**: Electron hoặc Tauri (để chạy như app thật trên máy)

**Hoàn toàn offline** - Tất cả chạy local.

---

## 📁 Cấu trúc dự án

```
my-personal-journal/
├── public/
│   └── moods/                  # Thư mục chứa *.jpg mood (vui_ve.jpg, khoc.jpg, ...)
├── src/
│   ├── components/             # MoodPicker, NoteCard, GlassNav, ...
│   ├── pages/                  # Home, Write, History, Stats, Favorites, Settings
│   ├── utils/                  # db.js, storage.js, dateUtils.js
│   ├── hooks/                  # useJournal, useMood, etc.
│   ├── store/                  # State management
│   └── assets/
├── data/                       # journal.db (SQLite file)
├── README.md
├── package.json
└── vite.config.js (hoặc electron config)
```

**Thư mục moods/**: Người dùng có thể tự thêm/xóa ảnh mood bất kỳ lúc nào.

---

## 💾 Lưu trữ dữ liệu (Offline)

- **Database**: SQLite (`journal.db`)
  - Bảng `entries`: id, date, title, content, mood_image, tags, photos
  - Bảng `moods`: path, name, used_count
  - Bảng `favorites`: mood entries đặc biệt
  - Bảng `todos`: kế hoạch & tasks
  - Bảng `settings`: background config, user info

- Tất cả lịch sử được lưu **trực tiếp trên máy** trong file `journal.db`
- Dễ backup (chỉ cần copy file db)
- Hỗ trợ export/import

---

## 🎨 UI/UX Design

### Phong cách
- **Glassmorphism**: Thanh navigation mờ, blur background
- **Calm & Minimal**: Tone màu nhẹ nhàng, focus vào nội dung
- **Mobile-first & Responsive**
- Background mặc định: Xanh dương pastel nhẹ

### Bottom Navigation (Glass)
- **Home** (🏠)
- **Thống kê** (📊) — Lịch + Biểu đồ mood + Lịch hẹn
- **+** (nút nổi giữa) — Thêm mood/note nhanh
- **Yêu thích** (❤️) — Album mood kỷ niệm
- **Tài khoản** (👤) — Settings, background customize, export

### Mood Picker
- Grid ảnh từ folder `moods/`
- Mỗi mood hiển thị preview ảnh + tên
- Hỗ trợ thêm mood mới qua Settings

### Tùy chỉnh
- Settings → Background: Slider brightness, color tone, upload custom image

---

## 🚀 Cách cài đặt & chạy

### 1. Clone project
```bash
git clone <your-repo>
cd my-personal-journal
```

### 2. Cài dependencies
```bash
npm install
```

### 3. Chuẩn bị moods
- Tạo thư mục `public/moods`
- Thêm các file `.jpg` (ví dụ: vui_ve.jpg, met_moi.jpg...)

### 4. Chạy
```bash
npm run dev
```

**Để build desktop app** (Electron):
```bash
npm run build:electron
```

---

## 📸 Screenshots

*(Sẽ được thêm sau khi hoàn thành UI)*

- Dashboard với mood ảnh lớn
- Write page
- Mood calendar trong Statistics
- Background customization

---

## 🔮 Hướng phát triển tương lai

- Chuyển sang Tauri (nhẹ hơn Electron)
- Thêm AI gợi ý phản ánh (local LLM)
- Voice input cho note
- Import từ ảnh (OCR)
- Multi-language (Tiếng Việt + English)
- Password / Biometric lock

---

## 📝 Lưu ý

- Dự án **100% offline** và tôn trọng quyền riêng tư
- Dữ liệu chỉ nằm trên máy bạn
- Dễ tùy chỉnh mood bằng cách thả ảnh vào thư mục `moods/`

---

**Made with ❤️ for personal growth & journaling habit**

**Bạn đang phát triển dự án này?**  
Hãy bắt đầu với phần SQLite schema trước! 

Nếu cần file `schema.sql` hoặc code mẫu cho component nào, cứ hỏi nhé.