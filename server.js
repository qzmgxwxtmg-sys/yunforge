const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'submissions.json');

// 瑙ｆ瀽 JSON 鍜岃〃鍗曟暟鎹?app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 鎻愪緵闈欐€佹枃浠?app.use(express.static(__dirname));

// ===== 璇诲彇宸蹭繚瀛樼殑鎶ュ悕鏁版嵁 =====
function loadSubmissions() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// ===== 淇濆瓨鎶ュ悕鏁版嵁 =====
function saveSubmissions(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

// ===== API: 鎻愪氦鎶ュ悕 =====
app.post('/api/submit', (req, res) => {
  const { name, email, company, message } = req.body;

  // 绠€鍗曢獙璇?  if (!name || !email) {
    return res.status(400).json({ ok: false, msg: '濮撳悕鍜岄偖绠变负蹇呭～椤? });
  }

  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: name.trim(),
    email: email.trim(),
    company: (company || '').trim(),
    message: (message || '').trim(),
    time: new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
    timestamp: Date.now()
  };

  const list = loadSubmissions();
  list.unshift(entry);
  saveSubmissions(list);

  // 缁堢閫氱煡
  console.log('');
  console.log('鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺?);
  console.log('  鏀跺埌鏂扮殑鎶ュ悕淇℃伅锛?);
  console.log('鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€');
  console.log(`  濮撳悕:    ${entry.name}`);
  console.log(`  閭:    ${entry.email}`);
  console.log(`  鍏徃:    ${entry.company || '(鏈～鍐?'}`);
  console.log(`  鏃堕棿:    ${entry.time}`);
  console.log(`  宸茬疮璁?${list.length} 鏉℃姤鍚嶈褰昤);
  console.log('鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺愨晲鈺?);
  console.log('');

  res.json({ ok: true, msg: '鎻愪氦鎴愬姛锛佹垜浠細灏藉揩涓庝綘鑱旂郴銆? });
});

// ===== API: 鏌ョ湅鎵€鏈夋姤鍚嶏紙绠€鍗曢壌鏉冿級 =====
app.get('/api/submissions', (req, res) => {
  const token = req.query.token;
  if (token !== 'yunadmin888') {
    return res.status(403).json({ ok: false, msg: '鏃犳潈闄愯闂? });
  }
  res.json(loadSubmissions());
});

// ===== API: 鍒犻櫎鏌愭潯璁板綍 =====
app.delete('/api/submit/:id', (req, res) => {
  const token = req.query.token;
  if (token !== 'yunadmin888') {
    return res.status(403).json({ ok: false, msg: '鏃犳潈闄愯闂? });
  }
  let list = loadSubmissions();
  list = list.filter(item => item.id !== req.params.id);
  saveSubmissions(list);
  res.json({ ok: true });
});

// ===== 绠＄悊鍚庡彴椤甸潰 =====
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// ===== 鍚姩 =====
app.listen(PORT, () => {
  console.log('');
  console.log('  鈽? 浜戝尃宸ュ潑 路 鍚庣鏈嶅姟宸插惎鍔?);
  console.log('  鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€');
  console.log(`  缃戠珯鍦板潃:  http://localhost:${PORT}`);
  console.log(`  绠＄悊鍚庡彴:  http://localhost:${PORT}/admin`);
  console.log(`  鎶ュ悕鏁版嵁:  submissions.json`);
  console.log('');
});

