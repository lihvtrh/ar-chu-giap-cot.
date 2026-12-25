const CONFIG = {
  SHEET_URL: "https://script.google.com/macros/s/AKfycbzzofGRtOQb72kRuyxoOkg9MYI4I2KU_mF9-lFU0TfBQAF_4gbZuyzBOpMCIkTcPnkR/exec",      // dán link Web app Apps Script (kết thúc bằng /exec), xem README
  MIN_SECONDS: 480,   // thời gian học tối thiểu, giống nhau cho 2 nhóm (chỉnh theo kết quả chạy thử)
  MAX_WAIT: 900       // sau số giây này, nhóm AR được bấm Xong dù còn thẻ chưa quét được
};
// Thứ tự = thứ tự ảnh khi biên dịch targets.mind. Ảnh chữ: img/1.png ... img/10.png
// Nội dung là BẢN NHÁP, cần chuyên gia văn tự cổ duyệt
const CHARS = [
 ["日","rì","Mặt trời","Hình tròn có nét hoặc chấm ở giữa, vẽ mặt trời.","Người Thương có nghi lễ đón và tiễn mặt trời (出入日)."],
 ["月","yuè","Mặt trăng","Mô phỏng hình trăng lưỡi liềm.","Bốc từ có ghi nguyệt thực; chữ 月 cũng dùng để chỉ tháng."],
 ["山","shān","Núi","Các đỉnh núi nối liền nhau.","Người Thương cúng tế thần núi."],
 ["水","shuǐ","Nước","Dòng chảy uốn lượn và các giọt nước.","Người Thương sống gần sông và cúng tế thần sông 河 (Hoàng Hà)."],
 ["人","rén","Người","Người đứng nghiêng, thấy thân và tay.","Bốc từ dùng chữ 人 khi chép về con người, kể cả khi đếm số người."],
 ["木","mù","Cây","Thân cây với cành ở trên, rễ ở dưới.","Gỗ là vật liệu quan trọng để dựng nhà, đóng xe, làm công cụ."],
 ["马","mǎ","Ngựa","Đầu, bờm, chân và đuôi ngựa (phồn thể 馬).","Khảo cổ ở Ân Khư đã tìm thấy hố chôn xe ngựa."],
 ["鱼","yú","Cá","Đầu, vảy, vây và đuôi cá (phồn thể 魚).","Bốc từ có nhắc đến việc đánh bắt cá."],
 ["羊","yáng","Cừu, dê","Đầu con vật với cặp sừng cong.","Cừu, dê là vật hiến tế quan trọng."],
 ["雨","yǔ","Mưa","Những hạt mưa rơi từ trên trời xuống.","Bốc từ thường hỏi trời có mưa không, mưa đến từ hướng nào."]
];
// Cùng thứ tự với CHARS: [âm Hán Việt, còn lại đến nay, câu hỏi gợi mở]. BẢN NHÁP, cần đối chiếu nguồn
const MORE = [
 ["nhật","日期 (ngày tháng), “nhật ký”.","Vì sao người xưa lại làm lễ với mặt trời?"],
 ["nguyệt","一月 (tháng Một), “nguyệt san”.","Vì sao trăng được dùng để tính tháng?"],
 ["sơn","山水 (phong cảnh), “sơn hà”.","Núi có ý nghĩa gì với người xưa?"],
 ["thủy","喝水 (uống nước), “thủy lợi”.","Sông nước đem lại lợi và hại gì?"],
 ["nhân","人民, “nhân dân”; ghép thành 从, 众.","Vì sao người xưa vẽ người nhìn nghiêng?"],
 ["mộc","树木 (cây cối); 休 (người tựa cây là nghỉ).","Chữ 休 cho thấy quan hệ gì giữa người và cây?"],
 ["mã","马上 (ngay lập tức), “mã lực”.","Vì sao “trên lưng ngựa” lại thành nghĩa “ngay”?"],
 ["ngư","年年有余 (余 đồng âm với 鱼).","Vì sao cá tượng trưng cho sự dư dả?"],
 ["dương","羊 có trong chữ 美, 善; “sơn dương”.","Vì sao chữ “đẹp” có bộ phận 羊?"],
 ["vũ","下雨 (trời mưa), “phong vũ”.","Vì sao người Thương phải bói hỏi mưa?"]
];
// Câu hỏi hiểu biết văn hóa: [mã cột, câu hỏi, 4 lựa chọn (lựa chọn ĐẦU là đáp án đúng), chỉ số chữ liên quan]
const CULTURE = [
 ["VH1","Khi bói về mưa, người Thương thường hỏi gì?",["Mưa đến từ hướng nào","Giá lúa sau mưa","Tên của thần mưa","Cách đo lượng mưa"],9],
 ["VH2","Khảo cổ ở Ân Khư đã tìm thấy gì liên quan đến ngựa?",["Hố chôn xe ngựa","Tượng ngựa bằng đá quý","Sách dạy nuôi ngựa","Tiền đúc hình ngựa"],6],
 ["VH3","Bốc từ ghi chép hiện tượng nào liên quan đến mặt trăng?",["Nguyệt thực","Thủy triều","Sao chổi","Cầu vồng"],1],
 ["VH4","Người Thương có nghi lễ nào với mặt trời?",["Đón và tiễn mặt trời","Đo bóng nắng để thu thuế","Vẽ mặt trời lên cổng thành","Nhịn ăn lúc giữa trưa"],0]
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
if(_N>0){CHARS.splice(_N);const k=CULTURE.filter(q=>q[3]<_N);CULTURE.length=0;CULTURE.push(...k);}
