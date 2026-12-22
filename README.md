
# Web AR chữ Giáp Cốt (MindAR)

## Cài đặt
1. Tạo thư mục `img/`, thêm ảnh chữ Giáp Cốt `1.png` … `10.png` theo thứ tự: 日 月 山 水 人 木 马 鱼 羊 雨. Lấy từ nguồn đáng tin cậy, ghi nguồn và giấy phép vào báo cáo.
2. Chạy thử trên máy tính: `python -m http.server`, mở http://localhost:8000/cards.html, tải 10 thẻ.
3. Vào https://hiukim.github.io/mind-ar-js-doc/tools/compile, chọn 10 thẻ đúng thứ tự, tải `targets.mind` về cùng thư mục.
4. Đưa cả thư mục lên GitHub Pages (camera cần HTTPS). In thẻ, mở web trên điện thoại.

## Thực nghiệm
- Nhóm AR: `.../index.html?g=AR`. Nhóm đối chứng: `?g=DC`. Nhóm đối chứng không cần thẻ.
- Đổi thời gian học tối thiểu ở `MIN_SECONDS` trong `data.js`.

## Lưu dữ liệu vào Google Sheet
Trong Sheet: Tiện ích mở rộng > Apps Script, dán:

    function doPost(e){
      const d=JSON.parse(e.postData.contents), s=SpreadsheetApp.getActiveSheet();
      if(s.getLastRow()===0) s.appendRow(Object.keys(d));
      const h=s.getRange(1,1,1,s.getLastColumn()).getValues()[0];

      s.appendRow(h.map(k=>d[k]??''));
      return ContentService.createTextOutput('ok');
    }

Triển khai > Ứng dụng web > quyền truy cập "Bất kỳ ai", dán link vào `SHEET_URL`.

## Ảnh cho cảnh AR (đặt trong img/, n = 1…10)
- `n.png`: chữ Giáp Cốt (đã có)
- `n_kim.png`: Kim văn, `n_tieu.png`: Tiểu triện (lấy từ nguồn tra cứu chữ Hán đáng tin cậy)
- `objn.png`: hình minh họa vật thể (mặt trời, núi, cá…), PNG nền trong suốt, vuông
- Khải thể được vẽ tự động. Thiếu ảnh nào thì phần đó bị bỏ trống.

## Mã QR
Dùng QR để mở web (link GitHub Pages + ?g=AR). Camera nhận diện bằng thẻ chữ, không dùng chính mã QR.