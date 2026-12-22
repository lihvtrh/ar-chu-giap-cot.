// Google Apps Script: nhận dữ liệu từ web và ghi vào 2 Google Sheet
const SHEETS = {
  pre:  '1s5HRsp6lJLCfaITOITgt-n9a4nQMcSLEGiWUPOU6F5o',  // Kết quả TRƯỚC trải nghiệm
  post: '1EqfkYrALTGoPkqX-IJonS-MvP852fLPpfXl83wEmgjs'   // Kết quả SAU trải nghiệm
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const id = SHEETS[d.phase];
    if (!id) return out('loi: phase khong hop le');
    const sh = SpreadsheetApp.openById(id).getSheets()[0];
    if (d.uid) {                                    // bỏ qua bản gửi trùng (khi app gửi dự phòng)
      const cache = CacheService.getScriptCache();
      if (cache.get(d.uid)) return out('ok');
      cache.put(d.uid, '1', 600);
    }
    const keys = Object.keys(d).filter(k => k !== 'phase' && k !== 'uid');
    let head = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String) : [];
    if (!head.length || head.every(h => h === '')) {            // sheet trống: tạo dòng tiêu đề
      head = keys;
      sh.getRange(1, 1, 1, keys.length).setValues([keys]);
    } else {                                                     // thêm cột mới nếu có trường mới
      const add = keys.filter(k => !head.includes(k));
      if (add.length) { sh.getRange(1, head.length + 1, 1, add.length).setValues([add]); head = head.concat(add); }
    }
    sh.appendRow(head.map(k => d[k] !== undefined ? d[k] : ''));
    return out('ok');
  } catch (err) {
    return out('loi: ' + err);
  }
}
function doGet() { return out('Web app dang chay'); }
function out(t) { return ContentService.createTextOutput(t); }
