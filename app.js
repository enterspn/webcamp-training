'use strict';

(() => {
  const DATA = window.TRAINING_DATA;
  const STORAGE_KEY = 'webcamp-training-v1';
  const UNLOCK_KEY = 'webcamp-unlocked-v1';
  const PROFILE_IDS = ['te1', 'te2', 'we1', 'we2'];
  const DEFAULT_PINS = { te1: '1111', te2: '2222', we1: '3333', we2: '4444', teacher: '0000' };
  const DEFAULT_NAMES = {
    te1: 'ทีม Text Editor · คนที่ 1',
    te2: 'ทีม Text Editor · คนที่ 2',
    we1: 'ทีม Web Editor · คนที่ 1',
    we2: 'ทีม Web Editor · คนที่ 2'
  };

  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const clone = obj => JSON.parse(JSON.stringify(obj));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function emptyProfile(id) {
    return {
      name: DEFAULT_NAMES[id],
      team: id.startsWith('te') ? 'te' : 'we',
      lastLesson: 1,
      lessons: {},
      drills: {},
      checklist: {},
      scores: [],
      updatedAt: ''
    };
  }

  function createEmptyDB() {
    const profiles = {};
    PROFILE_IDS.forEach(id => { profiles[id] = emptyProfile(id); });
    return { version: 1, activeProfile: 'te1', pins: clone(DEFAULT_PINS), syncUrl: '', profiles };
  }

  let db = loadDB();
  let curProfileId = PROFILE_IDS.includes(db.activeProfile) ? db.activeProfile : 'te1';
  let curLessonId = db.profiles[curProfileId].lastLesson || 1;
  let curLessonFile = 'index.html';
  let curLessonPreview = 'index.html';
  let showLessonTarget = false;
  let curDrillId = 'd1';
  let curDrillFile = 'index.html';
  let curDrillPreview = 'index.html';
  let curMockId = 'mock1';
  let toastTimer = null;
  let lastUnlockedBadges = new Set();
  let unlockedSet = loadUnlocked();
  let pushTimer = null;

  function loadUnlocked() {
    try {
      const arr = JSON.parse(sessionStorage.getItem(UNLOCK_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch { return new Set(); }
  }

  function saveUnlocked() {
    try { sessionStorage.setItem(UNLOCK_KEY, JSON.stringify(Array.from(unlockedSet))); } catch { /* ignore */ }
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyDB();
      const parsed = JSON.parse(raw);
      if (!validDB(parsed)) return createEmptyDB();
      parsed.pins = Object.assign(clone(DEFAULT_PINS), parsed.pins || {});
      if (typeof parsed.syncUrl !== 'string') parsed.syncUrl = '';
      PROFILE_IDS.forEach(id => {
        if (typeof parsed.profiles[id].updatedAt !== 'string') parsed.profiles[id].updatedAt = '';
      });
      return parsed;
    } catch {
      return createEmptyDB();
    }
  }

  function validDB(d) {
    if (!d || d.version !== 1 || !d.profiles || typeof d.profiles !== 'object') return false;
    return PROFILE_IDS.every(id => d.profiles[id] && typeof d.profiles[id] === 'object');
  }

  function getSyncUrl() {
    const local = (db.syncUrl || '').trim();
    if (local) return local;
    const cfg = (window.WEBCAMP_CONFIG && window.WEBCAMP_CONFIG.syncUrl) ? String(window.WEBCAMP_CONFIG.syncUrl).trim() : '';
    return cfg;
  }

  function setSyncPill(mode, text) {
    const el = $('#sync-status');
    if (!el) return;
    el.className = `sync-pill ${mode}`;
    el.textContent = text;
  }

  function buildProfileSummary(p) {
    const lDone = DATA.lessons.filter(l => p.lessons?.[l.id]?.done).length;
    const dDone = DATA.drills.filter(d => p.drills?.[d.id]?.done).length;
    const stars = calcTotalStars(p);
    const badges = getUnlockedBadges(p).size;
    const lastScore = (p.scores && p.scores.length) ? `${p.scores[p.scores.length - 1].total}/100` : '-';
    return { stars, badges: `${badges}/6`, lessons: `${lDone}/${DATA.lessons.length}`, drills: `${dDone}/${DATA.drills.length}`, lastScore };
  }

  async function pushToCloud(targetProfileId, includePins = false) {
    const url = getSyncUrl();
    if (!url) { setSyncPill('offline', 'ออฟไลน์ (ในเครื่อง)'); return false; }
    setSyncPill('syncing', 'กำลังซิงก์...');
    try {
      const p = db.profiles[targetProfileId];
      const payload = {
        action: 'push',
        profileId: targetProfileId,
        profileData: p,
        summary: buildProfileSummary(p)
      };
      if (includePins) payload.pins = db.pins;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'push failed');
      setSyncPill('online', 'ซิงก์ออนไลน์แล้ว');
      return true;
    } catch {
      setSyncPill('offline', 'รอซิงก์ (ไม่มีเน็ต)');
      return false;
    }
  }

  async function pullFromCloud(silent = true) {
    const url = getSyncUrl();
    if (!url) { setSyncPill('offline', 'ออฟไลน์ (ในเครื่อง)'); return false; }
    setSyncPill('syncing', 'กำลังดึงข้อมูล...');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}action=pull&t=${Date.now()}`);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'pull failed');
      let changed = false;
      if (json.pins && typeof json.pins === 'object') {
        db.pins = Object.assign(clone(DEFAULT_PINS), json.pins);
      }
      if (json.profiles && typeof json.profiles === 'object') {
        PROFILE_IDS.forEach(id => {
          const remote = json.profiles[id];
          if (!remote) return;
          const rTime = Date.parse(remote.updatedAt || '') || 0;
          const lTime = Date.parse(db.profiles[id].updatedAt || '') || 0;
          if (rTime > lTime) {
            db.profiles[id] = Object.assign(emptyProfile(id), remote);
            changed = true;
          }
        });
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      setSyncPill('online', 'ซิงก์ออนไลน์แล้ว');
      if (changed) {
        curLessonId = profile().lastLesson || 1;
        renderProfileControls();
        renderLessonList();
        renderDrillList();
        const activeTab = $('.nav-tab.active')?.dataset.view;
        if (activeTab === 'lessons') openLesson(curLessonId);
        if (activeTab === 'drills') openDrill(curDrillId);
        if (activeTab === 'mocks') renderMock();
        if (activeTab === 'teacher') renderTeacher();
      }
      if (!silent) showToast('ซิงก์ข้อมูลล่าสุดกับ Google Sheets แล้ว!');
      return true;
    } catch {
      setSyncPill('offline', 'รอซิงก์ (ไม่มีเน็ต)');
      if (!silent) showToast('ซิงก์ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตหรือ URL Google Sheets');
      return false;
    }
  }

  function scheduleCloudPush(targetId = curProfileId) {
    if (!getSyncUrl()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushToCloud(targetId, false); }, 1800);
  }

  function askPin(targetKey, title, desc) {
    return new Promise(resolve => {
      const dlg = $('#pin-dialog');
      const input = $('#pin-input');
      const err = $('#pin-error');
      const expected = String(db.pins[targetKey] || DEFAULT_PINS[targetKey] || '0000');
      $('#pin-dialog-title').textContent = title;
      $('#pin-dialog-desc').textContent = desc;
      input.value = '';
      err.hidden = true;

      const cleanup = () => {
        $('#pin-form').onsubmit = null;
        $('#pin-cancel-btn').onclick = null;
        dlg.oncancel = null;
      };

      $('#pin-form').onsubmit = e => {
        e.preventDefault();
        if (input.value.trim() === expected) {
          unlockedSet.add(targetKey);
          saveUnlocked();
          cleanup();
          dlg.close();
          resolve(true);
        } else {
          err.hidden = false;
          input.select();
        }
      };
      $('#pin-cancel-btn').onclick = () => { cleanup(); dlg.close(); resolve(false); };
      dlg.oncancel = () => { cleanup(); resolve(false); };
      dlg.showModal();
      setTimeout(() => input.focus(), 40);
    });
  }

  function saveDB(touchProfile = true) {
    db.activeProfile = curProfileId;
    if (touchProfile && db.profiles[curProfileId]) {
      db.profiles[curProfileId].updatedAt = new Date().toISOString();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      $('#save-status').textContent = 'บันทึกในเครื่องแล้ว';
      $('#save-status').classList.remove('err');
    } catch {
      $('#save-status').textContent = 'บันทึกไม่สำเร็จ (สำรอง .json)';
      $('#save-status').classList.add('err');
    }
    if (touchProfile) scheduleCloudPush(curProfileId);
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
  }

  function launchConfetti() {
    const layer = $('#confetti-layer');
    if (!layer) return;
    const colors = ['#facc15', '#22c55e', '#3b82f6', '#ec4899', '#f97316', '#a855f7'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
    }
    setTimeout(() => { layer.innerHTML = ''; }, 2400);
  }

  function profile() { return db.profiles[curProfileId]; }
  function isTE() { return profile().team === 'te'; }

  function getLessonObj(id) {
    return DATA.lessons.find(l => l.id === id) || DATA.lessons[0];
  }

  function getLessonState(id) {
    const p = profile();
    if (!p.lessons[id]) {
      const l = getLessonObj(id);
      p.lessons[id] = {
        files: clone(l.starter),
        checkResults: null,
        quizAnswer: null,
        manual: false,
        warmupDone: false,
        done: false
      };
    }
    return p.lessons[id];
  }

  function getDrillObj(id) {
    return DATA.drills.find(d => d.id === id) || DATA.drills[0];
  }

  function getDrillState(id) {
    const p = profile();
    if (!p.drills[id]) {
      const d = getDrillObj(id);
      p.drills[id] = {
        files: clone(d.files),
        checkResults: null,
        done: false
      };
    }
    return p.drills[id];
  }

  /* ---------------- GAMIFICATION ---------------- */
  function lessonStarsFor(p, lessonId) {
    const l = getLessonObj(lessonId);
    const s = p.lessons[lessonId];
    if (!s) return 0;
    const codeOk = Boolean(s.checkResults && s.checkResults.length && s.checkResults.every(r => r.ok));
    const quizOk = s.quizAnswer === l.quiz.correct;
    const manualOk = Boolean(s.manual);
    return (codeOk ? 1 : 0) + (quizOk ? 1 : 0) + (manualOk ? 1 : 0);
  }

  function starStr(n) {
    return '★'.repeat(n) + '☆'.repeat(3 - n);
  }

  function calcTotalStars(p) {
    let total = 0;
    DATA.lessons.forEach(l => { total += lessonStarsFor(p, l.id); });
    DATA.drills.forEach(d => { if (p.drills[d.id]?.done) total += 1; });
    return total;
  }

  function getUnlockedBadges(p) {
    const set = new Set();
    const lDone = id => Boolean(p.lessons[id]?.done);
    if (lDone(1) && lDone(2) && lDone(3)) set.add('house');
    if (lDone(4) && lDone(5)) set.add('painter');
    if (lDone(6)) set.add('flex');
    if (lDone(7)) set.add('mobile');
    if (DATA.drills.every(d => p.drills[d.id]?.done)) set.add('detective');
    if (DATA.lessons.every(l => p.lessons[l.id]?.done)) set.add('ready');
    return set;
  }

  function renderGamifyBar(celebrateNew = false) {
    const p = profile();
    const stars = calcTotalStars(p);
    const maxStars = DATA.lessons.length * 3 + DATA.drills.length;
    let lv = DATA.levels[0];
    for (const item of DATA.levels) {
      if (stars >= item.minStars) lv = item;
    }
    $('#level-badge').textContent = lv.title;
    $('#star-count').textContent = `★ ${stars} / ${maxStars} ดาว`;
    $('#star-progress').max = maxStars;
    $('#star-progress').value = stars;

    const unlocked = getUnlockedBadges(p);
    if (celebrateNew) {
      unlocked.forEach(id => {
        if (!lastUnlockedBadges.has(id)) {
          const b = DATA.badges.find(x => x.id === id);
          if (b) {
            launchConfetti();
            showToast(`ปลดล็อกเหรียญตราใหม่: ${b.icon} ${b.name}!`);
          }
        }
      });
    }
    lastUnlockedBadges = unlocked;

    $('#badges-bar').innerHTML = DATA.badges.map(b => {
      const on = unlocked.has(b.id);
      return `<span class="badge-chip ${on ? 'unlocked' : ''}" title="${esc(b.desc)}${on ? ' (ได้แล้ว!)' : ''}">${b.icon} ${esc(b.name)}</span>`;
    }).join('');
  }

  /* ---------------- PROFILE & NAV ---------------- */
  function renderProfileControls() {
    const sel = $('#profile-select');
    sel.innerHTML = PROFILE_IDS.map(id => `<option value="${id}">${esc(db.profiles[id].name)}</option>`).join('');
    sel.value = curProfileId;
    const badge = $('#team-badge');
    if (isTE()) {
      badge.textContent = 'ทีม Text Editor (Notepad)';
      badge.className = 'badge badge-te';
    } else {
      badge.textContent = 'ทีม Web Editor (Dreamweaver / RocketCake)';
      badge.className = 'badge badge-we';
    }
    lastUnlockedBadges = getUnlockedBadges(profile());
    applyTrackTheme();
    updateTopCounts();
    renderGamifyBar(false);
    renderPortal();
  }

  let notepadMode = false;
  const PORTAL_KEY = 'webcamp-portal-chosen';

  function setNotepadMode(on) {
    notepadMode = Boolean(on && isTE());
    $('#lesson-editor-wrap')?.classList.toggle('notepad-mode', notepadMode);
    $('#view-lessons .instruction-card')?.classList.toggle('hints-hidden', notepadMode);
    const btn = $('#notepad-mode-btn');
    if (btn) {
      btn.textContent = notepadMode ? 'ปิดโหมด Notepad จริง (แสดงคำใบ้)' : 'เปิดโหมดซ้อม Notepad จริง (ซ่อนคำใบ้)';
      btn.classList.toggle('btn-primary', notepadMode);
      btn.classList.toggle('btn-ghost', !notepadMode);
    }
  }

  function applyTrackTheme() {
    const te = isTE();
    document.body.classList.toggle('track-te', te);
    document.body.classList.toggle('track-we', !te);

    const info = DATA.trackInfo?.[te ? 'te' : 'we'];
    if (info) {
      const hTitle = $('#basics-hero-title');
      const hDesc = $('#basics-hero-desc');
      if (hTitle) hTitle.textContent = info.heroTitle;
      if (hDesc) hDesc.textContent = info.heroDesc;
    }

    const animTe = $('#anim-a-te');
    const animWe = $('#anim-a-we');
    if (animTe) animTe.hidden = !te;
    if (animWe) animWe.hidden = te;

    const teBar = $('#te-notepad-bar');
    const weBar = $('#we-design-bar');
    if (teBar) teBar.hidden = !te;
    if (weBar) weBar.hidden = te;
    if (!te && notepadMode) setNotepadMode(false);

    renderMockTrackRules();
  }

  function renderMockTrackRules() {
    const box = $('#mock-track-rules');
    if (!box) return;
    const team = isTE() ? 'te' : 'we';
    const info = DATA.trackInfo?.[team];
    const rub = DATA.rubrics?.[team] || [];
    if (!info) return;
    box.innerHTML = `
      <h3>${isTE() ? '🟦' : '🟩'} กติกาและเกณฑ์คะแนนสำหรับ ${esc(info.name)}</h3>
      <p class="muted">โปรแกรมแข่ง: <strong>${esc(info.tool)}</strong></p>
      <div class="mock-rules-grid">
        <div>
          <strong>สิ่งที่ต้องระวังเป็นพิเศษ</strong>
          <ul class="simple-list">${info.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        </div>
        <div>
          <strong>โครงสร้างคะแนน 100 คะแนน (${rub.length} หัวข้อ)</strong>
          <div class="rubric-chips">${rub.map(r => `<span class="rubric-chip">${esc(r.label)} ${r.max}</span>`).join('')}</div>
        </div>
      </div>
    `;
  }

  function renderPortal() {
    const fillBtns = (containerId, ids) => {
      const el = $(containerId);
      if (!el) return;
      el.innerHTML = ids.map(id => {
        const p = db.profiles[id];
        return `<button class="btn portal-enter-btn" data-enter="${id}" type="button">${esc(p.name)}</button>`;
      }).join('');
      el.querySelectorAll('[data-enter]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const targetId = btn.dataset.enter;
          if (!unlockedSet.has(targetId) && !unlockedSet.has('teacher')) {
            const ok = await askPin(
              targetId,
              `ใส่รหัส PIN ของ ${db.profiles[targetId].name}`,
              'กรอกรหัส 4 หลักเพื่อเข้าฝึกสายนี้ (ถามครูถ้าจำรหัสไม่ได้)'
            );
            if (!ok) return;
          }
          curProfileId = targetId;
          curLessonId = profile().lastLesson || 1;
          try { sessionStorage.setItem(PORTAL_KEY, '1'); } catch { /* ignore */ }
          saveDB(false);
          closePortal();
          renderProfileControls();
          switchView('basics');
          showToast(`ยินดีต้อนรับสู่ ${isTE() ? 'สาย Text Editor' : 'สาย Web Editor'}!`);
        });
      });
    };
    fillBtns('#portal-te-btns', ['te1', 'te2']);
    fillBtns('#portal-we-btns', ['we1', 'we2']);
  }

  function openPortal() {
    renderPortal();
    const p = $('#track-portal');
    if (p) p.hidden = false;
  }

  function closePortal() {
    const p = $('#track-portal');
    if (p) p.hidden = true;
  }

  function initTrackFeatures() {
    $('#switch-track-btn')?.addEventListener('click', openPortal);
    $('#portal-teacher-btn')?.addEventListener('click', async () => {
      if (!unlockedSet.has('teacher')) {
        const ok = await askPin(
          'teacher',
          'ใส่รหัสผ่านห้องครู',
          'สำหรับครูผู้คุมซ้อมเท่านั้น (รหัสเริ่มต้น 0000 เปลี่ยนได้ข้างใน)'
        );
        if (!ok) return;
      }
      try { sessionStorage.setItem(PORTAL_KEY, '1'); } catch { /* ignore */ }
      closePortal();
      renderProfileControls();
      switchView('teacher');
    });

    // Animation A-WE: Site Folder & Clean Export
    $('#we-wrong-btn')?.addEventListener('click', () => {
      $('#we-site-path').textContent = 'ยังไม่ได้ตั้ง (ไฟล์กระจาย)';
      $('#we-site-path').className = 'np-field bad';
      $('#we-img-path').textContent = 'C:\\Users\\Me\\Desktop\\รูปงาน.jpg';
      $('#we-img-path').className = 'np-field bad';
      $('#we-result').className = 'anim-result bad';
      $('#we-result').textContent = '✗ Export ขึ้น FTP แล้วรูปแตก! เพราะ Server ไม่มีโฟลเดอร์ Desktop ของเครื่องเรา';
    });
    $('#we-right-btn')?.addEventListener('click', () => {
      $('#we-site-path').textContent = 'my-web/ (ตั้ง Site Folder แล้ว)';
      $('#we-site-path').className = 'np-field good';
      $('#we-img-path').textContent = 'images/school-pic.jpg';
      $('#we-img-path').className = 'np-field good';
      $('#we-result').className = 'anim-result ok';
      $('#we-result').textContent = '✓ Export สะอาด 100%! อัปโหลดทั้งโฟลเดอร์ขึ้น FTP แล้วเปิดได้ทุกเครื่อง!';
    });

    // TE: Real Notepad Practice Mode
    $('#notepad-mode-btn')?.addEventListener('click', () => {
      setNotepadMode(!notepadMode);
      showToast(notepadMode ? 'เปิดโหมดซ้อม Notepad จริงแล้ว (ซ่อนคำใบ้ & เลขบรรทัด)' : 'ปิดโหมดซ้อม Notepad จริงแล้ว');
    });

    // WE: Design Bar (Split View quick inserts)
    const htmlSnippets = {
      h1: '\n  <h1>หัวข้อหลักของหน้าเว็บ</h1>',
      p: '\n  <p>เขียนเนื้อหาย่อหน้าสั้นๆ อ่านง่ายตรงนี้</p>',
      img: '\n  <img src="images/banner.svg" alt="คำอธิบายรูปภาพ" style="max-width:100%;height:auto;border-radius:10px;">',
      nav: '\n  <nav style="display:flex;flex-wrap:wrap;gap:10px;margin:10px 0;">\n    <a href="index.html">หน้าแรก</a>\n    <a href="about.html">เกี่ยวกับเรา</a>\n  </nav>',
      card: '\n  <div class="card" style="padding:16px;margin:12px 0;border:1px solid #cbd5e1;border-radius:10px;background:#fff;">\n    <h3>หัวข้อการ์ด</h3>\n    <p>รายละเอียดสั้นๆ ของรายการนี้</p>\n  </div>',
      form: '\n  <form style="display:flex;flex-direction:column;gap:8px;max-width:360px;margin-top:12px;">\n    <label>ชื่อ-นามสกุล <input type="text" placeholder="กรอกชื่อ"></label>\n    <button type="submit">ส่งข้อมูล</button>\n  </form>'
    };
    const cssSnippets = {
      'css-theme': '\nbody { background: #ecfdf5; color: #064e3b; }\nh1 { color: #15803d; }\n',
      'css-space': '\n.card { padding: 18px; margin-bottom: 16px; border-radius: 12px; }\n',
      'css-flex': '\n.cards { display: flex; flex-wrap: wrap; gap: 12px; }\n',
      'css-resp': '\nimg { max-width: 100%; height: auto; display: block; }\n'
    };

    $$('#we-design-bar .design-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.insert;
        const s = getLessonState(curLessonId);
        if (htmlSnippets[key]) {
          const targetFile = curLessonFile.endsWith('.html') ? curLessonFile : (Object.keys(s.files).find(f => f.endsWith('.html')) || 'index.html');
          let code = s.files[targetFile] || '';
          const closeIdx = code.lastIndexOf('</body>');
          code = closeIdx >= 0 ? (code.slice(0, closeIdx) + htmlSnippets[key] + '\n' + code.slice(closeIdx)) : (code + htmlSnippets[key]);
          s.files[targetFile] = code;
          curLessonFile = targetFile;
          renderLessonFileTabs(s);
          showToast(`แทรกบล็อกลงใน ${targetFile} แล้ว!`);
        } else if (cssSnippets[key]) {
          if (s.files['style.css'] !== undefined) {
            s.files['style.css'] += cssSnippets[key];
            curLessonFile = 'style.css';
            renderLessonFileTabs(s);
            showToast('เพิ่มคำสั่งสไตล์ลงใน style.css แล้ว!');
          } else {
            const targetFile = Object.keys(s.files).find(f => f.endsWith('.html')) || 'index.html';
            let code = s.files[targetFile] || '';
            const styleClose = code.lastIndexOf('</style>');
            if (styleClose >= 0) {
              code = code.slice(0, styleClose) + cssSnippets[key] + code.slice(styleClose);
            } else {
              const headClose = code.lastIndexOf('</head>');
              const block = `<style>${cssSnippets[key]}</style>\n`;
              code = headClose >= 0 ? (code.slice(0, headClose) + block + code.slice(headClose)) : (block + code);
            }
            s.files[targetFile] = code;
            curLessonFile = targetFile;
            renderLessonFileTabs(s);
            showToast(`เพิ่มสไตล์ลงใน ${targetFile} แล้ว!`);
          }
        }
        s.checkResults = null;
        showLessonTarget = false;
        refreshLessonPreview();
        updateLessonCompletion(getLessonObj(curLessonId), s, false);
        saveDB();
      });
    });
  }

  function updateTopCounts() {
    const p = profile();
    const lDone = DATA.lessons.filter(l => p.lessons[l.id]?.done).length;
    const dDone = DATA.drills.filter(d => p.drills[d.id]?.done).length;
    $('#nav-lesson-count').textContent = `${lDone}/${DATA.lessons.length}`;
    $('#nav-drill-count').textContent = `${dDone}/${DATA.drills.length}`;
  }

  function switchView(viewName) {
    $$('.nav-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
    $$('.view').forEach(sec => { sec.hidden = sec.id !== `view-${viewName}`; });
    if (viewName === 'lessons') openLesson(curLessonId);
    if (viewName === 'drills') openDrill(curDrillId);
    if (viewName === 'mocks') renderMock();
    if (viewName === 'teacher') renderTeacher();
  }

  /* ---------------- PREVIEW & LINE LOCATOR ---------------- */
  function buildPreviewHTML(files, pageName) {
    let html = files[pageName] || Object.values(files)[0] || '';
    Object.keys(files).forEach(fname => {
      if (fname.endsWith('.css')) {
        const cssEsc = fname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`<link[^>]*href=["']${cssEsc}["'][^>]*>`, 'gi');
        html = html.replace(re, `<style>\n${files[fname]}\n</style>`);
      }
    });
    Object.entries(DATA.assets).forEach(([path, svg]) => {
      const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      const pEsc = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(["'])${pEsc}\\1`, 'g');
      html = html.replace(re, `"${uri}"`);
    });
    return html;
  }

  function renderIframePreview(iframeEl, files, pageName, sizeVal) {
    iframeEl.style.width = sizeVal === 'fit' ? '100%' : `${sizeVal}px`;
    iframeEl.srcdoc = buildPreviewHTML(files, pageName);
    iframeEl.onload = () => {
      try {
        const doc = iframeEl.contentDocument;
        if (!doc) return;
        doc.querySelectorAll('a[href]').forEach(a => {
          const href = a.getAttribute('href') || '';
          if (href.startsWith('#')) return;
          if (files[href]) {
            a.addEventListener('click', e => {
              e.preventDefault();
              if (iframeEl.id === 'lesson-preview') {
                curLessonPreview = href;
                $('#lesson-preview-page').value = href;
              } else {
                curDrillPreview = href;
                $('#drill-preview-page').value = href;
              }
              renderIframePreview(iframeEl, files, href, sizeVal);
            });
          } else if (href.endsWith('.html') || href.endsWith('.txt')) {
            a.addEventListener('click', e => {
              e.preventDefault();
              showToast(`หาไฟล์ "${href}" ไม่เจอ! ลองเช็กชื่อไฟล์ให้ตรงนะ`);
            });
          }
        });
      } catch { /* ignore */ }
    };
  }

  function updateLineNums(textarea, preEl) {
    const count = textarea.value.split('\n').length;
    preEl.textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n');
  }

  function focusLineInEditor(textarea, lineNumsEl, needle) {
    const text = textarea.value;
    let idx = needle ? text.indexOf(needle) : -1;
    if (idx < 0 && needle) idx = text.toLowerCase().indexOf(needle.toLowerCase());
    if (idx < 0) idx = 0;
    const start = Math.max(0, text.lastIndexOf('\n', idx - 1) + 1);
    let end = text.indexOf('\n', idx);
    if (end < 0) end = text.length;
    const lineNo = text.slice(0, start).split('\n').length;
    textarea.focus();
    textarea.setSelectionRange(start, end);
    const lineHeight = 19.5;
    textarea.scrollTop = Math.max(0, (lineNo - 3) * lineHeight);
    lineNumsEl.scrollTop = textarea.scrollTop;
    showToast(`ชี้ไปที่บรรทัดที่ ${lineNo} แล้ว ลองแก้ตรงแถบที่คลุมไว้ได้เลย!`);
  }

  /* ---------------- CHECKER (NO EVAL) ---------------- */
  function evaluateChecks(checks, files) {
    const mainHTML = files['index.html'] || '';
    const parser = new DOMParser();
    const doc = parser.parseFromString(mainHTML, 'text/html');
    return checks.map(c => {
      let ok = false;
      try {
        if (c.type === 'h1Not') {
          const h1 = doc.querySelector('h1');
          ok = Boolean(h1 && h1.textContent.trim().length > 0 && h1.textContent.trim() !== c.value);
        } else if (c.type === 'titleNot') {
          const t = doc.querySelector('title');
          ok = Boolean(t && t.textContent.trim().length > 0 && t.textContent.trim() !== c.value);
        } else if (c.type === 'hasTag') {
          ok = Boolean(doc.querySelector(c.tag));
        } else if (c.type === 'tagCount') {
          const n = doc.querySelectorAll(c.tag).length;
          ok = n >= (c.min || 0) && (c.max === undefined || n <= c.max);
        } else if (c.type === 'fileIncludes') {
          ok = (files[c.file] || '').includes(c.value);
        } else if (c.type === 'fileNotIncludes') {
          ok = !(files[c.file] || '').includes(c.value);
        } else if (c.type === 'fileRegex') {
          ok = new RegExp(c.pattern, 'i').test(files[c.file] || '');
        } else if (c.type === 'regexCount') {
          const matches = (files[c.file] || '').match(new RegExp(c.pattern, 'g')) || [];
          ok = matches.length === c.count;
        }
      } catch {
        ok = false;
      }
      return {
        label: c.label,
        ok,
        tip: c.tip || '',
        focusFile: c.focusFile || 'index.html',
        focusNeedle: c.focusNeedle || ''
      };
    });
  }

  /* ---------------- VIEW 1: BASICS + 3 ANIMATIONS ---------------- */
  function initBasics() {
    $('#basics-concepts').innerHTML = DATA.concepts.map(c => `
      <article class="card concept-card">
        <h4>${esc(c.title)}</h4>
        <p>${esc(c.text)}</p>
      </article>
    `).join('');

    $('#toggle-css-btn').addEventListener('click', () => {
      const box = $('#demo-html-css');
      const isStyled = box.classList.toggle('styled');
      $('#toggle-css-btn').textContent = isStyled
        ? 'ตอนนี้: เปิด CSS (ใส่เสื้อผ้าแล้ว)'
        : 'ตอนนี้: ปิด CSS (เห็นแต่โครงบ้าน HTML)';
    });

    $('#pad-slider').addEventListener('input', e => {
      const v = e.target.value;
      $('#pad-val').textContent = `${v}px`;
      $('#bm-box').style.padding = `${v}px`;
    });

    $('#mar-slider').addEventListener('input', e => {
      const v = e.target.value;
      $('#mar-val').textContent = `${v}px`;
      $('#bm-margin-wrap').style.padding = `${v}px`;
    });

    $('#toggle-flex-btn').addEventListener('click', () => {
      const st = $('#demo-flex-stage');
      const on = st.classList.toggle('is-flex');
      const wrap = st.classList.contains('is-wrap');
      $('#toggle-flex-btn').textContent = on ? 'ปิด display: flex (กลับเป็นแนวตั้ง)' : 'เปิด display: flex (เรียงเป็นแถว)';
      $('#flex-caption').innerHTML = on
        ? `สถานะปัจจุบัน: <code>display: flex;${wrap ? ' flex-wrap: wrap;' : ''}</code> (การ์ดเรียงเป็นแถว!)`
        : 'สถานะปัจจุบัน: <code>display: block</code> (การ์ดวางซ้อนแนวตั้ง)';
    });

    $('#toggle-wrap-btn').addEventListener('click', () => {
      const st = $('#demo-flex-stage');
      const wrap = st.classList.toggle('is-wrap');
      const on = st.classList.contains('is-flex');
      $('#flex-caption').innerHTML = on
        ? `สถานะปัจจุบัน: <code>display: flex;${wrap ? ' flex-wrap: wrap;' : ''}</code>`
        : 'กดเปิด display: flex ก่อนแล้วค่อยดูผล flex-wrap นะ';
    });

    $$('.resp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = btn.dataset.w;
        $('#demo-resp-frame').className = `resp-frame ${w}`;
        $$('.resp-btn').forEach(b => b.classList.toggle('btn-primary', b === btn));
      });
    });

    // Animation A: Notepad Save As
    $('#np-wrong-btn').addEventListener('click', () => {
      $('#np-type').textContent = 'Text Documents (*.txt)';
      $('#np-type').className = 'np-field bad';
      $('#np-enc').textContent = 'ANSI';
      $('#np-enc').className = 'np-field bad';
      $('#np-result').className = 'anim-result bad';
      $('#np-result').textContent = '✗ ได้ไฟล์ index.html.txt — เปิดแล้วเห็นแต่โค้ดดิบ + ภาษาไทยเพี้ยน!';
    });

    $('#np-right-btn').addEventListener('click', () => {
      $('#np-type').textContent = 'All Files (*.*)';
      $('#np-type').className = 'np-field good';
      $('#np-enc').textContent = 'UTF-8';
      $('#np-enc').className = 'np-field good';
      $('#np-result').className = 'anim-result ok';
      $('#np-result').textContent = '✓ ได้ไฟล์ index.html แท้ๆ — เปิดบน Chrome เป็นหน้าเว็บสวยงาม ภาษาไทยชัด!';
    });

    // Animation B: Path Move Simulator
    let pathMoved = false;
    $('#path-move-btn').addEventListener('click', () => {
      pathMoved = !pathMoved;
      if (pathMoved) {
        $('#path-move-btn').textContent = '← ย้ายกลับเครื่องเรา';
        $('#path-ok-state').className = 't-state ok';
        $('#path-ok-state').textContent = 'เครื่องกรรมการ: 🖼️ รูปขึ้นครบ 100%!';
        $('#path-bad-state').className = 't-state bad';
        $('#path-bad-state').textContent = 'เครื่องกรรมการ: 💔 รูปแตก! หาไดรฟ์ C: ของเราไม่เจอ';
        $('#path-explain').className = 'anim-result ok';
        $('#path-explain').textContent = 'เห็นไหม! ใช้ images/pic.svg ย้ายไปเปิดที่ไหนรูปก็ไม่หาย!';
      } else {
        $('#path-move-btn').textContent = 'จำลองย้ายไปเครื่องกรรมการ →';
        $('#path-ok-state').className = 't-state ok';
        $('#path-ok-state').textContent = 'ในเครื่องเรา: 🖼️ รูปขึ้นปกติ';
        $('#path-bad-state').className = 't-state ok';
        $('#path-bad-state').textContent = 'ในเครื่องเรา: 🖼️ รูปขึ้นปกติ';
        $('#path-explain').className = 'anim-result';
        $('#path-explain').textContent = 'ตอนนี้ยังอยู่ในเครื่องเราเอง ทั้งคู่เลยดูเหมือนใช้ได้ ลองกดย้ายเครื่องดูสิ!';
      }
    });

    // Animation C: FTP 3-Step Board
    $$('.ftp-step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = btn.dataset.step;
        $$('.ftp-step-btn').forEach(b => b.classList.toggle('btn-primary', b === btn));
        $$('.ftp-step-btn').forEach(b => b.classList.toggle('btn-ghost', b !== btn));
        const arrow = $('#ftp-arrow');
        if (step === '1') {
          $('#ftp-local').className = 't-state warn';
          $('#ftp-local').textContent = 'เวอร์ชัน 2 (แก้แล้ว)';
          $('#ftp-server').className = 't-state ok';
          $('#ftp-server').textContent = 'เวอร์ชัน 1 (ยังเป็นของเก่า!)';
          arrow.className = 'ftp-arrow';
          $('#ftp-explain').className = 'anim-result';
          $('#ftp-explain').textContent = 'แก้ในสมุดตัวเองเสร็จแล้ว แต่บอร์ดหน้าห้องยังเป็นของเก่าอยู่ — ต้องกดขั้น 2!';
        } else if (step === '2') {
          $('#ftp-local').className = 't-state ok';
          $('#ftp-local').textContent = 'เวอร์ชัน 2 (ใหม่)';
          $('#ftp-server').className = 't-state warn';
          $('#ftp-server').textContent = 'กำลังอัปโหลดทับ → เวอร์ชัน 2';
          arrow.className = 'ftp-arrow pulse';
          $('#ftp-explain').className = 'anim-result';
          $('#ftp-explain').textContent = 'ส่งไฟล์ผ่าน FTP ไปแปะทับบนบอร์ด Server แล้ว!';
        } else {
          $('#ftp-local').className = 't-state ok';
          $('#ftp-local').textContent = 'เวอร์ชัน 2 (ใหม่)';
          $('#ftp-server').className = 't-state ok';
          $('#ftp-server').textContent = 'เวอร์ชัน 2 (เห็นตรงกัน!)';
          arrow.className = 'ftp-arrow';
          $('#ftp-explain').className = 'anim-result ok';
          $('#ftp-explain').textContent = '✓ กด Ctrl+F5 ล้างแคชแล้ว กรรมการเห็นงานเวอร์ชันล่าสุดจริง!';
        }
      });
    });

    $('#go-lessons-btn').addEventListener('click', () => switchView('lessons'));
  }

  /* ---------------- VIEW 2: LESSONS ---------------- */
  function renderLessonList() {
    const p = profile();
    const doneCount = DATA.lessons.filter(l => p.lessons[l.id]?.done).length;
    $('#lesson-progress-text').textContent = `${doneCount} / ${DATA.lessons.length} ด่าน`;
    $('#lesson-progress-bar').value = doneCount;

    let html = '';
    for (let w = 1; w <= 4; w++) {
      html += `<div class="week-label">สัปดาห์ที่ ${w}</div>`;
      DATA.lessons.filter(l => l.week === w).forEach(l => {
        const done = p.lessons[l.id]?.done;
        const stars = lessonStarsFor(p, l.id);
        const active = l.id === curLessonId;
        html += `<button class="item-btn ${done ? 'done' : ''} ${active ? 'active' : ''}" data-lesson="${l.id}" type="button">
          <span class="item-dot">${done ? '✓' : l.id}</span>
          <span>${esc(l.title)}</span>
          <span class="item-stars">${stars > 0 ? starStr(stars) : ''}</span>
        </button>`;
      });
    }
    const list = $('#lesson-list');
    list.innerHTML = html;
    list.querySelectorAll('.item-btn').forEach(btn => {
      btn.addEventListener('click', () => openLesson(Number(btn.dataset.lesson)));
    });
    updateTopCounts();
  }

  function renderWarmup(l, s) {
    const w = l.warmup;
    const box = $('#lesson-warmup-box');
    if (!w) { box.hidden = true; return; }
    box.hidden = false;
    let picked = s.warmupDone ? w.answer.slice() : [];

    const draw = (msg = '', ok = false) => {
      const remaining = w.pieces.filter(piece => !picked.includes(piece));
      box.innerHTML = `
        <div class="warmup-title">มินิเกมอุ่นเครื่อง 30 วิ ${s.warmupDone ? '✅ ผ่านแล้ว!' : ''}</div>
        <div>${esc(w.prompt)}</div>
        <div class="chip-tray" aria-label="คำตอบที่เรียงไว้">
          ${picked.length ? picked.map((t, i) => `<button class="code-chip in-tray" data-pick="${i}" type="button">${esc(t)}</button>`).join('') : '<span class="muted">คลิกชิ้นส่วนด้านล่างมาเรียงตรงนี้</span>'}
        </div>
        <div class="chip-bank" aria-label="คลังชิ้นส่วน">
          ${remaining.map((t, i) => `<button class="code-chip" data-bank="${esc(t)}" type="button">${esc(t)}</button>`).join('')}
        </div>
        <div class="warmup-actions">
          <button id="warmup-check-btn" class="btn btn-primary btn-sm" type="button">ตรวจคำตอบ</button>
          <button id="warmup-clear-btn" class="btn btn-ghost btn-sm" type="button">ล้าง</button>
        </div>
        ${msg ? `<div class="warmup-msg ${ok ? 'ok' : 'bad'}">${esc(msg)}</div>` : ''}
      `;
      box.querySelectorAll('[data-bank]').forEach(btn => {
        btn.addEventListener('click', () => { picked.push(btn.dataset.bank); draw(); });
      });
      box.querySelectorAll('[data-pick]').forEach(btn => {
        btn.addEventListener('click', () => { picked.splice(Number(btn.dataset.pick), 1); draw(); });
      });
      $('#warmup-clear-btn').addEventListener('click', () => { picked = []; s.warmupDone = false; saveDB(); draw(); });
      $('#warmup-check-btn').addEventListener('click', () => {
        const correct = picked.length === w.answer.length && picked.every((v, i) => v === w.answer[i]);
        if (correct) {
          s.warmupDone = true;
          saveDB();
          draw(`✓ ถูกต้อง! ${w.explain}`, true);
        } else {
          draw('✗ ลำดับยังไม่ตรงนะ ลองสลับดูใหม่อีกนิด!', false);
        }
      });
    };
    draw(s.warmupDone ? `✓ ${w.explain}` : '', s.warmupDone);
  }

  function refreshLessonPreview() {
    const l = getLessonObj(curLessonId);
    const s = getLessonState(curLessonId);
    const files = showLessonTarget ? l.solution : s.files;
    const htmlFiles = Object.keys(files).filter(f => f.endsWith('.html'));
    const page = htmlFiles.includes(curLessonPreview) ? curLessonPreview : htmlFiles[0];
    $('#lesson-target-banner').hidden = !showLessonTarget;
    $('#lesson-target-toggle').textContent = showLessonTarget ? 'กลับดูงานของหนู' : 'เทียบเป้าหมาย';
    $('#lesson-target-toggle').classList.toggle('btn-primary', showLessonTarget);
    $('#lesson-target-toggle').classList.toggle('btn-ghost', !showLessonTarget);
    renderIframePreview($('#lesson-preview'), files, page, $('#lesson-preview-size').value);
  }

  function openLesson(id) {
    curLessonId = id;
    showLessonTarget = false;
    profile().lastLesson = id;
    const l = getLessonObj(id);
    const s = getLessonState(id);
    const fileNames = Object.keys(s.files);
    if (!fileNames.includes(curLessonFile)) curLessonFile = fileNames[0];
    const htmlFiles = fileNames.filter(f => f.endsWith('.html'));
    if (!htmlFiles.includes(curLessonPreview)) curLessonPreview = htmlFiles[0];

    $('#lesson-meta').textContent = `สัปดาห์ที่ ${l.week} • ด่านที่ ${l.id} จาก ${DATA.lessons.length}`;
    $('#lesson-title').textContent = l.title;
    $('#lesson-subtitle').textContent = l.subtitle;
    renderWarmup(l, s);
    $('#lesson-learn-body').innerHTML = l.learn;
    $('#lesson-mission-body').innerHTML = '<ol>' + l.steps.map(st => `<li>${esc(st)}</li>`).join('') + '</ol>';
    $('#lesson-hint').textContent = l.hint;
    $('#lesson-solution').textContent = Object.entries(l.solution).map(([f, code]) => `--- ${f} ---\n${code}`).join('\n\n');

    const realTask = isTE() ? l.teTask : l.weTask;
    const realLabel = isTE() ? 'ภารกิจทำจริงใน Notepad (ทีม Text Editor)' : 'ภารกิจทำจริงใน Dreamweaver / RocketCake (ทีม Web Editor)';
    $('#lesson-real-task').innerHTML = `<strong>${realLabel}</strong>${esc(realTask)}`;
    $('#lesson-manual-label').textContent = `ยืนยันแล้วว่าได้ลองทำจริง: ${realTask}`;
    $('#lesson-manual-check').checked = Boolean(s.manual);

    renderLessonFileTabs(s);
    $('#lesson-preview-page').innerHTML = htmlFiles.map(f => `<option value="${f}">${f}</option>`).join('');
    $('#lesson-preview-page').value = curLessonPreview;
    refreshLessonPreview();

    renderLessonChecks(s);
    renderLessonQuiz(l, s);
    updateLessonCompletion(l, s, false);
    renderLessonList();
    saveDB();
  }

  function renderLessonFileTabs(s) {
    const wrap = $('#lesson-file-tabs');
    wrap.innerHTML = Object.keys(s.files).map(f => `
      <button class="file-tab ${f === curLessonFile ? 'active' : ''}" data-file="${f}" type="button">${f}</button>
    `).join('');
    wrap.querySelectorAll('.file-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        curLessonFile = btn.dataset.file;
        renderLessonFileTabs(s);
      });
    });
    const ed = $('#lesson-editor');
    ed.value = s.files[curLessonFile] || '';
    updateLineNums(ed, $('#lesson-line-nums'));
  }

  function renderCheckItems(box, results, onLocate) {
    box.innerHTML = results.map((r, i) => `
      <div class="check-item ${r.ok ? 'pass' : 'fail'}">
        <div class="check-row-top">
          <span>${r.ok ? '✓ ผ่าน:' : '✗ ยังไม่ผ่าน:'} ${esc(r.label)}</span>
          ${!r.ok ? `<button class="locate-btn" data-loc="${i}" type="button">ชี้บรรทัดที่ต้องแก้</button>` : ''}
        </div>
        ${!r.ok && r.tip ? `<div class="check-tip">💡 คำแนะนำ: ${esc(r.tip)}</div>` : ''}
      </div>
    `).join('');
    box.querySelectorAll('.locate-btn').forEach(btn => {
      btn.addEventListener('click', () => onLocate(results[Number(btn.dataset.loc)]));
    });
  }

  function renderLessonChecks(s) {
    const box = $('#lesson-check-results');
    if (!s.checkResults) {
      box.innerHTML = '<p class="muted">ยังไม่ได้กดตรวจโค้ด — ลองแก้โค้ดแล้วกด "ตรวจโค้ดตอนนี้ ✓"</p>';
      return;
    }
    renderCheckItems(box, s.checkResults, r => {
      if (s.files[r.focusFile] !== undefined && curLessonFile !== r.focusFile) {
        curLessonFile = r.focusFile;
        renderLessonFileTabs(s);
      }
      focusLineInEditor($('#lesson-editor'), $('#lesson-line-nums'), r.focusNeedle);
    });
  }

  function renderLessonQuiz(l, s) {
    const q = l.quiz;
    const box = $('#lesson-quiz-box');
    const feedback = s.quizAnswer === null
      ? ''
      : (s.quizAnswer === q.correct
        ? `<p class="quiz-feedback ok">✓ ถูกต้อง! ${esc(q.explain)}</p>`
        : `<p class="quiz-feedback bad">✗ ลองคิดอีกทีนะ — ${esc(q.explain)}</p>`);
    box.innerHTML = `
      <p class="quiz-q">คำถามทบทวน: ${esc(q.question)}</p>
      <div class="quiz-opts">
        ${q.options.map((opt, idx) => `
          <label><input type="radio" name="lquiz" value="${idx}" ${s.quizAnswer === idx ? 'checked' : ''}> ${esc(opt)}</label>
        `).join('')}
      </div>
      ${feedback}
    `;
    box.querySelectorAll('input[name="lquiz"]').forEach(radio => {
      radio.addEventListener('change', () => {
        s.quizAnswer = Number(radio.value);
        renderLessonQuiz(l, s);
        updateLessonCompletion(l, s, true);
        saveDB();
      });
    });
  }

  function updateLessonCompletion(l, s, celebrate = true) {
    const wasDone = Boolean(s.done);
    const codeOk = Boolean(s.checkResults && s.checkResults.every(r => r.ok));
    const quizOk = s.quizAnswer === l.quiz.correct;
    const manualOk = Boolean(s.manual);
    s.done = codeOk && quizOk && manualOk;

    const stars = (codeOk ? 1 : 0) + (quizOk ? 1 : 0) + (manualOk ? 1 : 0);
    $('#lesson-stars').textContent = starStr(stars);

    const pill = $('#lesson-status-pill');
    pill.textContent = s.done ? 'ผ่านด่านแล้ว ✓' : 'ยังไม่ผ่าน';
    pill.className = `status-pill ${s.done ? 'done' : ''}`;

    const missing = [];
    if (!codeOk) missing.push('ตรวจโค้ดให้ผ่านทุกข้อ');
    if (!quizOk) missing.push('ตอบคำถามทบทวนให้ถูก');
    if (!manualOk) missing.push('ติ๊กยืนยันว่าลองทำจริงแล้ว');

    $('#lesson-complete-msg').textContent = s.done
      ? 'เก่งมาก! รับครบ 3 ดาวประจำด่านนี้แล้ว'
      : `เหลืออีก: ${missing.join(' • ')}`;
    $('#lesson-next-btn').disabled = !(s.done && l.id < DATA.lessons.length);

    if (celebrate && s.done && !wasDone) {
      launchConfetti();
      showToast(`เย้! ผ่านด่านที่ ${l.id} ครบ 3 ดาวแล้ว!`);
    }
    renderLessonList();
    renderGamifyBar(celebrate);
  }

  function initLessons() {
    $('#ltab-learn').addEventListener('click', () => {
      $('#ltab-learn').classList.add('active'); $('#ltab-mission').classList.remove('active');
      $('#lesson-learn-body').hidden = false; $('#lesson-mission-body').hidden = true;
    });
    $('#ltab-mission').addEventListener('click', () => {
      $('#ltab-mission').classList.add('active'); $('#ltab-learn').classList.remove('active');
      $('#lesson-mission-body').hidden = false; $('#lesson-learn-body').hidden = true;
    });

    $('#lesson-target-toggle').addEventListener('click', () => {
      showLessonTarget = !showLessonTarget;
      refreshLessonPreview();
    });

    const ed = $('#lesson-editor');
    ed.addEventListener('input', () => {
      const s = getLessonState(curLessonId);
      s.files[curLessonFile] = ed.value;
      s.checkResults = null;
      updateLineNums(ed, $('#lesson-line-nums'));
      updateLessonCompletion(getLessonObj(curLessonId), s, false);
      saveDB();
    });
    ed.addEventListener('scroll', () => { $('#lesson-line-nums').scrollTop = ed.scrollTop; });
    ed.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        $('#lesson-run-btn').click();
      }
    });

    $('#lesson-run-btn').addEventListener('click', () => {
      showLessonTarget = false;
      refreshLessonPreview();
      showToast('อัปเดตหน้าเว็บตัวอย่างแล้ว');
    });

    $('#lesson-reset-btn').addEventListener('click', () => {
      if (!confirm('เริ่มด่านนี้ใหม่? โค้ดที่หนูพิมพ์ไว้ในด่านนี้จะกลับเป็นค่าเริ่มต้น')) return;
      delete profile().lessons[curLessonId];
      openLesson(curLessonId);
      showToast('รีเซ็ตด่านนี้แล้ว');
    });

    $('#lesson-preview-page').addEventListener('change', e => {
      curLessonPreview = e.target.value;
      refreshLessonPreview();
    });
    $('#lesson-preview-size').addEventListener('change', refreshLessonPreview);

    $('#lesson-check-btn').addEventListener('click', () => {
      const l = getLessonObj(curLessonId);
      const s = getLessonState(curLessonId);
      showLessonTarget = false;
      s.checkResults = evaluateChecks(l.checks, s.files);
      refreshLessonPreview();
      renderLessonChecks(s);
      updateLessonCompletion(l, s, true);
      saveDB();
      if (s.checkResults.every(r => r.ok) && !s.done) showToast('โค้ดผ่านทุกข้อแล้ว! เก็บเพิ่มอีก 1 ดาว');
    });

    $('#lesson-manual-check').addEventListener('change', e => {
      const s = getLessonState(curLessonId);
      s.manual = e.target.checked;
      updateLessonCompletion(getLessonObj(curLessonId), s, true);
      saveDB();
    });

    $('#lesson-next-btn').addEventListener('click', () => {
      if (curLessonId < DATA.lessons.length) openLesson(curLessonId + 1);
    });
  }

  /* ---------------- VIEW 3: DEBUG DRILLS ---------------- */
  function renderDrillList() {
    const p = profile();
    const doneCount = DATA.drills.filter(d => p.drills[d.id]?.done).length;
    $('#drill-progress-text').textContent = `${doneCount} / ${DATA.drills.length} ชุด`;
    $('#drill-progress-bar').value = doneCount;

    const list = $('#drill-list');
    list.innerHTML = DATA.drills.map((d, i) => {
      const done = p.drills[d.id]?.done;
      const active = d.id === curDrillId;
      return `<button class="item-btn ${done ? 'done' : ''} ${active ? 'active' : ''}" data-drill="${d.id}" type="button">
        <span class="item-dot">${done ? '✓' : i + 1}</span>
        <span>${esc(d.title)}</span>
        <span class="item-stars">${done ? '★' : ''}</span>
      </button>`;
    }).join('');
    list.querySelectorAll('.item-btn').forEach(btn => {
      btn.addEventListener('click', () => openDrill(btn.dataset.drill));
    });
    updateTopCounts();
  }

  function openDrill(id) {
    curDrillId = id;
    const d = getDrillObj(id);
    const s = getDrillState(id);
    const fileNames = Object.keys(s.files);
    if (!fileNames.includes(curDrillFile)) curDrillFile = fileNames[0];
    const htmlFiles = fileNames.filter(f => f.endsWith('.html'));
    if (!htmlFiles.includes(curDrillPreview)) curDrillPreview = htmlFiles[0];

    $('#drill-title').textContent = d.title;
    $('#drill-subtitle').textContent = d.subtitle;
    $('#drill-symptoms').innerHTML = d.symptoms.map(x => `<li>${esc(x)}</li>`).join('');
    $('#drill-hint').textContent = d.hint;
    $('#drill-explain').textContent = d.explain;

    const pill = $('#drill-status-pill');
    pill.textContent = s.done ? 'ซ่อมเสร็จแล้ว ✓' : 'ยังไม่ซ่อม';
    pill.className = `status-pill ${s.done ? 'done' : ''}`;

    renderDrillFileTabs(s);
    $('#drill-preview-page').innerHTML = htmlFiles.map(f => `<option value="${f}">${f}</option>`).join('');
    $('#drill-preview-page').value = curDrillPreview;
    renderIframePreview($('#drill-preview'), s.files, curDrillPreview, $('#drill-preview-size').value);
    renderDrillChecks(s);
    renderDrillList();
  }

  function renderDrillFileTabs(s) {
    const wrap = $('#drill-file-tabs');
    wrap.innerHTML = Object.keys(s.files).map(f => `
      <button class="file-tab ${f === curDrillFile ? 'active' : ''}" data-file="${f}" type="button">${f}</button>
    `).join('');
    wrap.querySelectorAll('.file-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        curDrillFile = btn.dataset.file;
        renderDrillFileTabs(s);
      });
    });
    const ed = $('#drill-editor');
    ed.value = s.files[curDrillFile] || '';
    updateLineNums(ed, $('#drill-line-nums'));
  }

  function renderDrillChecks(s) {
    const box = $('#drill-check-results');
    if (!s.checkResults) {
      box.innerHTML = '<p class="muted">ซ่อมเสร็จแล้วกดปุ่ม "ตรวจการซ่อม ✓"</p>';
      return;
    }
    renderCheckItems(box, s.checkResults, r => {
      if (s.files[r.focusFile] !== undefined && curDrillFile !== r.focusFile) {
        curDrillFile = r.focusFile;
        renderDrillFileTabs(s);
      }
      focusLineInEditor($('#drill-editor'), $('#drill-line-nums'), r.focusNeedle);
    });
  }

  function initDrills() {
    const ed = $('#drill-editor');
    ed.addEventListener('input', () => {
      const s = getDrillState(curDrillId);
      s.files[curDrillFile] = ed.value;
      updateLineNums(ed, $('#drill-line-nums'));
      saveDB();
    });
    ed.addEventListener('scroll', () => { $('#drill-line-nums').scrollTop = ed.scrollTop; });

    $('#drill-run-btn').addEventListener('click', () => {
      const s = getDrillState(curDrillId);
      renderIframePreview($('#drill-preview'), s.files, curDrillPreview, $('#drill-preview-size').value);
    });
    $('#drill-preview-page').addEventListener('change', e => {
      curDrillPreview = e.target.value;
      renderIframePreview($('#drill-preview'), getDrillState(curDrillId).files, curDrillPreview, $('#drill-preview-size').value);
    });
    $('#drill-preview-size').addEventListener('change', () => {
      renderIframePreview($('#drill-preview'), getDrillState(curDrillId).files, curDrillPreview, $('#drill-preview-size').value);
    });
    $('#drill-check-btn').addEventListener('click', () => {
      const d = getDrillObj(curDrillId);
      const s = getDrillState(curDrillId);
      const wasDone = Boolean(s.done);
      s.checkResults = evaluateChecks(d.checks, s.files);
      s.done = s.checkResults.every(r => r.ok);
      renderIframePreview($('#drill-preview'), s.files, curDrillPreview, $('#drill-preview-size').value);
      openDrill(curDrillId);
      renderGamifyBar(true);
      saveDB();
      if (s.done && !wasDone) {
        launchConfetti();
        showToast('ซ่อมเว็บพังสำเร็จครบทุกจุด! รับเพิ่ม 1 ดาว');
      }
    });
    $('#drill-reset-btn').addEventListener('click', () => {
      if (!confirm('รีเซ็ตโจทย์แก้บั๊กชุดนี้กลับไปเป็นเว็บพังเหมือนเดิม?')) return;
      delete profile().drills[curDrillId];
      openDrill(curDrillId);
      renderGamifyBar(false);
    });
  }

  /* ---------------- VIEW 4: MOCK ARENA 180 MIN ---------------- */
  let mockSeconds = 180 * 60;
  let mockInterval = null;

  function fmtHMS(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
  }

  function updateMockClockUI() {
    $('#mock-clock').textContent = fmtHMS(mockSeconds);
    const elapsedMin = (180 * 60 - mockSeconds) / 60;
    let phase = 0;
    const labels = [
      'เฟสที่ 1 (นาที 0–20): อ่านโจทย์ + คัดรูป + วาดผังบนกระดาษ',
      'เฟสที่ 2 (นาที 20–70): ขึ้นโครงครบทุกหน้า + เมนูลิงก์กดได้จริง',
      'เฟสที่ 3 (นาที 70–125): ใส่เนื้อหา + รูปภาพ + แต่งสี/การ์ดให้สวย',
      'เฟสที่ 4 (นาที 125–155): จัด Responsive 3 ขนาด + ฟอร์ม + ตรวจคำผิด',
      'เฟสที่ 5 (นาที 155–180): หยุดแต่งเพิ่ม! อัปโหลด FTP + ตรวจ URL จริง'
    ];
    if (elapsedMin >= 155) phase = 4;
    else if (elapsedMin >= 125) phase = 3;
    else if (elapsedMin >= 70) phase = 2;
    else if (elapsedMin >= 20) phase = 1;
    $('#mock-phase-label').textContent = labels[phase];
    $$('.phase-chip').forEach(ch => ch.classList.toggle('active', Number(ch.dataset.phase) === phase));
  }

  function renderMock() {
    const m = DATA.mocks[curMockId];
    $$('.mock-pick-btn').forEach(b => {
      const on = b.dataset.mock === curMockId;
      b.className = `btn mock-pick-btn ${on ? 'btn-primary' : 'btn-ghost'}`;
    });
    $('#mock-title').textContent = m.title;
    $('#mock-desc').textContent = m.desc;
    $('#mock-requirements').innerHTML = m.requirements.map(r => `<li>${esc(r)}</li>`).join('');
    $('#mock-assets').innerHTML = m.assets.map(a => `<span class="asset-chip">${esc(a)}</span>`).join('');
    $('#mock-raw-content').textContent = m.rawContent;

    const checks = profile().checklist[curMockId] || {};
    const wrap = $('#mock-checklist');
    wrap.innerHTML = DATA.checklist.map((text, i) => `
      <label class="checklist-item">
        <input type="checkbox" data-ci="${i}" ${checks[i] ? 'checked' : ''}>
        <span>${esc(text)}</span>
      </label>
    `).join('');
    wrap.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        profile().checklist[curMockId] ||= {};
        profile().checklist[curMockId][cb.dataset.ci] = cb.checked;
        saveDB();
      });
    });
  }

  function initMocks() {
    $$('.mock-pick-btn').forEach(b => b.addEventListener('click', () => { curMockId = b.dataset.mock; renderMock(); }));
    $('#copy-mock-content-btn').addEventListener('click', async () => {
      const text = DATA.mocks[curMockId].rawContent;
      try { await navigator.clipboard.writeText(text); showToast('คัดลอกข้อความโจทย์แล้ว!'); }
      catch { showToast('คัดลอกไม่สำเร็จ กรุณาลากคลุมแล้วกด Ctrl+C'); }
    });
    $('#mock-start-btn').addEventListener('click', () => {
      if (mockInterval) return;
      mockInterval = setInterval(() => {
        if (mockSeconds > 0) { mockSeconds--; updateMockClockUI(); }
        else { clearInterval(mockInterval); mockInterval = null; showToast('หมดเวลา 180 นาทีแล้ว!'); }
      }, 1000);
    });
    $('#mock-pause-btn').addEventListener('click', () => { clearInterval(mockInterval); mockInterval = null; });
    $('#mock-reset-btn').addEventListener('click', () => {
      clearInterval(mockInterval); mockInterval = null;
      mockSeconds = 180 * 60; updateMockClockUI();
    });
    updateMockClockUI();
  }

  /* ---------------- VIEW 5: TEACHER ROOM ---------------- */
  let rotSeconds = 20 * 60;
  let rotInterval = null;
  let rotTeam = 'TE';

  function updateRotUI() {
    const m = String(Math.floor(rotSeconds / 60)).padStart(2, '0');
    const s = String(rotSeconds % 60).padStart(2, '0');
    $('#rot-clock').textContent = `${m}:${s}`;
    $('#rot-label').textContent = rotTeam === 'TE' ? 'รอบปัจจุบัน: ประกบทีม Text Editor' : 'รอบปัจจุบัน: ประกบทีม Web Editor';
  }

  function renderTeacher() {
    $('#teacher-dashboard').innerHTML = PROFILE_IDS.map(id => {
      const p = db.profiles[id];
      const lDone = DATA.lessons.filter(l => p.lessons[l.id]?.done).length;
      const dDone = DATA.drills.filter(d => p.drills[d.id]?.done).length;
      const stars = calcTotalStars(p);
      const badgeCount = getUnlockedBadges(p).size;
      const lastScore = p.scores.length ? `${p.scores[p.scores.length - 1].total}/100` : '-';
      return `
        <div class="student-card ${p.team}">
          <h4>${esc(p.name)}</h4>
          <div class="student-stat">ดาวสะสม: <strong>★ ${stars}</strong> • เหรียญ: <strong>${badgeCount}/6</strong></div>
          <div class="student-stat">บทเรียน: <strong>${lDone}/${DATA.lessons.length}</strong> ด่าน</div>
          <progress max="${DATA.lessons.length}" value="${lDone}"></progress>
          <div class="student-stat">แก้บั๊ก: <strong>${dDone}/${DATA.drills.length}</strong> ชุด</div>
          <div class="student-stat">คะแนนล่าสุด: <strong>${lastScore}</strong></div>
        </div>
      `;
    }).join('');

    const p = profile();
    const rub = DATA.rubrics[p.team];
    $('#rubric-student-label').textContent = `กำลังให้คะแนน: ${p.name} (${p.team === 'te' ? 'เกณฑ์ Text Editor' : 'เกณฑ์ Web Editor'})`;
    $('#rubric-form').innerHTML = rub.map(r => `
      <label class="rubric-row">
        <span>${esc(r.label)} (เต็ม ${r.max})</span>
        <input type="number" class="rubric-in" data-max="${r.max}" min="0" max="${r.max}" value="0">
      </label>
    `).join('');
    const calc = () => {
      let sum = 0;
      $$('.rubric-in').forEach(inp => {
        const v = Math.max(0, Math.min(Number(inp.dataset.max), Number(inp.value) || 0));
        sum += v;
      });
      $('#rubric-total').textContent = sum;
      return sum;
    };
    $$('.rubric-in').forEach(inp => inp.addEventListener('input', calc));
    calc();

    $('#score-history').innerHTML = p.scores.length
      ? '<strong>ประวัติคะแนน:</strong> ' + p.scores.slice(-5).reverse().map(s => `${s.date}: <b>${s.total}/100</b>`).join(' • ')
      : '<span class="muted">ยังไม่มีประวัติคะแนนของผู้เรียนคนนี้</span>';

    $('#teacher-oral-list').innerHTML = DATA.oralQuestions.map(q => `<li>${esc(q)}</li>`).join('');

    const pinForm = $('#pin-settings-form');
    if (pinForm) {
      const items = [
        ...PROFILE_IDS.map(id => ({ key: id, label: db.profiles[id].name })),
        { key: 'teacher', label: 'รหัสเข้าห้องครู' }
      ];
      pinForm.innerHTML = items.map(it => `
        <label class="pin-field-row">
          <span>${esc(it.label)}</span>
          <input type="text" class="pin-set-in" data-key="${it.key}" maxlength="4" pattern="[0-9]{4}" value="${esc(db.pins[it.key] || DEFAULT_PINS[it.key])}">
        </label>
      `).join('');
    }
    const urlInput = $('#sync-url-input');
    if (urlInput) urlInput.value = getSyncUrl();
  }

  function initTeacher() {
    $('#lock-teacher-btn')?.addEventListener('click', () => {
      unlockedSet.delete('teacher');
      saveUnlocked();
      switchView('basics');
      showToast('ล็อกห้องครูแล้ว — ปลอดภัยพร้อมให้เด็กซ้อมต่อ!');
    });

    $('#save-pins-btn')?.addEventListener('click', async () => {
      const newPins = Object.assign({}, db.pins);
      let bad = false;
      $$('.pin-set-in').forEach(inp => {
        const val = inp.value.trim();
        if (!/^\d{4}$/.test(val)) bad = true;
        else newPins[inp.dataset.key] = val;
      });
      if (bad) { showToast('รหัส PIN ต้องเป็นตัวเลข 4 หลักเท่านั้น'); return; }
      db.pins = newPins;
      saveDB(false);
      if (getSyncUrl()) await pushToCloud(curProfileId, true);
      showToast('บันทึกรหัส PIN ใหม่เรียบร้อย!');
    });

    $('#save-sync-url-btn')?.addEventListener('click', () => {
      const val = ($('#sync-url-input')?.value || '').trim();
      if (val && !/^https:\/\/script\.google\.com\//.test(val)) {
        showToast('กรุณาใส่ลิงก์ที่ขึ้นต้นด้วย https://script.google.com/');
        return;
      }
      db.syncUrl = val;
      saveDB(false);
      setSyncPill(val ? 'syncing' : 'offline', val ? 'พร้อมซิงก์ (กดทดสอบ)' : 'ออฟไลน์ (ในเครื่อง)');
      showToast(val ? 'บันทึกลิงก์ Google Sheets แล้ว!' : 'เปลี่ยนกลับเป็นโหมดออฟไลน์ในเครื่องแล้ว');
    });

    $('#test-sync-btn')?.addEventListener('click', async () => {
      const url = getSyncUrl();
      const msg = $('#sync-test-msg');
      if (!url) { if (msg) msg.textContent = 'กรุณาวาง URL และกดบันทึกก่อนทดสอบ'; return; }
      if (msg) msg.textContent = 'กำลังทดสอบการเชื่อมต่อ...';
      try {
        const sep = url.includes('?') ? '&' : '?';
        const res = await fetch(`${url}${sep}action=ping&t=${Date.now()}`);
        const json = await res.json();
        if (json.ok) {
          setSyncPill('online', 'ซิงก์ออนไลน์แล้ว');
          if (msg) msg.textContent = '✓ เชื่อมต่อ Google Sheets สำเร็จ! พร้อมซิงก์ข้ามเครื่อง';
        } else throw new Error('not ok');
      } catch {
        setSyncPill('offline', 'รอซิงก์ (ไม่มีเน็ต)');
        if (msg) msg.textContent = '✗ เชื่อมต่อไม่ได้ เช็กว่า Deploy เป็น "ทุกคน (Anyone)" แล้วหรือยัง';
      }
    });

    $('#rot-10-btn').addEventListener('click', () => { clearInterval(rotInterval); rotInterval = null; rotSeconds = 10 * 60; updateRotUI(); });
    $('#rot-20-btn').addEventListener('click', () => { clearInterval(rotInterval); rotInterval = null; rotSeconds = 20 * 60; updateRotUI(); });
    $('#rot-switch-btn').addEventListener('click', () => { rotTeam = rotTeam === 'TE' ? 'WE' : 'TE'; updateRotUI(); showToast('สลับทีมดูแลแล้ว!'); });
    $('#rot-start-btn').addEventListener('click', () => {
      if (rotInterval) { clearInterval(rotInterval); rotInterval = null; return; }
      rotInterval = setInterval(() => {
        if (rotSeconds > 0) { rotSeconds--; updateRotUI(); }
        else { clearInterval(rotInterval); rotInterval = null; showToast('หมดรอบแล้ว! สลับไปดูอีกทีม + สลับคีย์บอร์ด'); }
      }, 1000);
    });

    $('#save-score-btn').addEventListener('click', () => {
      let total = 0;
      $$('.rubric-in').forEach(inp => {
        total += Math.max(0, Math.min(Number(inp.dataset.max), Number(inp.value) || 0));
      });
      const date = new Date().toLocaleDateString('th-TH');
      profile().scores.push({ date, total });
      saveDB();
      renderTeacher();
      showToast(`บันทึกคะแนน ${total}/100 ให้ ${profile().name} แล้ว`);
    });

    $('#export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `webcamp-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    $('#import-json-input').addEventListener('change', async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!validDB(parsed)) throw new Error('invalid');
        db = parsed;
        db.pins = Object.assign(clone(DEFAULT_PINS), db.pins || {});
        curProfileId = PROFILE_IDS.includes(db.activeProfile) ? db.activeProfile : 'te1';
        saveDB(false);
        renderProfileControls();
        renderTeacher();
        showToast('นำเข้าความคืบหน้าสำเร็จ!');
      } catch {
        showToast('ไฟล์ .json ไม่ถูกต้อง กรุณาเลือกไฟล์สำรองจากแอพนี้');
      }
      e.target.value = '';
    });

    $('#export-report-btn').addEventListener('click', () => {
      const lines = ['รายงานความคืบหน้า WebCamp (Text Editor & Web Editor)', `วันที่: ${new Date().toLocaleString('th-TH')}`, ''];
      PROFILE_IDS.forEach(id => {
        const p = db.profiles[id];
        const lDone = DATA.lessons.filter(l => p.lessons[l.id]?.done).length;
        const dDone = DATA.drills.filter(d => p.drills[d.id]?.done).length;
        const stars = calcTotalStars(p);
        const badges = getUnlockedBadges(p).size;
        const sc = p.scores.map(s => `${s.date}: ${s.total}/100`).join(', ') || 'ยังไม่มีคะแนน';
        lines.push(`${p.name}`);
        lines.push(`- ดาวสะสม: ${stars} | เหรียญตรา: ${badges}/6`);
        lines.push(`- บทเรียนผ่านแล้ว: ${lDone}/${DATA.lessons.length} ด่าน`);
        lines.push(`- ลานซ่อมเว็บพัง: ${dDone}/${DATA.drills.length} ชุด`);
        lines.push(`- ประวัติคะแนน: ${sc}`);
        lines.push('');
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `webcamp-report-${new Date().toISOString().slice(0, 10)}.txt`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    updateRotUI();
  }

  /* ---------------- BOOT ---------------- */
  $('#sync-now-btn')?.addEventListener('click', async () => {
    if (!getSyncUrl()) {
      showToast('ยังไม่ได้เชื่อม Google Sheets (ตั้งค่าได้ในแท็บ 5. ห้องครู)');
      return;
    }
    await pushToCloud(curProfileId, false);
    await pullFromCloud(false);
  });

  $('#profile-select').addEventListener('change', async e => {
    const targetId = e.target.value;
    if (targetId === curProfileId) return;
    if (!unlockedSet.has(targetId) && !unlockedSet.has('teacher')) {
      const ok = await askPin(
        targetId,
        `ใส่รหัส PIN ของ ${db.profiles[targetId].name}`,
        'กรอกรหัส 4 หลักเพื่อสลับไปยังโปรไฟล์นี้ (ถามครูถ้าจำรหัสไม่ได้)'
      );
      if (!ok) { e.target.value = curProfileId; return; }
    }
    curProfileId = targetId;
    curLessonId = profile().lastLesson || 1;
    saveDB(false);
    renderProfileControls();
    const activeView = $('.nav-tab.active').dataset.view;
    switchView(activeView);
  });

  $('#rename-profile-btn').addEventListener('click', () => {
    const newName = prompt('ตั้งชื่อเล่นนักเรียน (เช่น น้องเอ - TE):', profile().name);
    if (newName && newName.trim()) {
      profile().name = newName.trim().slice(0, 40);
      saveDB();
      renderProfileControls();
      if (!$('#view-teacher').hidden) renderTeacher();
    }
  });

  $$('.nav-tab').forEach(btn => {
    btn.addEventListener('click', async () => {
      const view = btn.dataset.view;
      if (view === 'teacher' && !unlockedSet.has('teacher')) {
        const ok = await askPin(
          'teacher',
          'ใส่รหัสผ่านห้องครู',
          'สำหรับครูผู้คุมซ้อมเท่านั้น (รหัสเริ่มต้น 0000 เปลี่ยนได้ข้างใน)'
        );
        if (!ok) return;
      }
      switchView(view);
    });
  });

  initBasics();
  initLessons();
  initDrills();
  initMocks();
  initTeacher();
  initTrackFeatures();
  renderProfileControls();
  renderLessonList();
  renderDrillList();
  try {
    if (!sessionStorage.getItem(PORTAL_KEY)) openPortal();
    else closePortal();
  } catch { openPortal(); }
  if (getSyncUrl()) pullFromCloud(true);
  else setSyncPill('offline', 'ออฟไลน์ (ในเครื่อง)');
})();
