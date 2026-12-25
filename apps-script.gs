// Google Apps Script: nhận dữ liệu từ web và ghi vào 2 Google Sheet
const SHEETS = {
  pre:  '1s5HRsp6lJLCfaITOITgt-n9a4nQMcSLEGiWUPOU6F5o',  // Kết quả TRƯỚC trải nghiệm
  post: '1EqfkYrALTGoPkqX-IJonS-MvP852fLPpfXl83wEmgjs'   // Kết quả SAU trải nghiệm
};

const APP_TOKEN = 'GIAPCOT_AR_2027'; // Khớp với CONFIG.APP_TOKEN trong data.js

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // Xếp hàng ghi tuần tự khi nhiều người nộp cùng lúc
    const d = JSON.parse(e.postData.contents);

    // 1. Xác thực nguồn gửi từ ứng dụng chính thức
    if (d.token !== APP_TOKEN) {
      return out('loi: token khong hop le');
    }

    // 2. Kiểm tra giai đoạn (phase) và nhóm thực nghiệm (group)
    const id = SHEETS[d.phase];
    if (!id) return out('loi: phase khong hop le');
    if (!['AR', 'DC'].includes(d.group)) return out('loi: nhom khong hop le');

    // 3. Chống ghi trùng bản ghi (khi trình duyệt gửi dự phòng no-cors)
    if (d.uid) {
      const cache = CacheService.getScriptCache();
      if (cache.get(d.uid)) return out('ok');
      cache.put(d.uid, '1', 3600); // Lưu chống trùng trong 60 phút
    }

    const sh = SpreadsheetApp.openById(id).getSheets()[0];

    // 4. Loại bỏ các trường kỹ thuật (phase, uid, token) để không tạo cột rác trên Sheet
    const EXCLUDE = ['phase', 'uid', 'token'];
    const keys = Object.keys(d).filter(k => !EXCLUDE.includes(k));

    let head = sh.getLastColumn()
      ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String)
      : [];

    if (!head.length || head.every(h => h === '')) {
      head = keys;
      sh.getRange(1, 1, 1, keys.length).setValues([keys]);
    } else {
      const add = keys.filter(k => !head.includes(k));
      if (add.length) {
        sh.getRange(1, head.length + 1, 1, add.length).setValues([add]);
        head = head.concat(add);
      }
    }

    sh.appendRow(head.map(k => (d[k] !== undefined ? d[k] : '')));
    return out('ok');
  } catch (err) {
    return out('loi: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out('Web app dang chay (v2 - da bao mat)');
}

function out(t) {
  return ContentService.createTextOutput(t);
}
