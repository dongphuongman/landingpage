# Landing page Orgo

Trang giới thiệu Orgo bằng tiếng Việt.

Mọi thay đổi đi qua pull request vào `main`.

## Mở trang trên máy

Chạy một lệnh ở thư mục gốc của repo (cần Python 3), rồi mở http://localhost:8000:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Trang là HTML, CSS và JavaScript thuần, không cần cài thư viện hay build. Mở qua máy chủ như trên, không mở thẳng `index.html`, vì trình duyệt có thể chặn tải font từ file.

Mỗi khi sửa `styles.css` hoặc `main.js`, tăng số `?v=` của cả hai đường dẫn trong `index.html`, để trình duyệt và Cloudflare không dùng lại file cũ.

Font Be Vietnam Pro theo giấy phép SIL OFL 1.1, xem `fonts/OFL.txt`.
