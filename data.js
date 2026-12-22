const CONFIG = {
  SHEET_URL: "https://script.google.com/macros/s/AKfycbzzofGRtOQb72kRuyxoOkg9MYI4I2KU_mF9-lFU0TfBQAF_4gbZuyzBOpMCIkTcPnkR/exec",      // dán link Web app Apps Script (kết thúc bằng /exec), xem README
  MIN_SECONDS: 0      // 0 = không bắt buộc thời gian học (muốn bắt buộc thì đặt số giây, giống nhau cho 2 nhóm)
};
// Thứ tự = thứ tự ảnh khi biên dịch targets.mind. Ảnh chữ: img/1.png ... img/10.png
// Nội dung là BẢN NHÁP, cần chuyên gia văn tự cổ duyệt
const CHARS = [
 ["日","rì","Mặt trời","Hình tròn có nét hoặc chấm ở giữa, vẽ mặt trời.","Lời bói thời Thương có ghi chép về hiện tượng thời tiết, thiên văn."],
 ["月","yuè","Mặt trăng","Chữ 月 trong Giáp Cốt văn mô phỏng hình trăng lưỡi liềm.","Mặt trăng gắn với việc tính tháng; người Thương dùng lịch âm dương theo tuần trăng."],
 ["山","shān","Núi","Các đỉnh núi nối liền nhau.","Núi là đối tượng được người Thương cúng tế."],
 ["水","shuǐ","Nước","Dòng chảy uốn lượn và các giọt nước.","Sông nước gắn với nông nghiệp và lũ lụt vùng Hoàng Hà."],
 ["人","rén","Người","Người đứng nghiêng, thấy thân và tay.","Là bộ phận cấu tạo nên rất nhiều chữ khác."],
 ["木","mù","Cây","Thân cây với cành ở trên, rễ ở dưới.","Ghép hai chữ thành 林 (rừng)."],
 ["马","mǎ","Ngựa","Đầu, bờm, chân và đuôi ngựa (phồn thể 馬).","Ngựa được dùng kéo xe trong chiến trận và săn bắn."],
 ["鱼","yú","Cá","Đầu, vảy, vây và đuôi cá (phồn thể 魚).","Phản ánh hoạt động đánh bắt cá."],
 ["羊","yáng","Cừu, dê","Đầu con vật với cặp sừng cong.","Là vật hiến tế quan trọng."],
 ["雨","yǔ","Mưa","Những hạt mưa rơi từ trên trời xuống.","Cầu mưa và hỏi mưa là nội dung bói thường gặp."]
];
// Thang Likert 1–5, theo 4 chiều của mục tiêu (1)
const LIKERT = [
 ["HN1","Tôi thấy được mối liên hệ giữa hình dạng và nghĩa của chữ Giáp Cốt."],
 ["HN2","Tôi có thể đoán nghĩa một số chữ Giáp Cốt qua hình dạng."],
 ["LS1","Tôi hiểu chữ Giáp Cốt được dùng trong bối cảnh lịch sử nào."],
 ["LS2","Tôi hiểu chữ Giáp Cốt phản ánh đời sống người thời Thương."],
 ["TM1","Tôi thấy chữ Giáp Cốt có giá trị thẩm mỹ."],
 ["TM2","Tôi thấy chữ Giáp Cốt thể hiện tư duy của người xưa."],
 ["BT1","Tôi cho rằng chữ Giáp Cốt cần được bảo tồn."],
 ["BT2","Tôi sẵn sàng tìm hiểu hoặc giới thiệu chữ Giáp Cốt cho người khác."]
];

// Chạy thử: thêm ?n=1 vào link để chỉ dùng n chữ đầu tiên (n=1 là chỉ chữ 日)
const _N=+new URLSearchParams(location.search).get('n');
if(_N>0) CHARS.splice(_N);
