'use strict';

window.TRAINING_DATA = {
  trackInfo: {
    te: {
      name: 'สาย Text Editor (Notepad ล้วน)',
      short: 'Text Editor',
      tool: 'Notepad ล้วน + Chrome + FileZilla',
      tagline: 'ฝึกพิมพ์โค้ด HTML/CSS ด้วยมือล้วน แม่นโครงสร้าง เซฟ UTF-8 ไม่พลาด',
      heroTitle: 'คู่มือมือใหม่สาย Text Editor (Notepad ล้วน)',
      heroDesc: 'เริ่มจากศูนย์ก็เขียนโค้ดมือได้! เรียนผ่านภาพเปรียบเทียบ ฝึกพิมพ์จริงในแอพ แล้วซ้อมปิดคำใบ้ด้วย "โหมดซ้อม Notepad จริง"',
      rules: [
        'ใช้โปรแกรม Notepad ล้วนในการเขียนโค้ด (ไม่มี autocomplete)',
        'เซฟไฟล์ทุกครั้งด้วย Save as type: All Files และ Encoding: UTF-8',
        'แยกไฟล์สไตล์ style.css และใช้ Relative Path (images/...) เท่านั้น',
        'เวลาแข่ง 180 นาที ออฟไลน์ 100% ส่งงานผ่าน FTP และตรวจบน URL จริง'
      ]
    },
    we: {
      name: 'สาย Web Editor (Dreamweaver / RocketCake)',
      short: 'Web Editor',
      tool: 'Dreamweaver / RocketCake + Chrome + FileZilla',
      tagline: 'ออกแบบเว็บหลายหน้าสวยระดับมืออาชีพ จัด Responsive 3 ขนาด และ Export สะอาด',
      heroTitle: 'คู่มือมือใหม่สาย Web Editor (Dreamweaver / RocketCake)',
      heroDesc: 'ฝึกใช้แถบเครื่องมือออกแบบ (Design Bar) คลิกเพิ่มบล็อกและปรับสไตล์ พร้อมดูโค้ดคู่กันแบบ Split View เพื่อย้ายไปใช้ Dreamweaver หรือ RocketCake ได้ทันที',
      rules: [
        'ตั้งค่าโฟลเดอร์โปรเจกต์ (Site Folder) และคัดลอกภาพเข้า images/ ก่อนเริ่มวางหน้า',
        'ทำหน้าแรกและเมนูร่วมให้เสร็จก่อน แล้ว Duplicate เป็นหน้าอื่นเพื่อไม่ให้เมนูหลุด',
        'ตรวจ Responsive 3 ขนาดจอ (360 / 768 / 1280px) และตั้งชื่อไฟล์ภาษาอังกฤษตัวเล็กทั้งหมด',
        'Export ไฟล์สะอาด ส่งผ่าน FTP และตรวจจาก URL จริงบนคอมและมือถือภายใน 180 นาที'
      ]
    }
  },

  assets: {
    'images/school-banner.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" width="800" height="300"><defs><linearGradient id="sb-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e40af"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient><linearGradient id="sb-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.08"/></linearGradient></defs><rect width="800" height="300" rx="20" fill="url(#sb-bg)"/><circle cx="720" cy="40" r="110" fill="#ffffff" fill-opacity="0.10"/><circle cx="640" cy="280" r="95" fill="#7dd3fc" fill-opacity="0.18"/><circle cx="110" cy="295" r="70" fill="#93c5fd" fill-opacity="0.12"/><g transform="translate(525,52)"><rect width="225" height="190" rx="16" fill="url(#sb-card)" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/><rect x="0" y="0" width="225" height="32" rx="16" fill="#0f172a" fill-opacity="0.25"/><circle cx="20" cy="16" r="5" fill="#fca5a5"/><circle cx="36" cy="16" r="5" fill="#fde047"/><circle cx="52" cy="16" r="5" fill="#86efac"/><rect x="20" y="52" width="120" height="14" rx="7" fill="#ffffff" fill-opacity="0.88"/><rect x="20" y="76" width="180" height="10" rx="5" fill="#dbeafe" fill-opacity="0.7"/><rect x="20" y="96" width="150" height="10" rx="5" fill="#dbeafe" fill-opacity="0.55"/><rect x="20" y="122" width="56" height="44" rx="8" fill="#fde047" fill-opacity="0.9"/><rect x="85" y="122" width="56" height="44" rx="8" fill="#7dd3fc" fill-opacity="0.9"/><rect x="150" y="122" width="56" height="44" rx="8" fill="#86efac" fill-opacity="0.9"/></g><rect x="52" y="52" width="156" height="28" rx="14" fill="#ffffff" fill-opacity="0.2"/><text x="130" y="71" text-anchor="middle" fill="#f0f9ff" font-family="sans-serif" font-size="13" font-weight="bold">WebCamp Offline</text><text x="52" y="128" fill="#ffffff" font-family="sans-serif" font-size="40" font-weight="bold">ชุมนุมคอมพิวเตอร์</text><text x="52" y="168" fill="#e0f2fe" font-family="sans-serif" font-size="20">เรียนรู้ HTML &amp; CSS จากศูนย์จนทำเว็บได้จริง</text><rect x="52" y="200" width="218" height="46" rx="23" fill="#facc15"/><text x="161" y="230" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="18" font-weight="bold">รูปขึ้นแล้ว เก่งมาก!</text></svg>',
    'images/banner.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 280" width="800" height="280"><defs><linearGradient id="bn-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f766e"/><stop offset="55%" stop-color="#0d9488"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><rect width="800" height="280" rx="20" fill="url(#bn-bg)"/><circle cx="705" cy="220" r="120" fill="#a7f3d0" fill-opacity="0.18"/><circle cx="620" cy="45" r="75" fill="#ffffff" fill-opacity="0.12"/><path d="M0 245 Q200 195 400 235 T800 215 L800 280 L0 280 Z" fill="#064e3b" fill-opacity="0.18"/><g transform="translate(555,58)"><rect x="0" y="0" width="188" height="150" rx="16" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/><rect x="18" y="20" width="152" height="68" rx="10" fill="#ecfdf5" fill-opacity="0.92"/><circle cx="52" cy="48" r="12" fill="#f59e0b"/><path d="M30 82 L68 50 L98 72 L124 44 L158 82 Z" fill="#0d9488"/><rect x="18" y="102" width="106" height="12" rx="6" fill="#ffffff" fill-opacity="0.9"/><rect x="18" y="122" width="142" height="8" rx="4" fill="#ccfbf1" fill-opacity="0.75"/></g><rect x="52" y="48" width="196" height="28" rx="14" fill="#064e3b" fill-opacity="0.28"/><text x="150" y="67" text-anchor="middle" fill="#ccfbf1" font-family="sans-serif" font-size="13" font-weight="bold">images/banner.svg</text><text x="52" y="128" fill="#ffffff" font-family="sans-serif" font-size="40" font-weight="bold">ยินดีต้อนรับสู่เว็บไซต์</text><text x="52" y="168" fill="#d1fae5" font-family="sans-serif" font-size="20">ภาพนี้โหลดแบบออฟไลน์จากโฟลเดอร์ images/</text><rect x="52" y="196" width="198" height="40" rx="20" fill="#ffffff"/><text x="151" y="222" text-anchor="middle" fill="#0f766e" font-family="sans-serif" font-size="16" font-weight="bold">Relative Path ถูกต้อง</text></svg>',
    'images/poster.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 340" width="960" height="340"><defs><linearGradient id="ps-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="52%" stop-color="#6d28d9"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="960" height="340" rx="22" fill="url(#ps-bg)"/><circle cx="820" cy="110" r="130" fill="#f5d0fe" fill-opacity="0.16"/><circle cx="760" cy="300" r="90" fill="#a78bfa" fill-opacity="0.22"/><circle cx="150" cy="40" r="80" fill="#c4b5fd" fill-opacity="0.12"/><g transform="translate(765,165)" fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="5"><ellipse cx="0" cy="0" rx="88" ry="30" transform="rotate(-24)"/><ellipse cx="0" cy="0" rx="88" ry="30" transform="rotate(24)"/><ellipse cx="0" cy="0" rx="88" ry="30" transform="rotate(90)"/><circle cx="0" cy="0" r="16" fill="#fde047" stroke="none"/><circle cx="74" cy="-26" r="7" fill="#7dd3fc" stroke="none"/><circle cx="-68" cy="24" r="6" fill="#f9a8d4" stroke="none"/></g><g fill="#fde047" fill-opacity="0.9"><circle cx="640" cy="68" r="4"/><circle cx="890" cy="54" r="5"/><circle cx="690" cy="285" r="3"/><circle cx="570" cy="110" r="3"/></g><rect x="60" y="56" width="210" height="32" rx="16" fill="#ffffff" fill-opacity="0.2"/><text x="165" y="77" text-anchor="middle" fill="#faf5ff" font-family="sans-serif" font-size="14" font-weight="bold">Science Expo 2570</text><text x="60" y="150" fill="#ffffff" font-family="sans-serif" font-size="44" font-weight="bold">นิทรรศการวิทยาศาสตร์ 2570</text><text x="60" y="198" fill="#ede9fe" font-family="sans-serif" font-size="24">ปรับรูปไม่ให้ล้นจอมือถือ 360px ได้แล้ว!</text><rect x="60" y="232" width="290" height="48" rx="24" fill="#fde047"/><text x="205" y="263" text-anchor="middle" fill="#4c1d95" font-family="sans-serif" font-size="19" font-weight="bold">Responsive พร้อมเปิดทุกจอ</text></svg>'
  },

  levels: [
    { minStars: 0, lv: 1, title: 'Lv.1 มือใหม่หัดคลิก' },
    { minStars: 6, lv: 2, title: 'Lv.2 ช่างก่อสร้างเว็บ' },
    { minStars: 15, lv: 3, title: 'Lv.3 นักออกแบบหน้าจอ' },
    { minStars: 26, lv: 4, title: 'Lv.4 นักสืบแก้บั๊ก' },
    { minStars: 36, lv: 5, title: 'Lv.5 จอมยุทธ์พร้อมแข่ง' }
  ],

  badges: [
    { id: 'house', icon: '🏠', name: 'นักสร้างโครงบ้าน', desc: 'ผ่านด่าน 1–3 ครบ' },
    { id: 'painter', icon: '🎨', name: 'ช่างแต่งสี & กล่องพัสดุ', desc: 'ผ่านด่าน 4–5 ครบ' },
    { id: 'flex', icon: '🍱', name: 'จ้าวแห่งถาด Flexbox', desc: 'ผ่านด่าน 6' },
    { id: 'mobile', icon: '📱', name: 'ผู้พิชิตจอมือถือ', desc: 'ผ่านด่าน 7' },
    { id: 'detective', icon: '🕵️', name: 'นักสืบแก้บั๊ก', desc: 'ซ่อมลานเว็บพังครบทั้ง 4 ชุด' },
    { id: 'ready', icon: '🏆', name: 'พร้อมลงสนามแข่ง!', desc: 'ผ่านครบทั้ง 12 ด่าน' }
  ],

  concepts: [
    {
      title: 'ซองเอกสาร (Relative Path)',
      text: 'ถ้า index.html อยู่นอกสุด และรูปอยู่ในโฟลเดอร์ images/ ให้เขียน src="images/pic.svg" เสมอ ห้ามเขียน C:\\Users\\... เพราะพอย้ายไปเปิดเครื่องกรรมการ รูปจะหายทันที!'
    },
    {
      title: 'ชื่อไฟล์ที่ดี = ปลอดภัยบน Server',
      text: 'ตั้งชื่อไฟล์เป็นภาษาอังกฤษตัวพิมพ์เล็ก ไม่มีเว้นวรรค เช่น open-house.html จำไว้ว่าบน Server Linux ตัวใหญ่กับตัวเล็กไม่เหมือนกัน (Logo.svg ≠ logo.svg)'
    },
    {
      title: 'บอร์ดหน้าห้อง (FTP & Server)',
      text: 'การเปิดไฟล์ในเครื่อง (file://) คือแอบดูสมุดในโต๊ะตัวเอง ส่วนการส่ง FTP คือเอาใบงานไปแปะบอร์ดหน้าห้องให้กรรมการเปิดจาก URL จริง — แก้ในเครื่องแล้วต้องอัปโหลดทับซ้ำเสมอ!'
    }
  ],

  lessons: [
    {
      id: 1,
      week: 1,
      title: 'เปลี่ยนข้อความและสี (HTML vs CSS)',
      subtitle: 'แยกให้ออกว่าอันไหนคือโครงบ้าน อันไหนคือเสื้อผ้า',
      learn: '<p>ลองนึกภาพว่าหน้าเว็บคือ <strong>บ้าน 1 หลัง</strong> นะครับ 🏠</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 120" style="width:100%;height:auto;display:block;"><rect x="8" y="10" width="152" height="100" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/><path d="M52 52 L84 26 L116 52 Z" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/><rect x="60" y="52" width="48" height="32" fill="none" stroke="#1d4ed8" stroke-width="3"/><text x="84" y="101" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">HTML = โครงบ้าน</text><text x="176" y="68" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="24" font-weight="bold">+</text><rect x="194" y="10" width="152" height="100" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2"/><circle cx="270" cy="54" r="24" fill="#22c55e" fill-opacity="0.25" stroke="#16a34a" stroke-width="3"/><path d="M258 54 L268 64 L285 44" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="270" y="101" text-anchor="middle" fill="#854d0e" font-family="sans-serif" font-size="13" font-weight="bold">CSS = เสื้อผ้า/สี</text><text x="362" y="68" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="24" font-weight="bold">=</text><rect x="380" y="10" width="152" height="100" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/><path d="M424 52 L456 26 L488 52 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/><rect x="432" y="52" width="48" height="32" fill="#fef08a" stroke="#14532d" stroke-width="2"/><rect x="449" y="63" width="14" height="21" fill="#1d4ed8"/><text x="456" y="101" text-anchor="middle" fill="#065f46" font-family="sans-serif" font-size="13" font-weight="bold">เว็บสวยพร้อมโชว์!</text></svg></div><ul style="margin:8px 0 10px 18px;padding:0;"><li><strong>HTML</strong> เก็บเนื้อหา เช่น หัวข้อ <code>&lt;h1&gt;</code> และย่อหน้า <code>&lt;p&gt;</code></li><li><strong>CSS</strong> เก็บสีสันและการตกแต่ง เช่น <code>color: #15803d;</code></li></ul><div style="background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;padding:9px 12px;font-size:0.93em;color:#1e3a8a;">💡 <strong>เคล็ดลับมือใหม่:</strong> กดปุ่ม <em>ดูผลลัพธ์</em> ทุกครั้งหลังแก้ จะเห็นเว็บเปลี่ยนสดๆ ทันที!</div>',
      steps: [
        'เปลี่ยนข้อความใน <h1> จาก "เว็บยังไม่เสร็จ" เป็นชื่อเว็บโรงเรียนหรือชื่อทีมของหนู',
        'เพิ่มย่อหน้า <p> อย่างน้อย 1 ย่อหน้า แนะนำสั้นๆ ว่าหนูอยากสร้างเว็บอะไร',
        'ลองเปลี่ยนค่า color: #1d4ed8; เป็นสีอื่นที่ชอบ (เช่น #15803d เขียว หรือ #b91c1c แดง)'
      ],
      warmup: {
        prompt: 'เรียงแท็กสร้าง "ย่อหน้าข้อความ" ให้ถูกต้อง:',
        pieces: ['</p>', '<p>', 'สวัสดีครับ'],
        answer: ['<p>', 'สวัสดีครับ', '</p>'],
        explain: 'เก่งมาก! แท็ก HTML ส่วนใหญ่ทำงานเป็นคู่: แท็กเปิด <p> → เนื้อหา → แท็กปิด </p>'
      },
      hint: 'แท็ก <h1>...</h1> เก็บหัวข้อใหญ่ ส่วนย่อหน้าใช้ <p>...</p> ลองพิมพ์ต่อใต้บรรทัด <h1> ได้เลยนะ',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>เว็บแรกของฉัน</title>\n  <style>\n    body { font-family: sans-serif; padding: 20px; }\n    h1 { color: #1d4ed8; }\n  </style>\n</head>\n<body>\n  <h1>เว็บยังไม่เสร็จ</h1>\n</body>\n</html>'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>เว็บแรกของฉัน</title>\n  <style>\n    body { font-family: sans-serif; padding: 20px; }\n    h1 { color: #15803d; }\n  </style>\n</head>\n<body>\n  <h1>เว็บแรกของทีมเรา</h1>\n  <p>ยินดีต้อนรับ ฉันกำลังฝึกสร้างเว็บไซต์เพื่อไปแข่งขัน!</p>\n</body>\n</html>'
      },
      checks: [
        { label: 'มีหัวข้อ <h1> และเปลี่ยนจากคำเดิม "เว็บยังไม่เสร็จ" แล้ว', type: 'h1Not', value: 'เว็บยังไม่เสร็จ', tip: 'ลองแก้คำว่า "เว็บยังไม่เสร็จ" ข้างใน <h1>...</h1> ให้เป็นชื่อทีมของหนู', focusFile: 'index.html', focusNeedle: '<h1>' },
        { label: 'มีข้อความย่อหน้า <p> อย่างน้อย 1 ย่อหน้า', type: 'hasTag', tag: 'p', tip: 'เพิ่มบรรทัด <p>เขียนแนะนำทีมสั้นๆ</p> ใต้บรรทัด <h1> นะ', focusFile: 'index.html', focusNeedle: '</body>' }
      ],
      quiz: {
        question: 'ถ้าอยากเปลี่ยน "สี" ของหัวข้อให้เป็นสีเขียว แต่ข้อความเดิมยังอยู่ ต้องแก้ที่ส่วนไหน?',
        options: ['HTML (เนื้อหา)', 'CSS (สีและการตกแต่ง)', 'เปลี่ยนชื่อไฟล์เป็น .txt'],
        correct: 1,
        explain: 'ถูกต้อง! CSS ทำหน้าที่เหมือนเสื้อผ้าและการทาสี ส่วน HTML เก็บเนื้อหา'
      },
      teTask: 'เปิด Notepad → คัดลอกโค้ดนี้ → Save As → เลือก Save as type: All Files และ Encoding: UTF-8 ชื่อ index.html แล้วดับเบิลคลิกเปิดดู',
      weTask: 'เปิด Dreamweaver หรือ RocketCake → สร้างหน้าเปล่า 1 หน้า → ใส่หัวข้อ 1 อัน + ย่อหน้า 1 อัน + เปลี่ยนสีหัวข้อ → กด Preview'
    },
    {
      id: 2,
      week: 1,
      title: 'ชื่อแท็บ (title) vs หัวเรื่องใหญ่ (h1)',
      subtitle: 'รู้จักโครง HTML5 ขั้นต่ำที่ต้องพิมพ์ได้จากความจำ',
      learn: '<p>ไฟล์เว็บทุกไฟล์แบ่งเป็น <strong>2 ห้องใหญ่ๆ</strong> ที่ทำงานคนละหน้าที่กันครับ:</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 155" style="width:100%;height:auto;display:block;"><rect x="16" y="10" width="508" height="135" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="10" width="508" height="36" rx="14" fill="#e2e8f0"/><rect x="16" y="34" width="508" height="12" fill="#e2e8f0"/><circle cx="38" cy="28" r="5" fill="#ef4444"/><circle cx="54" cy="28" r="5" fill="#f59e0b"/><circle cx="70" cy="28" r="5" fill="#22c55e"/><rect x="92" y="16" width="190" height="26" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="187" y="34" text-anchor="middle" fill="#1d4ed8" font-family="sans-serif" font-size="12" font-weight="bold">งานกีฬาโรงเรียน</text><rect x="302" y="17" width="206" height="24" rx="12" fill="#dbeafe"/><text x="405" y="33" text-anchor="middle" fill="#1e40af" font-family="sans-serif" font-size="12" font-weight="bold">← &lt;title&gt; อยู่ใน &lt;head&gt;</text><rect x="32" y="58" width="476" height="72" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="2" stroke-dasharray="6,4"/><text x="48" y="86" fill="#166534" font-family="sans-serif" font-size="18" font-weight="bold">งานกีฬาสีประจำปี (&lt;h1&gt;)</text><text x="48" y="112" fill="#15803d" font-family="sans-serif" font-size="13">หัวข้อรอง &lt;h2&gt; และรายการ &lt;ul&gt;&lt;li&gt; ทั้งหมดอยู่ใน &lt;body&gt;</text><rect x="342" y="96" width="152" height="24" rx="12" fill="#bbf7d0"/><text x="418" y="112" text-anchor="middle" fill="#14532d" font-family="sans-serif" font-size="12" font-weight="bold">ส่วนที่คนเห็น = &lt;body&gt;</text></svg></div><ul style="margin:8px 0 0 18px;padding:0;"><li><strong>&lt;head&gt;</strong> = หลังบ้าน (เช่น <code>&lt;title&gt;</code> ชื่อบนแถบแท็บข้างบน)</li><li><strong>&lt;body&gt;</strong> = หน้าบ้าน (ของทุกอย่างที่โชว์ให้คนอ่านบนหน้าเว็บ)</li></ul>',
      steps: [
        'เปลี่ยนข้อความใน <title> ให้เป็น "งานกีฬาโรงเรียน"',
        'ใส่หัวข้อใหญ่ <h1> 1 อัน และหัวข้อรอง <h2> 1 อัน',
        'เพิ่มรายการกำหนดการแบบจุด <ul> ที่มี <li> อย่างน้อย 2 ข้อ'
      ],
      warmup: {
        prompt: 'เรียงลำดับชั้นของชื่อเว็บ "งานกีฬา" ที่โชว์บนแท็บเบราว์เซอร์:',
        pieces: ['</head>', '<head>', '<title>งานกีฬา</title>'],
        answer: ['<head>', '<title>งานกีฬา</title>', '</head>'],
        explain: 'ใช่เลย! <title> ต้องซ่อนอยู่ในกล่อง <head> เสมอ เพื่อไปแสดงเป็นชื่อบนแท็บเบราว์เซอร์'
      },
      hint: 'ตัวอย่างรายการ:\n<ul>\n  <li>08:30 น. พิธีเปิด</li>\n  <li>10:00 น. แข่งขันกีฬา</li>\n</ul>',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>หน้าเปล่า</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>ยังไม่มีชื่อเรื่อง</h1>\n</body>\n</html>'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>งานกีฬาโรงเรียน</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>งานกีฬาสีประจำปี 2570</h1>\n  <h2>กำหนดการ</h2>\n  <ul>\n    <li>08:30 น. พิธีเปิดและเดินพาเหรด</li>\n    <li>10:00 น. แข่งขันกีฬา</li>\n  </ul>\n</body>\n</html>'
      },
      checks: [
        { label: 'เปลี่ยน <title> จาก "หน้าเปล่า" แล้ว', type: 'titleNot', value: 'หน้าเปล่า', tip: 'แก้คำว่า "หน้าเปล่า" ในแท็ก <title> เป็นชื่อเช่น งานกีฬาโรงเรียน', focusFile: 'index.html', focusNeedle: '<title>' },
        { label: 'มีหัวข้อ <h1> ครบ 1 อัน', type: 'tagCount', tag: 'h1', min: 1, max: 1, tip: 'หัวข้อใหญ่สุด <h1> ควรมีแค่ 1 อันต่อ 1 หน้าเว็บนะ', focusFile: 'index.html', focusNeedle: '<h1>' },
        { label: 'มีหัวข้อรอง <h2> อย่างน้อย 1 อัน', type: 'hasTag', tag: 'h2', tip: 'ลองเติม <h2>กำหนดการ</h2> ใต้บรรทัด <h1>', focusFile: 'index.html', focusNeedle: '</body>' },
        { label: 'มีรายการ <ul> พร้อม <li> อย่างน้อย 2 ข้อ', type: 'tagCount', tag: 'li', min: 2, tip: 'ใส่ <ul> แล้วเพิ่ม <li>...</li> ข้างในอย่างน้อย 2 บรรทัด', focusFile: 'index.html', focusNeedle: '</body>' }
      ],
      quiz: {
        question: 'ถ้าอยากเปลี่ยนข้อความที่แสดงบน "แท็บเบราว์เซอร์" ต้องแก้แท็กอะไร?',
        options: ['<h1>', '<title> ใน <head>', '<p>'],
        correct: 1,
        explain: '<title> ใน <head> จะไปโชว์บนชื่อแท็บ ส่วน <h1> โชว์ในเนื้อหาหน้าเว็บ'
      },
      teTask: 'ฝึกปิดแผ่นพับ แล้วพิมพ์โครง HTML5 ขั้นต่ำจากความจำใน Notepad ให้เสร็จภายใน 3 นาที',
      weTask: 'ตั้งชื่อหน้า (Page Title) ในโปรแกรม แล้วจัดลำดับหัวข้อใหญ่ → หัวข้อรอง → รายการแบบจุด'
    },
    {
      id: 3,
      week: 1,
      title: 'รูปภาพและลิงก์ข้ามเว็บ 2 หน้า',
      subtitle: 'หยิบรูปจากซอง images/ และกดข้ามไปกลับระหว่าง 2 หน้า',
      learn: '<p>เวลาใส่รูปในเว็บ ให้คิดถึง <strong>ซองเอกสาร</strong> นะครับ 📁 ถ้าไฟล์ <code>index.html</code> อยู่นอกสุด และรูปอยู่ในโฟลเดอร์ <code>images/</code> ต้องบอกทางให้ครบ:</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 132" style="width:100%;height:auto;display:block;"><rect x="14" y="10" width="215" height="112" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/><text x="28" y="34" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">📁 my-web/ (โฟลเดอร์งาน)</text><text x="42" y="58" fill="#1e40af" font-family="sans-serif" font-size="13">📄 index.html</text><text x="42" y="79" fill="#1e40af" font-family="sans-serif" font-size="13">📄 about.html</text><text x="42" y="100" fill="#0f766e" font-family="sans-serif" font-size="13" font-weight="bold">📁 images/ → banner.svg</text><path d="M236 56 L282 56" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/><path d="M275 49 L284 56 L275 63" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="292" y="20" width="234" height="44" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/><text x="409" y="39" text-anchor="middle" fill="#065f46" font-family="sans-serif" font-size="12" font-weight="bold">ใส่รูป (เปิดซอง images/)</text><text x="409" y="56" text-anchor="middle" fill="#047857" font-family="sans-serif" font-size="12">src="images/banner.svg"</text><rect x="292" y="74" width="234" height="44" rx="10" fill="#fefce8" stroke="#fde047" stroke-width="2"/><text x="409" y="93" text-anchor="middle" fill="#854d0e" font-family="sans-serif" font-size="12" font-weight="bold">ลิงก์ข้ามหน้า (อยู่ชั้นเดียวกัน)</text><text x="409" y="110" text-anchor="middle" fill="#a16207" font-family="sans-serif" font-size="12">href="about.html"</text></svg></div><div style="background:#fef2f2;border-left:4px solid #ef4444;border-radius:8px;padding:8px 12px;font-size:0.92em;color:#991b1b;">⚠️ <strong>ห้ามใช้</strong> <code>C:\\Users\\...</code> เด็ดขาด! เพราะพอย้ายไปเปิดเครื่องกรรมการ รูปจะหายทันที</div>',
      steps: [
        'ใส่รูปภาพ <img src="images/banner.svg" alt="แบนเนอร์เว็บ"> ในหน้า index.html',
        'สร้างลิงก์ <a href="about.html">ไปหน้าเกี่ยวกับ</a> ใน index.html',
        'สลับไปแท็บ about.html แล้วสร้างลิงก์กลับหน้าแรก <a href="index.html">กลับหน้าแรก</a>'
      ],
      warmup: {
        prompt: 'เรียงโค้ดลิงก์ไปหน้า about.html ให้ถูกต้อง:',
        pieces: ['เกี่ยวกับเรา', '</a>', '<a href="about.html">'],
        answer: ['<a href="about.html">', 'เกี่ยวกับเรา', '</a>'],
        explain: 'ใช้ href="ชื่อไฟล์ปลายทาง" ตามด้วยข้อความที่กดได้ และปิดด้วย </a>'
      },
      hint: 'สังเกตแท็บไฟล์ด้านบนช่องโค้ด! มีทั้ง index.html และ about.html ให้คลิกสลับแก้ไขได้เลย',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>หน้าแรก</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>หน้าแรกโรงเรียน</h1>\n  <!-- ใส่รูป images/banner.svg และลิงก์ไป about.html ด้านล่าง -->\n  <p>ยินดีต้อนรับ</p>\n</body>\n</html>',
        'about.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>เกี่ยวกับเรา</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>เกี่ยวกับโรงเรียน</h1>\n  <p>ใส่ลิงก์กลับไป index.html ด้วยนะ</p>\n</body>\n</html>'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>หน้าแรก</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>หน้าแรกโรงเรียน</h1>\n  <img src="images/banner.svg" alt="แบนเนอร์เว็บไซต์" style="max-width:100%;border-radius:10px;">\n  <p><a href="about.html">ไปหน้าเกี่ยวกับเรา</a></p>\n</body>\n</html>',
        'about.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>เกี่ยวกับเรา</title>\n</head>\n<body style="font-family:sans-serif;padding:20px;">\n  <h1>เกี่ยวกับโรงเรียน</h1>\n  <p>นี่คือหน้าที่ 2 ของเว็บไซต์เรา</p>\n  <p><a href="index.html">← กลับหน้าแรก</a></p>\n</body>\n</html>'
      },
      checks: [
        { label: 'index.html มีรูป src="images/banner.svg"', type: 'fileIncludes', file: 'index.html', value: 'images/banner.svg', tip: 'อย่าลืมใส่คำว่า images/ นำหน้าชื่อรูป banner.svg นะ', focusFile: 'index.html', focusNeedle: '<!--' },
        { label: 'รูปมีข้อความ alt="..."', type: 'fileIncludes', file: 'index.html', value: 'alt=', tip: 'เพิ่ม alt="แบนเนอร์เว็บ" ไว้ในแท็ก <img> เพื่ออธิบายรูป', focusFile: 'index.html', focusNeedle: 'images/banner.svg' },
        { label: 'index.html มีลิงก์ไป about.html', type: 'fileIncludes', file: 'index.html', value: 'href="about.html"', tip: 'เพิ่ม <a href="about.html">เกี่ยวกับเรา</a> ในหน้า index.html', focusFile: 'index.html', focusNeedle: '</body>' },
        { label: 'about.html มีลิงก์กลับไป index.html', type: 'fileIncludes', file: 'about.html', value: 'href="index.html"', tip: 'สลับไปแท็บ about.html แล้วใส่ <a href="index.html">กลับหน้าแรก</a>', focusFile: 'about.html', focusNeedle: '</body>' }
      ],
      quiz: {
        question: 'ทำไมเราต้องเขียน src="images/banner.svg" แทนที่จะเขียน C:\\Desktop\\banner.svg?',
        options: ['เพราะพิมพ์สั้นกว่าเฉยๆ', 'เพราะพอย้ายโฟลเดอร์ไปเครื่องกรรมการ จะยังหารูปเจอเสมอ', 'เพราะ Notepad ไม่รองรับตัว C'],
        correct: 1,
        explain: 'Relative Path อย่าง images/banner.svg ทำให้ทั้งโฟลเดอร์ย้ายไปเปิดเครื่องไหนก็ได้โดยรูปไม่แตก!'
      },
      teTask: 'สร้างโฟลเดอร์จริงที่มี index.html, about.html และซอง images/ แล้วลองย้ายทั้งโฟลเดอร์ไปไว้ที่อื่นเพื่อเช็กว่ารูปยังขึ้น',
      weTask: 'ตั้งโฟลเดอร์โปรเจกต์ใหม่ สร้าง 2 หน้า นำเข้ารูปไว้ในโฟลเดอร์ images/ แล้วลองกดลิงก์ไปกลับในเบราว์เซอร์'
    },
    {
      id: 4,
      week: 2,
      title: 'ต่อสายเสื้อผ้า (แยกไฟล์ style.css)',
      subtitle: 'เปลี่ยนสีที่เดียว แล้วหน้าเว็บสวยขึ้นทันที',
      learn: '<p>แทนที่จะเขียนสีซ้ำๆ ในทุกหน้า HTML เราแยกเสื้อผ้าไปไว้ไฟล์ <strong>style.css</strong> ไฟล์เดียว แล้วต่อสายเข้ามาใช้งานครับ:</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 120" style="width:100%;height:auto;display:block;"><rect x="16" y="14" width="136" height="40" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/><text x="84" y="39" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">📄 index.html</text><rect x="16" y="66" width="136" height="40" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/><text x="84" y="91" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">📄 about.html</text><path d="M152 34 L270 60 M152 86 L270 60" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/><rect x="172" y="45" width="90" height="24" rx="12" fill="#ede9fe"/><text x="217" y="61" text-anchor="middle" fill="#5b21b6" font-family="sans-serif" font-size="11" font-weight="bold">&lt;link&gt; ต่อสาย</text><rect x="276" y="24" width="246" height="72" rx="14" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2.5"/><text x="399" y="51" text-anchor="middle" fill="#4c1d95" font-family="sans-serif" font-size="15" font-weight="bold">🎨 style.css (ไฟล์เดียว)</text><text x="399" y="75" text-anchor="middle" fill="#6d28d9" font-family="sans-serif" font-size="12">.notice { background: #fef9c3; }</text></svg></div><p>อยากแต่งเฉพาะกล่องบางอัน? ติดป้าย <code>class="notice"</code> ใน HTML แล้วเรียก <code>.notice { ... }</code> (<strong>อย่าลืมจุด!</strong>) ใน CSS</p>',
      steps: [
        'ในแท็บ index.html เพิ่ม <link rel="stylesheet" href="style.css"> ใน <head>',
        'ในแท็บ style.css แต่งสีพื้นหลังให้คลาส .notice (เช่น background: #fef9c3;)',
        'กด "ดูผลลัพธ์" แล้วดูว่ากล่องประกาศเปลี่ยนสีสวยขึ้นไหม'
      ],
      warmup: {
        prompt: 'เรียงโค้ดเรียกใช้คลาส .notice ในไฟล์ style.css:',
        pieces: ['}', 'background: #fef9c3;', '.notice {'],
        answer: ['.notice {', 'background: #fef9c3;', '}'],
        explain: 'เรียกชื่อ class ใน CSS ต้องมีจุด (.) นำหน้า แล้วใส่คำสั่งไว้ในปีกกา { ... }'
      },
      hint: 'ใน CSS ชื่อ class ต้องมีจุดนำหน้า เช่น .notice { background: #fef9c3; padding: 14px; }',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>หน้าข่าว</title>\n  <!-- ต่อสาย link ไปที่ style.css ตรงนี้ -->\n</head>\n<body>\n  <h1>บอร์ดข่าวโรงเรียน</h1>\n  <div class="notice">ประกาศ: ซ้อมทำเว็บทุกเย็น 16:00 น.</div>\n  <p>ย่อหน้าธรรมดาไม่ควรเป็นสีเหลือง</p>\n</body>\n</html>',
        'style.css': 'body {\n  font-family: sans-serif;\n  padding: 20px;\n  background: #f8fafc;\n}\n\n/* แต่ง .notice ด้านล่างนี้ */\n'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>หน้าข่าว</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>บอร์ดข่าวโรงเรียน</h1>\n  <div class="notice">ประกาศ: ซ้อมทำเว็บทุกเย็น 16:00 น.</div>\n  <p>ย่อหน้าธรรมดาไม่ควรเป็นสีเหลือง</p>\n</body>\n</html>',
        'style.css': 'body {\n  font-family: sans-serif;\n  padding: 20px;\n  background: #f8fafc;\n}\n\n.notice {\n  background: #fef9c3;\n  border-left: 6px solid #eab308;\n  padding: 14px;\n  border-radius: 8px;\n}'
      },
      checks: [
        { label: 'index.html ต่อสาย <link> ไปที่ style.css แล้ว', type: 'fileIncludes', file: 'index.html', value: 'href="style.css"', tip: 'เช็กว่าพิมพ์ <link rel="stylesheet" href="style.css"> ใน <head> หรือยัง', focusFile: 'index.html', focusNeedle: '<!--' },
        { label: 'style.css มีตัวเลือก .notice', type: 'fileIncludes', file: 'style.css', value: '.notice', tip: 'สลับไปแท็บ style.css แล้วเพิ่ม .notice { ... } มีจุดนำหน้าด้วยนะ', focusFile: 'style.css', focusNeedle: '/* แต่ง' },
        { label: 'style.css กำหนด background ในกล่อง', type: 'fileRegex', file: 'style.css', pattern: '\\.notice[\\s\\S]*background', tip: 'เติม background: #fef9c3; ไว้ในปีกกาของ .notice', focusFile: 'style.css', focusNeedle: '.notice' }
      ],
      quiz: {
        question: 'ถ้าอยากแต่งสีให้เฉพาะกล่องที่มี class="notice" ในไฟล์ CSS ต้องเขียนนำหน้าว่าอะไร?',
        options: ['#notice', '.notice (มีจุดนำหน้า)', 'notice'],
        correct: 1,
        explain: 'ใน CSS จุด (.) ใช้เรียก class ส่วนเครื่องหมาย # ใช้เรียก id'
      },
      teTask: 'สร้าง index.html กับ style.css ในโฟลเดอร์เดียวกันด้วย Notepad แล้วทดสอบเปลี่ยนสีตัวหนังสือจาก CSS',
      weTask: 'สร้างสไตล์/คลาสกลาง 1 ชุด แล้วลองใช้ซ้ำใน 2 จุดเพื่อให้เห็นว่าแก้ที่เดียวแล้วเปลี่ยนพร้อมกัน'
    },
    {
      id: 5,
      week: 2,
      title: 'กล่องพัสดุ (padding vs margin)',
      subtitle: 'จัดช่องไฟให้ข้อความไม่ติดขอบ และการ์ดไม่ชนกัน',
      learn: '<p>จำภาพ <strong>กล่องพัสดุ</strong> นี้ไว้ ไม่มีวันสลับกันแน่นอน! 📦</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 162" style="width:100%;height:auto;display:block;"><rect x="24" y="10" width="492" height="142" rx="14" fill="#ffedd5" stroke="#fb923c" stroke-width="2" stroke-dasharray="6,4"/><text x="42" y="30" fill="#9a3412" font-family="sans-serif" font-size="13" font-weight="bold">margin = ช่องว่างข้างนอก (ดันกล่องอื่นให้ห่าง)</text><rect x="66" y="42" width="408" height="96" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="4"/><text x="86" y="64" fill="#1e40af" font-family="sans-serif" font-size="13" font-weight="bold">padding = โฟมกันกระแทกข้างใน (กันข้อความติดขอบ)</text><rect x="128" y="76" width="284" height="44" rx="8" fill="#ffffff" stroke="#60a5fa" stroke-width="2"/><text x="270" y="103" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="15" font-weight="bold">เนื้อหา / ข้อความข้างใน</text></svg></div><ul style="margin:8px 0 0 18px;padding:0;"><li>ข้อความติดเส้นขอบ → เพิ่ม <strong>padding</strong></li><li>การ์ด 2 ใบวางชิดกันเกินไป → เพิ่ม <strong>margin</strong></li></ul>',
      steps: [
        'เปิดแท็บ style.css แล้วเพิ่ม padding: 16px; ให้ .card',
        'เพิ่ม margin-bottom: 16px; (หรือ margin: 12px 0;) ให้ .card เพื่อให้การ์ดทั้ง 2 ใบห่างกัน',
        'เพิ่ม border-radius: 10px; เพื่อให้มุมกล่องมนสวย'
      ],
      warmup: {
        prompt: 'ถ้าข้อความติดขอบเส้นการ์ด ต้องเติมคำสั่งไหน?',
        pieces: ['16px;', 'padding:'],
        answer: ['padding:', '16px;'],
        explain: 'ใช่เลย! padding คือโฟมกันกระแทกข้างในกล่อง ดันข้อความให้ออกห่างจากขอบ'
      },
      hint: 'ตัวอย่าง:\n.card {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 16px;\n  margin-bottom: 16px;\n  border-radius: 10px;\n}',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>การ์ดข่าว</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="card">การ์ดที่ 1: ข้อความไม่ควรเบียดติดขอบ</div>\n  <div class="card">การ์ดที่ 2: ไม่ควรวางชิดการ์ดที่ 1</div>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; background: #eff6ff; padding: 16px; }\n.card {\n  background: #ffffff;\n  border: 2px solid #93c5fd;\n  /* เพิ่ม padding, margin-bottom, border-radius ตรงนี้ */\n}'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>การ์ดข่าว</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="card">การ์ดที่ 1: ข้อความไม่ควรเบียดติดขอบ</div>\n  <div class="card">การ์ดที่ 2: ไม่ควรวางชิดการ์ดที่ 1</div>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; background: #eff6ff; padding: 16px; }\n.card {\n  background: #ffffff;\n  border: 2px solid #93c5fd;\n  padding: 16px;\n  margin-bottom: 16px;\n  border-radius: 10px;\n}'
      },
      checks: [
        { label: 'กำหนด padding ใน style.css', type: 'fileIncludes', file: 'style.css', value: 'padding:', tip: 'เติม padding: 16px; ในกล่อง .card นะ', focusFile: 'style.css', focusNeedle: '/* เพิ่ม' },
        { label: 'กำหนด margin-bottom หรือ margin ใน .card', type: 'fileRegex', file: 'style.css', pattern: '\\.card[\\s\\S]*margin', tip: 'เติม margin-bottom: 16px; ในกล่อง .card เพื่อให้การ์ดห่างกัน', focusFile: 'style.css', focusNeedle: '.card' },
        { label: 'เพิ่มมุมมน border-radius ให้การ์ด', type: 'fileIncludes', file: 'style.css', value: 'border-radius:', tip: 'เติม border-radius: 10px; ให้มุมกล่องมนสวย', focusFile: 'style.css', focusNeedle: '.card' }
      ],
      quiz: {
        question: 'ถ้าข้อความข้างในกล่องเบียดติดเส้นขอบกล่องมากเกินไป ต้องแก้ที่ค่าไหน?',
        options: ['padding (ข้างใน)', 'margin (ข้างนอก)', 'border-radius'],
        correct: 0,
        explain: 'padding คือโฟมกันกระแทกข้างในกล่อง ช่วยดันข้อความให้ห่างจากเส้นขอบ!'
      },
      teTask: 'ทำหน้าการ์ด 3 ใบใน Notepad และลองปรับค่า padding กับ margin ให้ต่างกันเพื่อเห็นผลด้วยตาตัวเอง',
      weTask: 'จัดกล่องเนื้อหา 3 ใบในโปรแกรม โดยตั้งระยะห่างข้างในและข้างนอกให้เท่ากันทุกใบ'
    },
    {
      id: 6,
      week: 2,
      title: 'ถาดวางแก้ว (Flexbox เรียงเป็นแถว)',
      subtitle: 'วางการ์ด 3 ใบเรียงแถวสวยๆ และยอมตกบรรทัดเมื่อจอแคบ',
      learn: '<p>อยากให้การ์ด 3 ใบเรียงเป็นแถวแนวนอน อย่าไปสั่งที่การ์ดทีละใบครับ ให้สั่งที่ <strong>กล่องแม่ (ถาด)</strong> ชื่อ <code>.cards</code> 🍱</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 128" style="width:100%;height:auto;display:block;"><text x="88" y="20" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="12" font-weight="bold">ก่อนใส่ flex (กองซ้อนแนวตั้ง)</text><rect x="28" y="28" width="120" height="24" rx="6" fill="#e2e8f0" stroke="#94a3b8"/><rect x="28" y="58" width="120" height="24" rx="6" fill="#e2e8f0" stroke="#94a3b8"/><rect x="28" y="88" width="120" height="24" rx="6" fill="#e2e8f0" stroke="#94a3b8"/><path d="M162 68 L194 68" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><path d="M187 61 L196 68 L187 75" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="364" y="20" text-anchor="middle" fill="#1d4ed8" font-family="sans-serif" font-size="12" font-weight="bold">ใส่ display: flex; flex-wrap: wrap; gap: 12px;</text><rect x="210" y="28" width="314" height="84" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,3"/><rect x="224" y="42" width="88" height="56" rx="8" fill="#3b82f6"/><text x="268" y="75" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">การ์ด 1</text><rect x="323" y="42" width="88" height="56" rx="8" fill="#2563eb"/><text x="367" y="75" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">การ์ด 2</text><rect x="422" y="42" width="88" height="56" rx="8" fill="#1d4ed8"/><text x="466" y="75" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">การ์ด 3</text></svg></div><p>เติม <code>flex-wrap: wrap;</code> กับ <code>gap: 12px;</code> เพื่อเวลาเปิดบนมือถือแคบๆ การ์ดจะได้ตกบรรทัดสวยๆ ไม่ล้นจอครับ</p>',
      steps: [
        'ในแท็บ style.css เพิ่ม display: flex; ใน .cards',
        'เพิ่ม flex-wrap: wrap; และ gap: 12px; ใน .cards',
        'ลองเปลี่ยนขนาดหน้าจอตัวอย่างด้านล่างเป็น "มือถือ 360px" กับ "คอม 1280px" ดูผล!'
      ],
      warmup: {
        prompt: 'เรียง 2 คำสั่งที่ต้องใส่ในกล่องแม่ .cards เพื่อให้เรียงแถวและตกบรรทัดได้:',
        pieces: ['flex-wrap: wrap;', 'display: flex;'],
        answer: ['display: flex;', 'flex-wrap: wrap;'],
        explain: 'เปิด display: flex; เพื่อวางเป็นแถว แล้วตามด้วย flex-wrap: wrap; กันจอแคบล้น'
      },
      hint: '.cards { display: flex; flex-wrap: wrap; gap: 12px; }',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>การ์ด 3 ใบ</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="cards">\n    <div class="card">ฐาน 1: วิทย์</div>\n    <div class="card">ฐาน 2: โค้ดดิ้ง</div>\n    <div class="card">ฐาน 3: ศิลปะ</div>\n  </div>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; padding: 14px; background: #f8fafc; }\n.cards {\n  /* ใส่ display: flex; flex-wrap: wrap; gap: 12px; */\n}\n.card {\n  flex: 1 1 150px;\n  background: #dbeafe;\n  padding: 18px;\n  border-radius: 10px;\n  text-align: center;\n  font-weight: bold;\n}'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>การ์ด 3 ใบ</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="cards">\n    <div class="card">ฐาน 1: วิทย์</div>\n    <div class="card">ฐาน 2: โค้ดดิ้ง</div>\n    <div class="card">ฐาน 3: ศิลปะ</div>\n  </div>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; padding: 14px; background: #f8fafc; }\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.card {\n  flex: 1 1 150px;\n  background: #dbeafe;\n  padding: 18px;\n  border-radius: 10px;\n  text-align: center;\n  font-weight: bold;\n}'
      },
      checks: [
        { label: 'ใส่ display: flex ใน .cards', type: 'fileRegex', file: 'style.css', pattern: 'display\\s*:\\s*flex', tip: 'เติม display: flex; ที่กล่องแม่ .cards (อย่าใส่ที่ .card นะ)', focusFile: 'style.css', focusNeedle: '/* ใส่' },
        { label: 'ใส่ flex-wrap: wrap เพื่อไม่ให้ล้นจอ', type: 'fileRegex', file: 'style.css', pattern: 'flex-wrap\\s*:\\s*wrap', tip: 'เติม flex-wrap: wrap; ใน .cards เพื่อให้การ์ดตกบรรทัดเมื่อจอแคบ', focusFile: 'style.css', focusNeedle: '.cards' },
        { label: 'ใส่ gap เพิ่มช่องว่างระหว่างการ์ด', type: 'fileRegex', file: 'style.css', pattern: 'gap\\s*:', tip: 'เติม gap: 12px; ใน .cards เพื่อเว้นระยะระหว่างการ์ด', focusFile: 'style.css', focusNeedle: '.cards' }
      ],
      quiz: {
        question: 'ถ้าอยากให้การ์ด 3 ใบเรียงเป็นแถวแนวนอนด้วย Flexbox ต้องใส่ display: flex ที่ไหน?',
        options: ['ใส่ที่กล่องแม่ (ถาด) ที่ครอบการ์ดไว้', 'ใส่ที่ <body> เสมอ', 'ใส่ที่รูปภาพอย่างเดียว'],
        correct: 0,
        explain: 'ถูกต้อง! เหมือนถาดวางแก้ว เราต้องวางถาด (กล่องแม่) เป็น flex แล้วของข้างในจะเรียงเอง'
      },
      teTask: 'ทำเมนู 4 ตัวและแถวการ์ด 3 ใบด้วย Flexbox ใน Notepad แล้วย่อขยายหน้าต่างเบราว์เซอร์ดูผล',
      weTask: 'จัดแถวการ์ด 3 ใบในโปรแกรมให้เรียงแนวนอนบนจอคอม และเรียงซ้อนกันสวยๆ บนจอมือถือ'
    },
    {
      id: 7,
      week: 2,
      title: 'น้ำในแก้ว (Responsive) + ฟอร์มติดต่อ',
      subtitle: 'รูปไม่ล้นมือถือ และสร้างช่องกรอกข้อมูลครบชุด',
      learn: '<p>เว็บที่ดีต้องปรับตัวเหมือน <strong>น้ำในแก้ว</strong> ครับ 💧 เทใส่จอคอมกว้างหรือมือถือแคบ ก็พอดีกรอบเสมอ:</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 130" style="width:100%;height:auto;display:block;"><rect x="20" y="14" width="230" height="98" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2.5"/><rect x="34" y="28" width="202" height="50" rx="6" fill="#14b8a6"/><text x="135" y="58" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">รูป 100% บนคอม 1280px</text><text x="135" y="100" text-anchor="middle" fill="#0f766e" font-family="sans-serif" font-size="12" font-weight="bold">จอกว้าง: ภาพขยายสวย</text><path d="M270 62 L308 62" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/><path d="M300 55 L310 62 L300 69" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="330" y="10" width="90" height="110" rx="14" fill="#ffffff" stroke="#0f766e" stroke-width="2.5"/><rect x="340" y="26" width="70" height="30" rx="5" fill="#14b8a6"/><rect x="340" y="64" width="70" height="10" rx="4" fill="#ccfbf1"/><rect x="340" y="80" width="70" height="10" rx="4" fill="#ccfbf1"/><rect x="340" y="96" width="70" height="14" rx="5" fill="#1d4ed8"/><text x="478" y="52" text-anchor="middle" fill="#0f766e" font-family="sans-serif" font-size="12" font-weight="bold">มือถือ 360px</text><text x="478" y="72" text-anchor="middle" fill="#047857" font-family="sans-serif" font-size="11">ไม่ล้นซ้าย-ขวา!</text></svg></div><ol style="margin:6px 0 6px 18px;padding:0;"><li>มี <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> ใน <code>&lt;head&gt;</code></li><li>รูปภาพใส่ <code>max-width: 100%; height: auto;</code></li></ol><p style="margin-bottom:0;">ส่วนฟอร์มติดต่อใช้ <code>&lt;form&gt;</code> + <code>&lt;label&gt;</code> + <code>&lt;input&gt;</code> + <code>&lt;button&gt;</code></p>',
      steps: [
        'ใน index.html เพิ่มแท็ก <form> ที่มี <label>, <input type="text"> และ <button type="submit">ส่งข้อมูล</button>',
        'ใน style.css เพิ่ม max-width: 100%; height: auto; ให้ img เพื่อกันรูปล้นมือถือ',
        'สลับขนาดพรีวิวเป็น "มือถือ 360px" เพื่อตรวจว่าไม่ล้นจอ'
      ],
      warmup: {
        prompt: 'เรียงคำสั่ง CSS ที่กันรูปภาพทะลุขอบจอมือถือ:',
        pieces: ['height: auto;', 'max-width: 100%;'],
        answer: ['max-width: 100%;', 'height: auto;'],
        explain: 'max-width: 100% จำกัดความกว้าง และ height: auto รักษาสัดส่วนภาพไม่ให้เบี้ยว'
      },
      hint: 'ตัวอย่างฟอร์ม:\n<form>\n  <label>ชื่อของคุณ <input type="text" required></label>\n  <button type="submit">ส่งข้อมูล</button>\n</form>',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>ลงทะเบียน</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>ลงทะเบียนเข้าชมงาน</h1>\n  <img src="images/banner.svg" alt="แบนเนอร์">\n  <!-- สร้างฟอร์ม <form> ด้านล่าง -->\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; padding: 16px; }\nimg {\n  /* กันรูปล้นจอมือถือ */\n}\nform { display: flex; flex-direction: column; gap: 10px; max-width: 400px; margin-top: 12px; }\ninput, button { padding: 10px; font-size: 15px; }\nbutton { background: #1d4ed8; color: #fff; border: 0; border-radius: 8px; }'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>ลงทะเบียน</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>ลงทะเบียนเข้าชมงาน</h1>\n  <img src="images/banner.svg" alt="แบนเนอร์">\n  <form>\n    <label>ชื่อ-นามสกุล: <input type="text" placeholder="กรอกชื่อ"></label>\n    <button type="submit">ส่งข้อมูล</button>\n  </form>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; padding: 16px; }\nimg {\n  max-width: 100%;\n  height: auto;\n  border-radius: 10px;\n}\nform { display: flex; flex-direction: column; gap: 10px; max-width: 400px; margin-top: 12px; }\ninput, button { padding: 10px; font-size: 15px; }\nbutton { background: #1d4ed8; color: #fff; border: 0; border-radius: 8px; }'
      },
      checks: [
        { label: 'กำหนด max-width: 100% ให้รูปภาพใน CSS', type: 'fileRegex', file: 'style.css', pattern: 'max-width\\s*:\\s*100%', tip: 'เติม max-width: 100%; height: auto; ในปีกกา img { ... }', focusFile: 'style.css', focusNeedle: '/* กันรูปล้น' },
        { label: 'มีแท็ก <form>', type: 'hasTag', tag: 'form', tip: 'เพิ่มแท็ก <form>...</form> เพื่อห่อช่องกรอกข้อมูลไว้', focusFile: 'index.html', focusNeedle: '<!-- สร้างฟอร์ม' },
        { label: 'มีช่องกรอก <input>', type: 'hasTag', tag: 'input', tip: 'เพิ่ม <input type="text"> ข้างในแท็ก <form>', focusFile: 'index.html', focusNeedle: '<form' },
        { label: 'มีปุ่ม <button>', type: 'hasTag', tag: 'button', tip: 'เพิ่ม <button type="submit">ส่งข้อมูล</button> ข้างใน <form>', focusFile: 'index.html', focusNeedle: '<form' }
      ],
      quiz: {
        question: 'คำสั่ง CSS ไหนช่วยป้องกันไม่ให้รูปภาพใหญ่ทะลุขอบจอมือถือ 360px?',
        options: ['max-width: 100%;', 'font-size: 30px;', 'margin: 0;'],
        correct: 0,
        explain: 'max-width: 100%; บังคับให้รูปไม่กว้างเกินกรอบที่ใส่อยู่!'
      },
      teTask: 'สร้างหน้า contact.html ที่มีฟอร์มลงทะเบียน และลองเปิด F12 โหมดมือถือ 360px ตรวจดูว่าไม่มีแถบเลื่อนแนวนอน',
      weTask: 'สร้างฟอร์มติดต่อในโปรแกรมและตรวจหน้าจอมือถือ 360px, แท็บเล็ต 768px และคอม 1280px'
    },
    {
      id: 8,
      week: 3,
      title: 'เว็บ 3 หน้า เมนูเดียวกัน ใช้ CSS ร่วมกัน',
      subtitle: 'โครงมาตรฐานที่กรรมการชอบมากที่สุด',
      learn: '<p>เว็บที่ดีควรมีเมนู <code>&lt;nav&gt;</code> เหมือนกันเป๊ะทุกหน้า และต่อสายไปหาไฟล์ <code>style.css</code> ตัวเดียวกัน เวลาเปลี่ยนสีจะได้แก้แค่ครั้งเดียวครับ!</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 116" style="width:100%;height:auto;display:block;"><rect x="18" y="14" width="144" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="90" y="41" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">index.html</text><rect x="198" y="14" width="144" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="270" y="41" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">activities.html</text><rect x="378" y="14" width="144" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="450" y="41" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">contact.html</text><path d="M164 36 L196 36 M344 36 L376 36" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><path d="M90 58 L270 84 M270 58 L270 84 M450 58 L270 84" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4,3"/><rect x="176" y="76" width="188" height="30" rx="15" fill="#7c3aed"/><text x="270" y="96" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold">🎨 style.css ไฟล์เดียวกัน</text></svg></div>',
      steps: [
        'ตรวจให้ครบทั้ง 3 ไฟล์ (index.html, activities.html, contact.html) ว่ามีลิงก์ไปกลับครบทั้ง 3 หน้า',
        'ตรวจสอบว่าทุกหน้าต่อสายไปที่ style.css',
        'ลองคลิกลิงก์ในหน้าเว็บตัวอย่างข้ามไปมาครบทั้ง 3 หน้า'
      ],
      warmup: {
        prompt: 'เรียงโค้ดต่อสาย CSS ที่ต้องใส่ให้ครบทั้ง 3 หน้าเว็บ:',
        pieces: ['href="style.css">', '<link', 'rel="stylesheet"'],
        answer: ['<link', 'rel="stylesheet"', 'href="style.css">'],
        explain: 'ใช้ <link rel="stylesheet" href="style.css"> ใน <head> ของทุกหน้า!'
      },
      hint: 'คัดลอก <nav>...</nav> ชุดเดียวกันไปวางให้ครบทั้ง 3 หน้า!',
      starter: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>หน้าแรก</title><link rel="stylesheet" href="style.css"></head><body><nav><a href="index.html">หน้าแรก</a> <a href="activities.html">กิจกรรม</a> <a href="contact.html">ติดต่อ</a></nav><h1>หน้าแรก</h1></body></html>',
        'activities.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>กิจกรรม</title><link rel="stylesheet" href="style.css"></head><body><nav><a href="index.html">หน้าแรก</a></nav><h1>กิจกรรม</h1></body></html>',
        'contact.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ติดต่อ</title></head><body><h1>ติดต่อเรา</h1></body></html>',
        'style.css': 'body{font-family:sans-serif;margin:0;padding:16px;} nav{display:flex;gap:10px;background:#1e3a8a;padding:12px;border-radius:8px;} nav a{color:#fff;text-decoration:none;}'
      },
      solution: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>หน้าแรก</title><link rel="stylesheet" href="style.css"></head><body><nav><a href="index.html">หน้าแรก</a> <a href="activities.html">กิจกรรม</a> <a href="contact.html">ติดต่อ</a></nav><h1>หน้าแรก</h1></body></html>',
        'activities.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>กิจกรรม</title><link rel="stylesheet" href="style.css"></head><body><nav><a href="index.html">หน้าแรก</a> <a href="activities.html">กิจกรรม</a> <a href="contact.html">ติดต่อ</a></nav><h1>กิจกรรม</h1></body></html>',
        'contact.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ติดต่อ</title><link rel="stylesheet" href="style.css"></head><body><nav><a href="index.html">หน้าแรก</a> <a href="activities.html">กิจกรรม</a> <a href="contact.html">ติดต่อ</a></nav><h1>ติดต่อเรา</h1></body></html>',
        'style.css': 'body{font-family:sans-serif;margin:0;padding:16px;} nav{display:flex;gap:10px;background:#1e3a8a;padding:12px;border-radius:8px;} nav a{color:#fff;text-decoration:none;}'
      },
      checks: [
        { label: 'activities.html มีลิงก์ไป contact.html', type: 'fileIncludes', file: 'activities.html', value: 'contact.html', tip: 'สลับไปแท็บ activities.html แล้วเพิ่ม <a href="contact.html">ติดต่อ</a> ในเมนู', focusFile: 'activities.html', focusNeedle: '</nav>' },
        { label: 'contact.html ต่อสาย style.css แล้ว', type: 'fileIncludes', file: 'contact.html', value: 'style.css', tip: 'สลับไปแท็บ contact.html แล้วเติม <link rel="stylesheet" href="style.css"> ใน <head>', focusFile: 'contact.html', focusNeedle: '</head>' },
        { label: 'contact.html มีลิงก์กลับ index.html', type: 'fileIncludes', file: 'contact.html', value: 'index.html', tip: 'เพิ่ม <nav> ที่มีลิงก์กลับ <a href="index.html">หน้าแรก</a> ใน contact.html', focusFile: 'contact.html', focusNeedle: '<body>' }
      ],
      quiz: {
        question: 'ถ้าอยากเปลี่ยนสีแถบเมนูทั้ง 3 หน้าพร้อมกัน ควรทำยังไงให้เร็วที่สุด?',
        options: ['แก้ทีละหน้าทั้ง 3 ไฟล์', 'แก้สี nav ใน style.css ไฟล์เดียวที่ทุกหน้าต่อสายไว้', 'ลบทิ้งแล้วทำใหม่'],
        correct: 1,
        explain: 'ใช้ CSS ไฟล์เดียวร่วมกัน แก้ทีเดียวเปลี่ยนครบทุกหน้า ไม่พลาดแน่นอน!'
      },
      teTask: 'สร้างเว็บ 3 หน้าใน Notepad แล้วลองเปลี่ยนสีเมนูใน style.css ครั้งเดียวให้เปลี่ยนทั้ง 3 หน้า',
      weTask: 'ทำหน้าแรกให้เสร็จก่อนแล้ว Duplicate/Save As เป็นหน้า 2 และหน้า 3 เพื่อให้เมนูเหมือนกันเป๊ะ'
    },
    {
      id: 9,
      week: 3,
      title: 'สีอ่านง่าย และข้อความลิงก์ชัดเจน',
      subtitle: 'กรรมการต้องหาปุ่มสำคัญและข้อมูลหลักเจอใน 10 วินาที',
      learn: '<p>2 จุดเล็กๆ ที่ทำให้เว็บดูเป็นมืออาชีพขึ้นทันทีและกรรมการไม่หักคะแนน:</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;"><div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:10px 12px;"><div style="font-size:12px;font-weight:bold;color:#b91c1c;margin-bottom:4px;">❌ อย่าทำแบบนี้</div><div style="background:#fff;border-radius:8px;padding:8px;color:#e2e8f0;font-size:13px;">ตัวสีอ่อนจางมาก</div><div style="margin-top:6px;font-size:12px;color:#991b1b;">ลิงก์: <u>คลิกที่นี่</u></div></div><div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:10px 12px;"><div style="font-size:12px;font-weight:bold;color:#047857;margin-bottom:4px;">✅ ทำแบบนี้ดีมาก!</div><div style="background:#fff;border-radius:8px;padding:8px;color:#1f2937;font-size:13px;font-weight:bold;">ตัวเข้มอ่านชัด</div><div style="margin-top:6px;font-size:12px;color:#065f46;">ลิงก์: <u>ดูตารางกิจกรรม</u></div></div></div>',
      steps: [
        'ใน style.css เปลี่ยนสีตัวอักษรใน body ให้เข้มขึ้น (เช่น #1f2937)',
        'ใน index.html เปลี่ยนข้อความลิงก์ "คลิกที่นี่" เป็นข้อความที่สื่อความหมาย เช่น "ดูตารางกิจกรรม"'
      ],
      warmup: {
        prompt: 'เลือกชิ้นส่วนคู่สีที่ "อ่านง่ายที่สุด" สำหรับพื้นสีขาว:',
        pieces: ['ตัวหนังสือเข้ม #1f2937', 'บนพื้นขาว #ffffff'],
        answer: ['ตัวหนังสือเข้ม #1f2937', 'บนพื้นขาว #ffffff'],
        explain: 'สีเข้มตัดกับพื้นสว่าง ช่วยให้อ่านง่ายแม้เปิดบนจอโปรเจกเตอร์!'
      },
      hint: 'ใช้สีเข้มเช่น #1f2937 บนพื้นสีขาว #ffffff เพื่อให้อ่านชัดสุดๆ',
      starter: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>อ่านง่าย</title><link rel="stylesheet" href="style.css"></head><body><h1>งานวันเปิดบ้าน</h1><p>พบกับกิจกรรมสนุกๆ ตลอดทั้งวัน</p><a href="#info">คลิกที่นี่</a></body></html>',
        'style.css': 'body { font-family: sans-serif; padding: 20px; background: #ffffff; color: #e2e8f0; }'
      },
      solution: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>อ่านง่าย</title><link rel="stylesheet" href="style.css"></head><body><h1>งานวันเปิดบ้าน</h1><p>พบกับกิจกรรมสนุกๆ ตลอดทั้งวัน</p><a href="#info">ดูตารางกิจกรรม</a></body></html>',
        'style.css': 'body { font-family: sans-serif; padding: 20px; background: #ffffff; color: #1f2937; }'
      },
      checks: [
        { label: 'เปลี่ยนสีตัวหนังสือไม่ให้เป็นสีอ่อน #e2e8f0', type: 'fileNotIncludes', file: 'style.css', value: '#e2e8f0', tip: 'สลับไปแท็บ style.css แล้วแก้ color: #e2e8f0 เป็น #1f2937', focusFile: 'style.css', focusNeedle: '#e2e8f0' },
        { label: 'เปลี่ยนคำว่า "คลิกที่นี่" เป็นชื่อลิงก์ที่ชัดเจน', type: 'fileNotIncludes', file: 'index.html', value: 'คลิกที่นี่', tip: 'เปลี่ยนข้อความลิงก์ "คลิกที่นี่" เป็นคำที่บอกว่ากดแล้วไปไหน เช่น ดูตารางกิจกรรม', focusFile: 'index.html', focusNeedle: 'คลิกที่นี่' }
      ],
      quiz: {
        question: 'ป้ายชื่อปุ่ม/ลิงก์แบบไหนดีกว่ากัน?',
        options: ['"คลิกที่นี่"', '"กดตรงนี้"', '"ดูตารางกิจกรรมและเวลา"'],
        correct: 2,
        explain: 'ชื่อลิงก์ที่บอกชัดว่ากดแล้วไปหน้าไหน ช่วยให้อ่านง่ายและเป็นมืออาชีพกว่า!'
      },
      teTask: 'ตรวจสีตัวหนังสือบนพื้นหลังของเว็บตัวเองในระยะยืนห่างจากจอคอม 1 เมตร ต้องอ่านชัด',
      weTask: 'เลือกคู่สีหลักเพียง 1 สี + สีเน้น 1 สี คุมโทนทั้งเว็บไซต์ให้สบายตา'
    },
    {
      id: 10,
      week: 3,
      title: 'ซ้อมเตรียมไฟล์ก่อนส่ง FTP',
      subtitle: 'ตรวจลิงก์ รูป และชื่อไฟล์ให้สะอาดก่อนเอาไปแปะบอร์ด Server',
      learn: '<p>ขั้นตอนส่งงานขึ้นบอร์ดกรรมการผ่าน <strong>FTP</strong> มีแค่ 3 ก้าวครับ:</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 100" style="width:100%;height:auto;display:block;"><rect x="14" y="16" width="142" height="68" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/><text x="85" y="45" text-anchor="middle" fill="#1e3a8a" font-family="sans-serif" font-size="13" font-weight="bold">1. เครื่องเรา</text><text x="85" y="65" text-anchor="middle" fill="#3b82f6" font-family="sans-serif" font-size="11">เซฟสะอาด ไม่มี C:\\</text><path d="M162 50 L194 50" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><path d="M187 43 L196 50 L187 57" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="200" y="16" width="142" height="68" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/><text x="271" y="45" text-anchor="middle" fill="#854d0e" font-family="sans-serif" font-size="13" font-weight="bold">2. ส่ง FTP</text><text x="271" y="65" text-anchor="middle" fill="#a16207" font-family="sans-serif" font-size="11">อัปโหลดทั้งโฟลเดอร์</text><path d="M348 50 L380 50" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><path d="M373 43 L382 50 L373 57" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="386" y="16" width="140" height="68" rx="12" fill="#ecfdf5" stroke="#22c55e" stroke-width="2"/><text x="456" y="45" text-anchor="middle" fill="#065f46" font-family="sans-serif" font-size="13" font-weight="bold">3. Server จริง</text><text x="456" y="65" text-anchor="middle" fill="#15803d" font-family="sans-serif" font-size="11">กด Ctrl+F5 ตรวจ!</text></svg></div><ul style="margin:6px 0 0 18px;padding:0;"><li>ห้ามมีลิงก์รูป/เว็บจากอินเทอร์เน็ตภายนอก</li><li>ห้ามมีที่อยู่ไฟล์ผูกกับเครื่อง (<code>C:\\...</code>)</li><li>ห้ามมีเว้นวรรคในชื่อไฟล์ หรือนามสกุลซ้อน <code>.html.txt</code></li></ul>',
      steps: [
        'ลบ path แบบ C:\\Users\\... ออก แล้วเปลี่ยนเป็น images/banner.svg',
        'แก้ลิงก์หน้า 2 ให้ชื่อไฟล์ถูกต้อง (ใช้ตัวพิมพ์เล็กทั้งหมดและไม่มีเว้นวรรค)'
      ],
      warmup: {
        prompt: 'เรียงลำดับขั้นตอนส่งงานขึ้น Server:',
        pieces: ['3) กด Ctrl+F5 ดู URL จริง', '1) เซฟไฟล์ให้ครบ', '2) อัปโหลดผ่าน FTP'],
        answer: ['1) เซฟไฟล์ให้ครบ', '2) อัปโหลดผ่าน FTP', '3) กด Ctrl+F5 ดู URL จริง'],
        explain: 'เซฟก่อน → อัปโหลดทับขึ้นบอร์ด Server → รีเฟรชตรวจจาก URL จริง!'
      },
      hint: 'แก้ src="C:\\Users\\Student\\banner.svg" ให้เหลือแค่ src="images/banner.svg"',
      starter: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ตรวจก่อนส่ง</title></head><body style="font-family:sans-serif;padding:20px;"><h1>พร้อมส่ง FTP หรือยัง?</h1><img src="C:\\Users\\Student\\banner.svg" alt="แบนเนอร์" style="max-width:100%;"><p><a href="page two.html">ไปหน้าสอง</a></p></body></html>'
      },
      solution: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ตรวจก่อนส่ง</title></head><body style="font-family:sans-serif;padding:20px;"><h1>พร้อมส่ง FTP หรือยัง?</h1><img src="images/banner.svg" alt="แบนเนอร์" style="max-width:100%;"><p><a href="page-two.html">ไปหน้าสอง</a></p></body></html>'
      },
      checks: [
        { label: 'ไม่มี path แบบ C:\\ หลงเหลือ', type: 'fileNotIncludes', file: 'index.html', value: 'C:\\', tip: 'ลบ C:\\Users\\Student\\ ทิ้ง เหลือแค่ images/banner.svg', focusFile: 'index.html', focusNeedle: 'C:\\' },
        { label: 'ใช้รูป images/banner.svg แล้ว', type: 'fileIncludes', file: 'index.html', value: 'images/banner.svg', tip: 'ใส่ src="images/banner.svg" ในแท็ก <img>', focusFile: 'index.html', focusNeedle: '<img' },
        { label: 'ไม่มีเว้นวรรคในชื่อลิงก์ page two.html', type: 'fileNotIncludes', file: 'index.html', value: 'page two.html', tip: 'เปลี่ยนเว้นวรรคเป็นขีด (-) เช่น page-two.html', focusFile: 'index.html', focusNeedle: 'page two.html' }
      ],
      quiz: {
        question: 'ถ้าแก้ไฟล์ในเครื่องเสร็จแล้ว แต่เปิด URL บน Server หน้าเว็บยังเหมือนเดิม ต้องทำอะไร?',
        options: ['รอ 10 นาทีเดี๋ยวเปลี่ยนเอง', 'อัปโหลดไฟล์ที่แก้ขึ้นไปทับผ่าน FTP แล้วกด Ctrl+F5', 'เปลี่ยนวอลเปเปอร์เครื่อง'],
        correct: 1,
        explain: 'เหมือนแก้ใบงานในสมุดตัวเอง ถ้ายังไม่เดินไปแปะทับบนบอร์ดหน้าห้อง คนดูก็จะเห็นของเก่า!'
      },
      teTask: 'รัน npm run ftp:lab จากโฟลเดอร์ nanang-web-studio แล้วซ้อมอัปโหลดเว็บจริงด้วย FileZilla',
      weTask: 'Export เว็บลงโฟลเดอร์สะอาด → อัปโหลดขึ้น FTP Lab → เปิดเช็ก URL จากมือถือหรืออีกเครื่อง'
    },
    {
      id: 11,
      week: 4,
      title: 'ซ้อมความเร็ว: ขึ้นโครงหน้าแรกให้ไว',
      subtitle: 'ฝึกวาง header + nav + main + footer ครบจบใน 10 นาที',
      learn: '<p>ในสนามแข่งจริง 180 นาที ทีมที่วางโครง <strong>หัว → กลาง → ท้าย</strong> ครบไวตั้งแต่ต้น จะมีเวลาเหลือเก็บความสวยงามและตรวจ FTP แบบไม่ลนครับ!</p><div style="margin:12px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:12px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 138" style="width:100%;height:auto;display:block;"><rect x="60" y="8" width="420" height="36" rx="8" fill="#1e3a8a"/><text x="140" y="31" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">&lt;header&gt; ชื่อเว็บ</text><rect x="290" y="15" width="174" height="22" rx="6" fill="#3b82f6"/><text x="377" y="30" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold">&lt;nav&gt; แถบเมนู</text><rect x="60" y="52" width="420" height="44" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/><text x="270" y="79" text-anchor="middle" fill="#1e40af" font-family="sans-serif" font-size="14" font-weight="bold">&lt;main&gt; เนื้อหาหลักของหน้า</text><rect x="60" y="104" width="420" height="26" rx="8" fill="#334155"/><text x="270" y="121" text-anchor="middle" fill="#f1f5f9" font-family="sans-serif" font-size="12" font-weight="bold">&lt;footer&gt; © ชื่อโรงเรียน / ติดต่อ</text></svg></div>',
      steps: [
        'เติมส่วน <header> ที่มี <h1> และ <nav> ด้านใน',
        'เติมส่วน <main> ที่มีเนื้อหาอย่างน้อย 1 ย่อหน้า <p>',
        'เติมส่วน <footer> ปิดท้ายหน้าเว็บ'
      ],
      warmup: {
        prompt: 'เรียงโครงหน้าเว็บหลักจากบนลงล่าง:',
        pieces: ['<footer> ส่วนท้าย', '<main> เนื้อหาหลัก', '<header> ส่วนหัว'],
        answer: ['<header> ส่วนหัว', '<main> เนื้อหาหลัก', '<footer> ส่วนท้าย'],
        explain: 'หัว (header) → กลาง (main) → ท้าย (footer) โครงมาตรฐานที่อ่านง่ายและเป็นระเบียบ!'
      },
      hint: 'โครงมาตรฐาน:\n<header><h1>ชื่อเว็บ</h1><nav><a href="#">หน้าแรก</a></nav></header>\n<main><p>เนื้อหา</p></main>\n<footer><p>© 2570</p></footer>',
      starter: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ซ้อมความเร็ว</title></head><body style="font-family:sans-serif;padding:16px;">\n<!-- วาง header, nav, main, footer ตรงนี้ -->\n</body></html>'
      },
      solution: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ซ้อมความเร็ว</title></head><body style="font-family:sans-serif;padding:16px;"><header><h1>เว็บแข่งขัน</h1><nav><a href="index.html">หน้าแรก</a></nav></header><main><p>เนื้อหาหลักของหน้า</p></main><footer><p>© 2570 ทีมโรงเรียน</p></footer></body></html>'
      },
      checks: [
        { label: 'มีแท็ก <header>', type: 'hasTag', tag: 'header', tip: 'เพิ่ม <header>...</header> ด้านบนสุดของ <body>', focusFile: 'index.html', focusNeedle: '<!-- วาง' },
        { label: 'มีแท็ก <nav>', type: 'hasTag', tag: 'nav', tip: 'เพิ่ม <nav><a href="index.html">หน้าแรก</a></nav> ใน <header>', focusFile: 'index.html', focusNeedle: '<header' },
        { label: 'มีแท็ก <main>', type: 'hasTag', tag: 'main', tip: 'เพิ่ม <main><p>เนื้อหา</p></main> สำหรับเนื้อหาหลัก', focusFile: 'index.html', focusNeedle: '</body>' },
        { label: 'มีแท็ก <footer>', type: 'hasTag', tag: 'footer', tip: 'เพิ่ม <footer><p>© 2570</p></footer> ท้ายสุดก่อน </body>', focusFile: 'index.html', focusNeedle: '</body>' }
      ],
      quiz: {
        question: 'ใน 20 นาทีแรกของเวลาแข่งขัน 180 นาที ควรทำอะไรเป็นอย่างแรก?',
        options: ['รีบเลือกสีปุ่มสวยๆ', 'อ่านโจทย์ คัดรูป และวาดผังเว็บ+เมนูบนกระดาษ', 'นั่งดูเฉยๆ'],
        correct: 1,
        explain: 'วางแผน 20 นาทีแรกก่อนช่วยลดการหลงทางและไม่ต้องรื้อทำใหม่กลางคัน!'
      },
      teTask: 'จับเวลา 25 นาที: เริ่มจากไฟล์ว่างใน Notepad สร้างเว็บ 2 หน้า + CSS + รูป 1 รูป + มือถือไม่ล้น',
      weTask: 'จับเวลา 25 นาที: เริ่มโปรเจกต์ใหม่ สร้างเว็บ 2 หน้า + เมนูร่วม + รูป 1 รูป + ตรวจ 3 ขนาดจอ'
    },
    {
      id: 12,
      week: 4,
      title: 'พร้อมลงสนาม! (ทบทวนด่านสุดท้าย)',
      subtitle: 'ยืนยันความพร้อมครบทุกจุดก่อนไปลุยสนามม็อก 180 นาที',
      learn: '<p>🎉 <strong>ยินดีด้วยที่มาถึงด่านที่ 12!</strong> คุณผ่านพื้นฐานครบแล้วจริงๆ</p><div style="background:linear-gradient(135deg,#eff6ff,#ecfdf5);border:1px solid #86efac;border-radius:14px;padding:12px 14px;margin:10px 0;"><div style="font-weight:bold;color:#065f46;margin-bottom:6px;">🏆 เช็กลิสต์ 4 ข้อทองคำก่อนลงสนามจริง:</div><div style="font-size:0.93em;color:#1e293b;line-height:1.6;">1. มี <code>meta viewport</code> + รูป <code>max-width: 100%</code> ไม่ล้นมือถือ<br>2. ใช้ Relative Path (<code>images/...</code>) ล้วน ไม่มี <code>C:\\</code><br>3. โครงครบ <code>header</code> / <code>nav</code> / <code>main</code> / <code>footer</code><br>4. เหลือ 15 นาทีสุดท้าย → หยุดแต่ง ส่ง FTP แล้วตรวจ URL จริง!</div></div><p>กดตรวจโค้ดด่านนี้ให้ผ่านครบ แล้วไปลุยต่อที่แท็บ <strong>4. สนามม็อก 180 นาที</strong> ได้เลยครับ!</p>',
      steps: [
        'ตรวจว่ามี <meta name="viewport"> ใน <head>',
        'ตรวจว่ามี <header>, <nav>, <main>, <footer>',
        'ตรวจว่ามีรูป <img src="images/banner.svg" alt="..."> พร้อม max-width: 100%',
        'กดตรวจโค้ดให้ผ่านครบ แล้วไปซ้อม Mock 180 นาทีกันเลย!'
      ],
      warmup: {
        prompt: '15 นาทีสุดท้ายก่อนหมดเวลาแข่งต้องทำอะไร?',
        pieces: ['3) ตรวจบนมือถือ', '1) หยุดแต่งเพิ่ม', '2) อัปโหลด FTP'],
        answer: ['1) หยุดแต่งเพิ่ม', '2) อัปโหลด FTP', '3) ตรวจบนมือถือ'],
        explain: 'หยุดแต่งเพิ่ม → ส่ง FTP → ตรวจ URL จริงทั้งคอมและมือถือ!'
      },
      hint: 'ใส่ทุกอย่างให้ครบ แล้วกดตรวจโค้ดเพื่อรับเครื่องหมายผ่านครบ 12 ด่าน!',
      starter: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>พร้อมแข่ง 2570</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <header>\n    <h1>ชื่อเว็บไซต์ของทีม</h1>\n    <nav><a href="index.html">หน้าแรก</a> <a href="contact.html">ติดต่อ</a></nav>\n  </header>\n  <main>\n    <img src="images/banner.svg" alt="แบนเนอร์">\n    <p>เขียนคำต้อนรับสั้นๆ</p>\n  </main>\n  <footer>\n    <p>© 2570 ทีมพร้อมแข่ง</p>\n  </footer>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; margin: 0; padding: 16px; }\nimg { max-width: 100%; height: auto; border-radius: 10px; }'
      },
      solution: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>พร้อมแข่ง 2570</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <header>\n    <h1>ชื่อเว็บไซต์ของทีม</h1>\n    <nav><a href="index.html">หน้าแรก</a> <a href="contact.html">ติดต่อ</a></nav>\n  </header>\n  <main>\n    <img src="images/banner.svg" alt="แบนเนอร์">\n    <p>พร้อมลงสนามแข่งขันเต็มร้อย!</p>\n  </main>\n  <footer>\n    <p>© 2570 ทีมพร้อมแข่ง</p>\n  </footer>\n</body>\n</html>',
        'style.css': 'body { font-family: sans-serif; margin: 0; padding: 16px; }\nimg { max-width: 100%; height: auto; border-radius: 10px; }'
      },
      checks: [
        { label: 'มี meta viewport รองรับมือถือ', type: 'fileIncludes', file: 'index.html', value: 'viewport', tip: 'เติม <meta name="viewport" content="width=device-width, initial-scale=1.0"> ใน <head>', focusFile: 'index.html', focusNeedle: '<head>' },
        { label: 'มีรูปภาพพร้อม alt', type: 'fileIncludes', file: 'index.html', value: 'images/banner.svg', tip: 'เช็กว่ายังมี <img src="images/banner.svg" alt="..."> อยู่ไหม', focusFile: 'index.html', focusNeedle: '<img' },
        { label: 'กำหนด max-width: 100% ใน style.css', type: 'fileIncludes', file: 'style.css', value: 'max-width: 100%', tip: 'ใส่ img { max-width: 100%; height: auto; } ใน style.css', focusFile: 'style.css', focusNeedle: 'img' },
        { label: 'มี header, nav, main, footer ครบ', type: 'hasTag', tag: 'footer', tip: 'เช็กว่ามีแท็ก <footer> ปิดท้ายหน้าเว็บแล้ว', focusFile: 'index.html', focusNeedle: '</body>' }
      ],
      quiz: {
        question: 'ก่อนหมดเวลาแข่งขัน 15 นาที ควรทำอะไรเป็นอันดับแรก?',
        options: ['เริ่มทำหน้าใหม่เพิ่มอีก 1 หน้า', 'หยุดแต่งเพิ่มแล้วรีบอัปโหลด FTP + ตรวจทุกหน้าบน URL จริง', 'ลบไฟล์เก่าทิ้ง'],
        correct: 1,
        explain: 'ส่งงานครบและเปิดได้จริงบน Server สำคัญกว่าการแต่งสวยเพิ่มแล้วส่งไม่ทัน!'
      },
      teTask: 'ไปที่แท็บ "4. สนามม็อก 180 นาที" แล้วซ้อมทำ Mock ชุดที่ 1 และ 2 ด้วย Notepad แบบจับเวลาจริง',
      weTask: 'ไปที่แท็บ "4. สนามม็อก 180 นาที" แล้วซ้อมทำ Mock ชุดที่ 1 และ 2 ด้วย Dreamweaver/RocketCake'
    }
  ],

  drills: [
    {
      id: 'd1',
      title: 'ชุดที่ 1: รูปหายและลิงก์พัง (.html.txt)',
      subtitle: 'ลืมซอง images/ และอ้างอิงไฟล์ที่ไม่มีจริง',
      symptoms: [
        'รูปแบนเนอร์ไม่แสดง (ขึ้นไอคอนแตก)',
        'มีรูปโลโก้ images/Logo.svg ที่ไม่มีอยู่จริง',
        'ลิงก์หน้าเกี่ยวกับยังชี้ผิดไป about.html.txt'
      ],
      hint: 'เติม images/ หน้าชื่อรูป school-banner.svg ลบแท็ก Logo.svg และเปลี่ยนลิงก์ให้ถูกเป็น about.html',
      explain: '1) ใช้ images/school-banner.svg 2) ลบแท็ก img ที่ชี้ไป images/Logo.svg 3) เปลี่ยน href="about.html.txt" เป็น href="about.html"',
      files: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head><meta charset="UTF-8"><title>ชุมนุมคอมพิวเตอร์</title></head>\n<body style="font-family:sans-serif;padding:18px;">\n  <img src="images/Logo.svg" alt="โลโก้">\n  <h1>ชุมนุมคอมพิวเตอร์</h1>\n  <p><a href="about.html.txt">เกี่ยวกับโรงเรียน</a></p>\n  <img src="school-banner.svg" alt="แบนเนอร์" style="max-width:100%;">\n</body></html>',
        'about.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>เกี่ยวกับ</title></head><body style="font-family:sans-serif;padding:18px;"><h1>เกี่ยวกับโรงเรียน</h1><p><a href="index.html">← กลับหน้าแรก</a></p></body></html>'
      },
      checks: [
        { label: 'แก้ path แบนเนอร์เป็น images/school-banner.svg', type: 'fileIncludes', file: 'index.html', value: 'images/school-banner.svg', tip: 'เติม images/ ข้างหน้า school-banner.svg เพื่อให้เบราว์เซอร์เปิดถูกซอง', focusFile: 'index.html', focusNeedle: 'school-banner.svg' },
        { label: 'ลบการอ้างถึง images/Logo.svg ที่ไม่มีไฟล์', type: 'fileNotIncludes', file: 'index.html', value: 'Logo.svg', tip: 'ลบบรรทัด <img src="images/Logo.svg" ...> ที่ไม่มีไฟล์จริงทิ้ง', focusFile: 'index.html', focusNeedle: 'Logo.svg' },
        { label: 'แก้ลิงก์จาก about.html.txt เป็น about.html', type: 'fileNotIncludes', file: 'index.html', value: 'about.html.txt', tip: 'ลบ .txt ออกจากท้ายชื่อไฟล์ about.html.txt', focusFile: 'index.html', focusNeedle: 'about.html.txt' }
      ]
    },
    {
      id: 'd2',
      title: 'ชุดที่ 2: CSS ไม่ทำงาน + แท็กไม่ปิด',
      subtitle: 'หน้าเว็บขาวดำโล่ง และข้อความด้านล่างตัวใหญ่ผิดปกติ',
      symptoms: [
        'สีพื้นหลังและกรอบไม่ติดเข้ามาเลย',
        'กล่องประกาศ .notice ไม่เป็นสีเหลือง',
        'ย่อหน้าใต้ <h2> กลายเป็นตัวหนาใหญ่ตามหัวข้อ'
      ],
      hint: 'เช็กชื่อไฟล์ใน <link>, เช็กตัวสะกด class="notce" และปิดแท็ก </h2>',
      explain: '1) เปลี่ยน styles.css → style.css 2) เปลี่ยน notce → notice 3) เติม </h2> ท้ายหัวข้อ',
      files: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>ข่าวโรงเรียน</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <div class="container">\n    <h1>บอร์ดข่าว</h1>\n    <div class="notce">ประกาศสำคัญ: วันศุกร์มีซ้อมทำเว็บ</div>\n    <h2>รายละเอียด\n    <p>ข้อความนี้ควรเป็นย่อหน้าขนาดปกติ</p>\n  </div>\n</body>\n</html>',
        'style.css': 'body{font-family:sans-serif;background:#eff6ff;padding:16px;} .container{background:#fff;padding:18px;border-radius:10px;} .notice{background:#fef9c3;border-left:5px solid #eab308;padding:12px;margin:12px 0;border-radius:6px;}'
      },
      checks: [
        { label: 'แก้ลิงก์ CSS จาก styles.css เป็น style.css', type: 'fileIncludes', file: 'index.html', value: 'href="style.css"', tip: 'ชื่อไฟล์จริงไม่มีตัว s — แก้ styles.css เป็น style.css', focusFile: 'index.html', focusNeedle: 'styles.css' },
        { label: 'แก้ class="notce" เป็น class="notice"', type: 'fileIncludes', file: 'index.html', value: 'class="notice"', tip: 'เติมตัว i ให้ตรงกับ .notice ในไฟล์ style.css', focusFile: 'index.html', focusNeedle: 'notce' },
        { label: 'ปิดแท็ก </h2> เรียบร้อย', type: 'fileIncludes', file: 'index.html', value: '</h2>', tip: 'เติม </h2> ท้ายคำว่า รายละเอียด', focusFile: 'index.html', focusNeedle: '<h2>รายละเอียด' }
      ]
    },
    {
      id: 'd3',
      title: 'ชุดที่ 3: เมนูลิงก์พังและ id ซ้ำ',
      subtitle: 'กดข้ามหน้าไม่ได้ และลิงก์ #schedule กระโดดผิดจุด',
      symptoms: [
        'จากหน้าแรกกดไป activity.html แล้วหาไฟล์ไม่เจอ (ไฟล์จริงชื่อ activities.html)',
        'จากหน้า contact.html กดกลับ home.html พัง (หน้าแรกชื่อ index.html)',
        'ใน index.html มี id="schedule" ซ้ำ 2 จุด'
      ],
      hint: 'แก้ชื่อไฟล์ใน href ให้ตรงกับชื่อแท็บไฟล์ และเปลี่ยน id="schedule" จุดแรกเป็น id="welcome"',
      explain: '1) activity.html → activities.html 2) home.html → index.html 3) ลบ id="schedule" ที่ซ้ำออกให้เหลือแค่ตรงตารางกำหนดการ',
      files: {
        'index.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>หน้าแรก</title></head><body style="font-family:sans-serif;padding:16px;"><nav><a href="index.html">หน้าแรก</a> | <a href="activity.html">กิจกรรม</a> | <a href="contact.html">ติดต่อ</a> | <a href="#schedule">ไปตารางเวลา</a></nav><section id="schedule"><h2>ยินดีต้อนรับ</h2><p style="margin-bottom:180px;">เลื่อนลงไปดูตาราง</p></section><section id="schedule" style="background:#fef9c3;padding:12px;"><h2>ตารางกำหนดการ (ของจริง)</h2></section></body></html>',
        'activities.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>กิจกรรม</title></head><body style="font-family:sans-serif;padding:16px;"><nav><a href="index.html">หน้าแรก</a> | <a href="activities.html">กิจกรรม</a> | <a href="contact.html">ติดต่อ</a></nav><h1>กิจกรรม</h1></body></html>',
        'contact.html': '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ติดต่อ</title></head><body style="font-family:sans-serif;padding:16px;"><nav><a href="home.html">หน้าแรก</a> | <a href="activities.html">กิจกรรม</a> | <a href="contact.html">ติดต่อ</a></nav><h1>ติดต่อ</h1></body></html>'
      },
      checks: [
        { label: 'index.html ลิงก์ไป activities.html ถูกต้อง', type: 'fileIncludes', file: 'index.html', value: 'href="activities.html"', tip: 'แก้ activity.html เป็น activities.html ให้ตรงกับแท็บไฟล์', focusFile: 'index.html', focusNeedle: 'activity.html' },
        { label: 'contact.html ลิงก์กลับ index.html ถูกต้อง', type: 'fileIncludes', file: 'contact.html', value: 'href="index.html"', tip: 'สลับไปแท็บ contact.html แล้วแก้ home.html เป็น index.html', focusFile: 'contact.html', focusNeedle: 'home.html' },
        { label: 'ไม่มี id="schedule" ซ้ำ (เหลือแค่ 1 จุด)', type: 'regexCount', file: 'index.html', pattern: 'id="schedule"', count: 1, tip: 'เปลี่ยน id="schedule" อันแรกตรงคำว่ายินดีต้อนรับ เป็น id="welcome"', focusFile: 'index.html', focusNeedle: 'id="schedule"' }
      ]
    },
    {
      id: 'd4',
      title: 'ชุดที่ 4: เปิดมือถือ 360px แล้วล้นจอ!',
      subtitle: 'กล่องและรูปกว้างตายตัว 960px แถมขาด meta viewport',
      symptoms: [
        'ใน <head> ไม่มี <meta name="viewport">',
        'กล่อง .container และรูป .poster ตั้ง width: 960px ตายตัว',
        'แถบเมนูไม่ตัดบรรทัดเมื่อจอแคบ'
      ],
      hint: 'ปรับพรีวิวเป็น "มือถือ 360px" แล้วลองเพิ่ม viewport, เปลี่ยน width: 960px เป็น max-width: 100% และเพิ่ม flex-wrap: wrap',
      explain: '1) ใส่ <meta name="viewport" content="width=device-width, initial-scale=1.0"> 2) เปลี่ยน width: 960px เป็น max-width: 100% 3) เพิ่ม flex-wrap: wrap ใน .nav',
      files: {
        'index.html': '<!DOCTYPE html>\n<html lang="th">\n<head>\n  <meta charset="UTF-8">\n  <title>นิทรรศการวิทย์</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="container">\n    <nav class="nav"><a href="#">หน้าแรก</a><a href="#">ฐานเคมี</a><a href="#">ฐานหุ่นยนต์</a><a href="#">ฐานดาราศาสตร์</a></nav>\n    <img class="poster" src="images/poster.svg" alt="โปสเตอร์">\n  </div>\n</body>\n</html>',
        'style.css': 'body{font-family:sans-serif;margin:0;padding:12px;}\n.container{width:960px;margin:0 auto;}\n.nav{display:flex;gap:10px;white-space:nowrap;margin-bottom:12px;}\n.nav a{background:#6d28d9;color:#fff;padding:8px 12px;border-radius:8px;text-decoration:none;}\n.poster{width:960px;height:auto;border-radius:10px;}'
      },
      checks: [
        { label: 'เพิ่ม <meta name="viewport"> ใน index.html', type: 'fileIncludes', file: 'index.html', value: 'viewport', tip: 'เพิ่ม <meta name="viewport" content="width=device-width, initial-scale=1.0"> ใน <head>', focusFile: 'index.html', focusNeedle: '<head>' },
        { label: 'เอา width:960px ตายตัวออก', type: 'fileNotIncludes', file: 'style.css', value: '960px', tip: 'สลับไป style.css แล้วเปลี่ยน 960px เป็น max-width: 100% ทั้ง .container และ .poster', focusFile: 'style.css', focusNeedle: '960px' },
        { label: 'เพิ่ม flex-wrap: wrap ใน style.css', type: 'fileRegex', file: 'style.css', pattern: 'flex-wrap\\s*:\\s*wrap', tip: 'เติม flex-wrap: wrap; ใน .nav เพื่อให้เมนูขึ้นบรรทัดใหม่ได้', focusFile: 'style.css', focusNeedle: '.nav{' }
      ]
    }
  ],

  mocks: {
    mock1: {
      title: 'ชุดที่ 1: งานเปิดบ้านวิชาการโรงเรียน (Open House 2570)',
      desc: 'ระดับฝึกซ้อมครั้งแรก (แนะนำทำในสัปดาห์ที่ 3) จำนวน 3 หน้า ใช้ภาพออฟไลน์ใน d:\\โปรเจกต์โค้ด\\training-kit\\mock-packs\\mock-01-school-openhouse\\assets\\',
      requirements: [
        'หน้าแรก (index.html): โลโก้ + แบนเนอร์ + วัน/เวลา/สถานที่ + การ์ด 3 ฐานเรียนรู้',
        'หน้าฐานกิจกรรม (activities.html): รายละเอียด 3 ฐานพร้อมรูป/alt + ตารางกำหนดการ',
        'หน้าลงทะเบียน (register.html): ฟอร์มลงทะเบียน (แสดงผล) + ข้อมูลติดต่อโรงเรียน',
        'รองรับ 3 ขนาดจอ (360 / 768 / 1280px) และซ้อมอัปโหลด FTP ผ่าน npm run ftp:lab'
      ],
      assets: ['logo.svg', 'banner-openhouse.svg', 'activity-science.svg', 'activity-coding.svg', 'activity-art.svg'],
      rawContent: 'ชื่อโครงการ: งานเปิดบ้านวิชาการโรงเรียน 2570 (Open House)\nคำขวัญ: เปิดโลกการเรียนรู้ สร้างอนาคตด้วยมือเรา\nวันที่: วันศุกร์ที่ 15 มกราคม 2570 | เวลา: 08:30 – 15:30 น.\nสถานที่: หอประชุมใหญ่และอาคารเรียน 1–2 (เข้าชมฟรี)\n\n[3 ฐานเรียนรู้]\n1. วิทยาศาสตร์สนุกคิด (อาคาร 1 ชั้น 2) — การทดลองเคมี จรวดขวดน้ำ ส่องกล้องจุลทรรศน์\n2. โค้ดดิ้งและเว็บครีเอเตอร์ (ห้องคอม 1 อาคาร 2 ชั้น 1) — สร้างเว็บ HTML & CSS แรกใน 15 นาที และชมหุ่นยนต์\n3. ศิลปะและงานประดิษฐ์สร้างสรรค์ (ห้องศิลปะ อาคาร 1 ชั้น 1) — เพ้นท์กระเป๋าผ้า พับโอริกามิ นิทรรศการภาพวาด\n\n[ตารางกำหนดการ]\n08:30–09:00 น. ลงทะเบียนและรับสูจิบัตร\n09:00–09:30 น. พิธีเปิดและชมการแสดง\n09:30–12:00 น. ร่วมสนุก 3 ฐาน (รอบเช้า)\n12:00–13:00 น. พักกลางวันและดนตรี\n13:00–15:00 น. ร่วมสนุก 3 ฐาน (รอบบ่าย)\n15:00–15:30 น. จับรางวัลและมอบเกียรติบัตร'
    },
    mock2: {
      title: 'ชุดที่ 2: ท่องเที่ยวชุมชนและอนุรักษ์สิ่งแวดล้อมท้องถิ่น',
      desc: 'ระดับเทียบสนามแข่งจริง 180 นาที (แนะนำสัปดาห์ที่ 4 — ห้ามเปิดดูคำใบ้!) ใช้ภาพออฟไลน์ใน d:\\โปรเจกต์โค้ด\\training-kit\\mock-packs\\mock-02-local-eco-tourism\\assets\\',
      requirements: [
        'หน้าแรก (index.html): โลโก้ + ภาพ Hero + จุดเด่นชุมชน 3 ข้อ + ปุ่มไปหน้าสถานที่/จอง',
        'หน้าสถานที่ (places.html): ลำน้ำคลองใส + ป่าชุมชน + แผนที่เส้นทาง + ข้อปฏิบัติอนุรักษ์',
        'หน้าสินค้าและทริป (community.html): งานจักสาน/สินค้าชุมชน + ตาราง One Day Trip',
        'หน้าจองและติดต่อ (contact.html): ฟอร์มจองกิจกรรม + ข้อมูลติดต่อศูนย์บริการนักท่องเที่ยว',
        'Responsive 3 ขนาด + ส่ง FTP ตรวจ URL จริง + ฝึกเขียนสรุปแนวคิด ≤ 1 หน้า A4'
      ],
      assets: ['logo-eco.svg', 'hero-community.svg', 'spot-river.svg', 'spot-forest.svg', 'product-craft.svg', 'map-route.svg'],
      rawContent: 'ชื่อโครงการ: เที่ยวบ้านคลองใส ใส่ใจสิ่งแวดล้อม\nสโลแกน: สัมผัสวิถีชุมชน รักษาธรรมชาติให้ยั่งยืน\nแนวคิด: "การท่องเที่ยวที่ดี ควรทิ้งไว้เพียงรอยเท้าและความทรงจำ"\n\n[จุดเด่น 3 ประการ]\n1. ธรรมชาติสมบูรณ์: ลำน้ำใสสะอาดและเส้นทางศึกษาธรรมชาติร่มรื่น\n2. เรียนรู้วิถีชุมชน: จักสานไม้ไผ่และย้อมผ้าสีธรรมชาติกับปราชญ์ชาวบ้าน\n3. ท่องเที่ยวลดขยะ: ใช้วัสดุธรรมชาติแทนพลาสติกใช้ครั้งเดียว\n\n[สถานที่หลัก]\n- ลำน้ำคลองใสและจุดพายเรือคายัค (2 กม. เหมาะสำหรับผู้เริ่มต้น)\n- เส้นทางศึกษาธรรมชาติป่าชุมชน (1.5 กม. กิจกรรม 1 คน 1 ต้นกล้า)\n\n[สินค้าชุมชน]\n- ตะกร้าไม้ไผ่สานมือ 250 บาท\n- กระเป๋าผ้าฝ้ายย้อมสีเปลือกไม้ 180 บาท\n- ชุดช้อนส้อมไม้/กล่องข้าวใยธรรมชาติ 120 บาท\n- น้ำผึ้งป่าชุมชน 220 บาท\n\n[ตาราง One Day Trip]\n08:30–09:00 น. ต้อนรับ รับน้ำสมุนไพร\n09:00–11:00 น. พายเรือคายัคชมลำน้ำ\n11:00–12:00 น. ปลูกต้นกล้าและเดินป่าชุมชน\n12:00–13:30 น. อาหารกลางวันพื้นบ้าน (ใบตอง)\n13:30–15:00 น. เวิร์กช็อปจักสาน/ย้อมผ้า\n15:00–16:00 น. ช้อปสินค้าชุมชนและเดินทางกลับ'
    }
  },

  checklist: [
    'เซฟทุกไฟล์แล้ว (ไม่มีจุดกลมหรือดอกจัน * ค้างบนแท็บ)',
    'ชื่อไฟล์หน้าแรกคือ index.html (ตัวพิมพ์เล็ก ไม่มี .txt ซ้อน)',
    'ไม่มีไฟล์ขยะ/นามสกุลซ้อน (.html.txt หรือ .bak) ในโฟลเดอร์ส่ง',
    'รูปขึ้นครบทุกหน้า (ไม่มี path C:\\ หรือลิงก์เว็บภายนอก)',
    'กดเมนูและลิงก์ครบทุกปุ่มจากทุกหน้า ไม่มีลิงก์เสีย',
    'ตรวจจอมือถือ 360px แล้ว ไม่มีแถบเลื่อนซ้าย-ขวา',
    'อัปโหลด FTP ครบทั้งโฟลเดอร์ (รวม images/ และ style.css)',
    'เปิดตรวจจาก URL ของ Server จริง (ไม่ใช่ file://)',
    'กด Ctrl+F5 ล้างแคชและยืนยันว่าเป็นเวอร์ชันล่าสุด',
    '(ถ้ามีกติกาเขตฯ) เตรียมสรุปแนวคิด ≤ 1 หน้า A4 เรียบร้อย'
  ],

  rubrics: {
    te: [
      { label: 'โค้ดและเนื้อหา', max: 25 },
      { label: 'ความคิดสร้างสรรค์', max: 15 },
      { label: 'ความสวยงาม', max: 15 },
      { label: 'Layout / Responsive', max: 15 },
      { label: 'การส่งงาน FTP', max: 10 },
      { label: 'ลิงก์และเมนู', max: 10 },
      { label: 'ฟอร์ม', max: 5 },
      { label: 'สื่อประกอบ', max: 5 }
    ],
    we: [
      { label: 'โครงสร้างเว็บไซต์', max: 25 },
      { label: 'ความคิดสร้างสรรค์', max: 20 },
      { label: 'เนื้อหา', max: 20 },
      { label: 'ความสวยงาม', max: 15 },
      { label: 'การส่งงาน FTP', max: 10 },
      { label: 'ลิงก์และเมนู', max: 10 }
    ]
  },

  oralQuestions: [
    'อยากแก้ข้อความหัวเรื่องที่สะกดผิด ต้องแก้ไฟล์ HTML หรือ CSS?',
    'อยากเปลี่ยนสีพื้นหลังปุ่ม ต้องแก้ไฟล์ไหน?',
    'ทำไมใน Notepad ต้องเลือก Save as type เป็น All Files?',
    'จุดกลมหรือดอกจัน * บนแท็บโปรแกรม แปลว่าอะไร?',
    'อยากเปลี่ยนชื่อที่ขึ้นบนแถบเบราว์เซอร์ (Tab) ต้องแก้แท็กอะไร?',
    'ทำไมรูปในเครื่องเราขึ้นดี แต่ย้ายไปเปิดอีกเครื่องแล้วรูปแตก?',
    'ถ้า index.html อยู่นอกสุด และรูป cat.jpg อยู่ในโฟลเดอร์ images ต้องเขียน src ยังไง?',
    'alt="..." ในรูปภาพมีไว้ทำอะไร?',
    'ลิงก์ href="#schedule" กับ href="schedule.html" ต่างกันยังไง?',
    'ข้อความเบียดติดขอบกล่องมาก ต้องเพิ่ม padding หรือ margin?',
    'การ์ด 3 ใบวางชิดกันเกินไป ต้องเพิ่ม padding หรือ margin?',
    'อยากให้การ์ดเรียงเป็นแถวแนวนอน ต้องใส่ display: flex ที่กล่องแม่หรือที่การ์ด?',
    'ทำไมเว็บเปิดบนคอมสวย แต่เปิดบนมือถือต้องเลื่อนซ้าย-ขวา?',
    'แก้ไฟล์ในเครื่องแล้ว ทำไมเปิดจาก URL บน Server ยังเหมือนเดิม?',
    'ก่อนหมดเวลาแข่ง 15 นาที ต้องหยุดตกแต่งแล้วทำอะไรเป็นอันดับแรก?'
  ]
};
