// ── METES 랜딩페이지 콘텐츠 렌더러 ──
// content/landing.json 을 읽어 페이지를 채웁니다.
// Decap CMS(/admin)나 js/inline-editor.js에서 그 JSON을 편집하면, 여기서 그 값을 그대로 반영합니다.
//
// 모든 데이터 요소에는 data-path 속성을 붙여서, "이 화면 조각 = JSON의 어느 경로"인지
// 표시해둡니다. js/inline-editor.js가 이 속성을 보고 어떤 요소든 편집 가능하게 만듭니다.
// {{h}}강조{{/h}} 문법이나 줄바꿈(\n)이 섞인 항목은 data-format="raw"를 붙여서,
// 편집 모드에서는 그 원본 문법 그대로 보여주고(예쁘게 렌더링하지 않고), 저장 시 그 문법 그대로 씁니다.
//
// content/landing.json을 fetch()로 못 읽어오는 상황(파일을 더블클릭해서 file:// 로 그냥 열었을 때,
// Chrome이 로컬 파일에 대한 fetch를 막아서 실패함 · 오프라인 등)에도 data-path가 항상 붙어있고
// 편집이 계속 되도록, 이 파일 안에 content/landing.json과 "같은 내용"을 그대로 복사해둡니다.
// (fetch에 성공하면 이 값 대신 그 최신 내용을 씀 — 두 값이 벌어지면 이 값도 같이 업데이트할 것)
const FALLBACK_LANDING_DATA = {"layout": {"section_pad": 108, "card_gap": 19, "hero_h": 100}, "hero": {"badge": "Cohort 5 Now Open", "tag": "", "logo_kerning": [-10, 4, -2, -2], "lede": "The destination for leaders who seek to solve global problems.", "cta1_label": "join cohort 5", "cta1_url": "https://forms.gle/stBjG6yQY4jdK1Gd8", "cta2_label": "Get Updates", "cta2_url": "https://metes.stibee.com/", "slides": [{"img": "https://lh3.googleusercontent.com/d/1R29gIoLoX8Zz_dFiVePgF7i0r1GaU32K=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/18WGuaZC8qZf9Jdjigh17z_0x1oHSREzM=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/1aNKWBvs-OimG-Byc-4DKZZAd9gqgLQdA=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1EzssO0frnSpHo151TKboyphNrBaz8Vd8=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1vd3NX3W_8Qttxo185WifRuym9EIlsS8-=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/1GRSDJaCxdRPokkY9xMP1zmL357AhlLdC=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/126LLaA9r2oUDULPJCS9zNuRHSsjXV-yc=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1AuOnavG7_ksb64UzDH4Md3mG5RNoZsnY=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1NnRQHDsg7zcmDbMukEQ0N0odyJSNun0w=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/1TObdes3JtO0HMedlBtATfFXyMi4ddsaH=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1V7Ow_nLjbmPLUHxID4rZms8fK59vBAz4=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1vNY4o3rUxza-eKrpQqHj4cVEvjXkVDFu=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/1VlE4XRWNvzj22h-4ppLWtT_Zlq32AZ5c=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1v9mrU-PGVwcVNh2GD2-gLbjb-A_Zh0ng=w1600", "caption": "METES Forum"}, {"img": "https://lh3.googleusercontent.com/d/1hf1QVqPkgoeZaQIzz18h1bauvzyasXsy=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1-NT2IpDgdsvGtSs64ijI1LlL8fYGmSZn=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1VlE4XRWNvzj22h-4ppLWtT_Zlq32AZ5c=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1tZ8BHDjCExnXWSaTWOqlOmv8h0UNX5br=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1vm7EOEAqVG1HoxgW34H4s0yVaUan6Dx1=w1600", "caption": "METES Core"}, {"img": "https://lh3.googleusercontent.com/d/1xwke08nHHEbls_-m0xi_yJOUx5QH9MGc=w1600", "caption": "METES Core"}]}, "about": {"eyebrow": "About METES", "statement": "창업가, 예비 창업가, 창작자가\n프로젝트로 배우고 {{h}}커뮤니티로 성장{{/h}}합니다.", "desc1": "We dare to challenge.\nWe dare to be challenged.", "desc2": "TEACH LESS, LEARN MORE", "process": ["Problem Finding", "Learning", "Collaboration", "Solving"], "stats": [{"number": "NOW Cohort5-", "label": "Since · 2023", "note": "", "offset_x": 0}, {"number": "300+", "label": "Total Makers", "note": "", "offset_x": 0}, {"number": "250+", "label": "Total Meisters", "note": "", "offset_x": 0}, {"number": "1000+", "label": "Total Participants \n(Makers+Meisters+Geust)", "note": "", "offset_x": 0}], "stats_row_offset_y": 0}, "roadmap": {"eyebrow": "Program · 1-Year Roadmap", "title": "One year,\n{{h}}four{{/h}} blocks.", "lead": "1 Cohort = 4 Learning Block = 총 40주. 각 Block은 10주 동안 진행됩니다.", "badge_status": "Cohort 5 모집 중", "badge_duration": "10 weeks / block", "blocks": [{"key": "LB 01", "start_month": "oct", "end_month": "Dec", "title": "Finding Your Calling", "desc": "문제 인식과 방향 찾기"}, {"key": "LB 02", "start_month": "Jan", "end_month": "Mar", "title": "Hard Skill", "desc": "문제 해결을 위한 필수 역량 탐색"}, {"key": "LB 03", "start_month": "Apr", "end_month": "Jun", "title": "Building Your Startup", "desc": "스타트업 사업계획과 투자 유치"}, {"key": "LB 04", "start_month": "Jul", "end_month": "Sep", "title": "Managing Stakeholders", "desc": "협업과 이해관계자 관리"}]}, "sessions": {"eyebrow": "Weekly Sessions", "title": "Tuesday & {{h}}Friday.{{/h}}", "cards": [{"day": "Every Tuesday", "title": "AI", "desc": "최신 AI 도구를 문제 해결에 적용해보는 실습 중심 워크샵. 프롬프트 설계부터 워크플로 자동화, 컨텐츠 제작 및 바이브 코딩까지 폭넓게 다룹니다.", "tags": ["METES CORE", "커뮤니티"], "stat_number": "", "stat_caption": "", "note": "", "offset_x": 0}, {"day": "Every Tuesday", "title": "Leadership", "desc": "일과 소명, 하드스킬/소프트스킬, 스타트업, 다양한 이해관계자 관리를 위한 소통, 협력 방법 등을 다룹니다. 질문을 통해 나를 찾아가며 차세대 리더로 성장하기 위해 필요한 역량을 다각도로 살펴 봅니다.", "tags": ["METES CORE", "커뮤니티"], "stat_number": "", "stat_caption": "", "note": "", "offset_x": 0}, {"day": "Every Friday", "title": "METES Forum", "desc": "매주 금요일, 지금까지 230명의 마이스터가 함께한 METES Forum. 스타트업 창업가와 다양한 도메인 전문가를 모시고 깊이 있는 질문과 대화를 통해 함께 배우고 성장합니다.", "tags": ["전문가 초청", "사례 공유", "네트워킹"], "stat_number": "", "stat_caption": "", "note": "", "offset_x": 0}], "row_offset_y": 0}, "offer": {"eyebrow": "What we offer", "items": [{"icon": "mentoring", "title": "마이스터와 만남", "desc": "각 분야 도메인 전문가와 실전 창업 \n리더들에게 배우는 원포인트 레슨", "offset_x": 0}, {"icon": "open", "title": "커뮤니티 플랫폼", "desc": "학력, 전공, 경력 제한 없는 \n포용적인 스타트업 성장 커뮤니티", "offset_x": 0}, {"icon": "project", "title": "문제 정의와 해결", "desc": "질문과 자기주도적 학습, 협력을 통해 \n배우고 성장하는 학습 환경", "offset_x": 0}, {"icon": "network", "title": "글로벌 네트워크", "desc": "국내외 전문가, 투자자 연결 및 \n협력 기회 제공", "offset_x": 0}], "row_offset_y": 0}, "members": {"eyebrow": "Members · Since 2023", "title": "People of {{h}}METES.{{/h}}", "desc": "지금까지 METES와 함께한 마이스터, 그리고 메이커들의 이름을 기록합니다.", "note": "", "meisters": ["최희진", "김진석", "이창우", "고승원", "박지혜", "박재형", "이소영", "김수린", "김성훈", "장성호", "박소령", "김정빈", "김정현", "황성재", "권도균", "김승일", "조수빈", "이선민", "김동호", "가종현", "김소희", "권민", "임선영", "이지윤", "최재웅", "영주 닐슨", "윤수영", "크리스토퍼 한", "김호민", "김율희", "고영혁", "강병희", "하용호", "김나이", "송광종", "전진수", "이동수", "한재선", "이미지", "서은아", "이승오", "김지윤", "도영진", "장병탁", "김정태"], "makers": [{"name": "제이콥", "cohorts": "3·4"}, {"name": "리디아", "cohorts": "4"}, {"name": "케이", "cohorts": "4"}, {"name": "박정훈", "cohorts": "4"}, {"name": "조규섭", "cohorts": "3·4"}, {"name": "김태경", "cohorts": "2·3·4"}, {"name": "류승민", "cohorts": "3·4"}, {"name": "김수란", "cohorts": "2·4"}, {"name": "양원재", "cohorts": "4"}, {"name": "신기용", "cohorts": "4"}, {"name": "김준", "cohorts": "4"}, {"name": "최재이", "cohorts": "4"}, {"name": "김민태", "cohorts": "4"}, {"name": "박은혜", "cohorts": "4"}, {"name": "김태훈(릭킴)", "cohorts": "4"}, {"name": "김준현", "cohorts": "3·4"}, {"name": "차현선", "cohorts": "4"}, {"name": "김문정", "cohorts": "4"}, {"name": "장예슬", "cohorts": "4"}, {"name": "김지훈", "cohorts": "4"}, {"name": "강찬하", "cohorts": "4"}, {"name": "유호현", "cohorts": "4"}, {"name": "다니엘", "cohorts": ""}, {"name": "코알티", "cohorts": "4"}, {"name": "백희승", "cohorts": "4"}, {"name": "알렉스", "cohorts": "4"}, {"name": "송인태", "cohorts": "4"}], "moderators": ["Daniel", "Sera", "Arbe", "Suran"]}, "cta": {"badge": "Cohort 5", "title": "Now\nOpen.", "desc": "현재 Cohort 5 모집 중. 결원이 발생하는 경우 Learning Block 중간 합류도 가능합니다.", "bg_image": "https://lh3.googleusercontent.com/d/12hUMTo4RrOGm8g3CfOQrkp2fTga4AZKD=w1600"}, "footer": {"desc": "Startup Growth Community\n성주재단과 함께합니다.", "email": "sera@metes.io", "instagram_url": "https://www.instagram.com/metes.institute/", "youtube_url": "https://youtube.com/@metes.institute?si=4udky5FjMXU4J5QI", "linkedin_url": "", "newsletter_url": "https://metes.stibee.com/", "address": "서울 강남구 언주로 734\nMCM빌딩 1, 2층", "copyright": "© 2026 METES. All rights reserved.", "poweredby": "Powered by the Sungjoo Foundation"}};

// 이름 띠지 4개의 체감 속도를 통일합니다. duration(초)을 전부 똑같이 맞추면
// 글자 수가 많은 띠지가 더 빨라 보이므로, "모더레이터" 띠지의 px/sec을 기준 삼아
// 각 띠지 실제 폭에 비례하게 duration을 다시 계산합니다.
function equalizeMarqueeSpeed() {
  const ids = ['strip-meister-a', 'strip-meister-b', 'strip-maker-a', 'strip-mod'];
  const modTrack = document.getElementById('strip-mod');
  if (!modTrack) return;
  const modDur = parseFloat(getComputedStyle(modTrack).getPropertyValue('--dur')) || 50;
  const modWidth = modTrack.scrollWidth / 2; // 내용이 2배로 복제되어 있으므로 절반이 한 바퀴 거리
  if (!modWidth) return;
  const pxPerSec = modWidth / modDur;
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el || el === modTrack) return;
    const w = el.scrollWidth / 2;
    if (!w) return;
    el.style.setProperty('--dur', (w / pxPerSec).toFixed(2) + 's');
  });
}

// 레이아웃 조절판(섹션 여백/카드 간격/히어로 높이)에서 건드리는 값들을 CSS 변수로 적용
function applyLayoutVars(layout) {
  if (!layout) return;
  const root = document.documentElement.style;
  if (layout.section_pad != null) root.setProperty('--section-pad', layout.section_pad);
  if (layout.card_gap != null) root.setProperty('--card-gap', layout.card_gap);
  if (layout.hero_h != null) root.setProperty('--hero-h', layout.hero_h);
}

function renderLandingContent(data) {
  const $ = (id) => document.getElementById(id);
  const nl2br = (s) => (s || '').replace(/\n/g, '<br>');
  // {{h}}강조{{/h}} 표시를 태그로 바꿔줌. tag는 섹션마다 다름 (h2는 <em>, 문단은 <span class="hl">)
  const hl = (s, tag, cls) => nl2br(s || '')
    .replace(/\{\{h\}\}(.*?)\{\{\/h\}\}/gs, (_, inner) => `<${tag}${cls ? ` class="${cls}"` : ''}>${inner}</${tag}>`)
    .replace(/\{\{b\}\}(.*?)\{\{\/b\}\}/gs, (_, inner) => `<strong>${inner}</strong>`);
  const esc = (s) => (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const setText = (id, v) => { const el = $(id); if (el && v != null) el.textContent = v; };
  const setHTML = (id, v) => { const el = $(id); if (el && v != null) el.innerHTML = v; };
  const setHref = (id, v) => { const el = $(id); if (el && v != null) el.setAttribute('href', v); };
  // {{h}}..{{/h}} 나 줄바꿈(\n)이 섞인 필드: 평소엔 예쁘게(hl) 렌더링하고,
  // data-path/data-format="raw"만 표시해둬서 편집 모드 진입 시 원본 문법으로 바꿔 보여주게 함
  const setRaw = (id, path, v, tag, cls) => {
    const el = $(id); if (!el || v == null) return;
    el.innerHTML = hl(v, tag || 'span', cls);
    el.setAttribute('data-path', path);
    el.setAttribute('data-format', 'raw');
  };
  const markPath = (id, path) => { const el = $(id); if (el) el.setAttribute('data-path', path); };

  applyLayoutVars(data.layout);

  const ICONS = {
    mentoring: '<svg viewBox="0 0 64 64" fill="none" stroke="#141414" stroke-width="2"><circle cx="24" cy="32" r="16"/><circle cx="40" cy="32" r="16"/><circle cx="32" cy="32" r="4" fill="#ff4d1f" stroke="none"/></svg>',
    open: '<svg viewBox="0 0 64 64" fill="none" stroke="#141414" stroke-width="2"><path d="M8 48 A24 24 0 0 1 56 48"/><path d="M16 48 A16 16 0 0 1 48 48"/><path d="M24 48 A8 8 0 0 1 40 48"/><rect x="8" y="48" width="48" height="2" fill="#ff4d1f" stroke="none"/></svg>',
    project: '<svg viewBox="0 0 64 64" fill="none" stroke="#141414" stroke-width="2"><rect x="10" y="10" width="20" height="20"/><rect x="34" y="10" width="20" height="20"/><rect x="10" y="34" width="20" height="20"/><rect x="34" y="34" width="20" height="20" fill="#ff4d1f" stroke="none"/></svg>',
    network: '<svg viewBox="0 0 64 64" fill="none" stroke="#141414" stroke-width="2"><circle cx="12" cy="20" r="5"/><circle cx="52" cy="16" r="5"/><circle cx="20" cy="50" r="5"/><circle cx="48" cy="46" r="5"/><circle cx="34" cy="32" r="6" fill="#ff4d1f" stroke="none"/><path d="M16 23l14 7M47 19L39 28M24 47l6-9M43 43l-6-7"/></svg>',
  };

  // ── Hero ──
  if (data.hero) {
    const h = data.hero;
    setText('hero-badge', h.badge); markPath('hero-badge', 'hero.badge');
    setText('hero-tag', h.tag); markPath('hero-tag', 'hero.tag');
    // 비워두면 그 자리에 빈 줄이 남지 않도록 완전히 숨김 (flex gap 때문에 빈칸이 남는 걸 방지)
    const tagEl = $('hero-tag'); if (tagEl) tagEl.style.display = (h.tag && h.tag.trim()) ? '' : 'none';
    setRaw('hero-lede', 'hero.lede', h.lede, 'span');
    // cta1(Interest Form)은 안에 화살표 아이콘(<span class="arrow">)이 같이 들어있어서
    // 통째로 contenteditable로 두면 실수로 화살표까지 지워질 수 있어 라벨만 별도 span으로 감싸 편집 가능하게 함
    const c1 = $('hero-cta1'), c2 = $('hero-cta2');
    if (c1) {
      const label = c1.querySelector('.btn-label');
      if (label) { label.textContent = h.cta1_label || ''; label.setAttribute('data-path', 'hero.cta1_label'); }
      c1.setAttribute('href', h.cta1_url || '#'); c1.setAttribute('data-href-path', 'hero.cta1_url');
    }
    // 상단 내비게이션의 "Join Cohort 5" 버튼도 같은 주소를 씀 (예전엔 연결 안 된 채 방치돼 있었음)
    const navCta = $('nav-cta');
    if (navCta) { navCta.setAttribute('href', h.cta1_url || '#'); navCta.setAttribute('data-href-path', 'hero.cta1_url'); }
    if (c2) {
      const label = c2.querySelector('.btn-label');
      if (label) { label.textContent = h.cta2_label || ''; label.setAttribute('data-path', 'hero.cta2_label'); }
      c2.setAttribute('href', h.cta2_url || '#'); c2.setAttribute('data-href-path', 'hero.cta2_url');
    }
    if (Array.isArray(h.slides) && h.slides.length) {
      const wrap = $('hero-slides');
      if (wrap) {
        wrap.innerHTML = h.slides.map((s, i) =>
          `<div class="hero-slide${i === 0 ? ' active' : ''}" data-caption="${(s.caption || '').replace(/"/g, '&quot;')}" data-bg-path="hero.slides.${i}.img" style="background-image:url('${s.img}')"></div>`
        ).join('');
        const slides = [...wrap.querySelectorAll('.hero-slide')];
        const dots = $('hero-dots');
        const cap = $('hero-caption');
        if (dots) dots.innerHTML = slides.map((_, i) => `<span${i === 0 ? ' class="active"' : ''}></span>`).join('');
        const dotEls = dots ? [...dots.children] : [];
        let i = 0;
        if (cap && slides[0]) cap.textContent = slides[0].dataset.caption;
        const go = (n) => {
          if (!slides.length) return;
          slides[i].classList.remove('active'); if (dotEls[i]) dotEls[i].classList.remove('active');
          i = (n + slides.length) % slides.length;
          slides[i].classList.add('active'); if (dotEls[i]) dotEls[i].classList.add('active');
          if (cap) cap.textContent = slides[i].dataset.caption;
        };
                const restartRotation = () => {
          clearInterval(window.__heroRotationTimer);
          window.__heroRotationTimer = setInterval(() => go(i + 1), 5000);
        };

        dotEls.forEach((dot, index) => {
          dot.setAttribute('role', 'button');
          dot.setAttribute('tabindex', '0');
          dot.setAttribute('aria-label', `슬라이드 ${index + 1}`);

          const selectSlide = () => {
            go(index);
            restartRotation();
          };

          dot.addEventListener('click', selectSlide);
          dot.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              selectSlide();
            }
          });
        });

        restartRotation();
      }
    }
  }

  // ── About ──
  if (data.about) {
    const a = data.about;
    setText('about-eyebrow', a.eyebrow); markPath('about-eyebrow', 'about.eyebrow');
    setRaw('about-statement', 'about.statement', a.statement, 'span', 'hl');
    const descWrap = $('about-desc');
    if (descWrap) {
      descWrap.innerHTML = `<p data-path="about.desc1" data-format="raw">${hl(a.desc1 || '', 'span')}</p><p class="desc2-strong" data-path="about.desc2" data-format="raw">${hl(a.desc2 || '', 'span')}</p>`;
    }
    const statsWrap = $('about-stats');
    if (statsWrap && Array.isArray(a.stats)) {
      statsWrap.innerHTML = a.stats.map((s, i) => {
        const note = s.note ? ` <span style="opacity:.6" data-path="about.stats.${i}.note">(${s.note})</span>` : `<span style="display:none" data-path="about.stats.${i}.note"></span>`;
        return `<div class="stat" data-nudge-x-path="about.stats.${i}.offset_x" style="--nudge-x:${s.offset_x || 0}px"><b data-path="about.stats.${i}.number" data-format="raw">${hl(s.number, 'span')}</b><span><span data-path="about.stats.${i}.label">${s.label || ''}</span> ${note}</span></div>`;
      }).join('');
      statsWrap.setAttribute('data-nudge-y-path', 'about.stats_row_offset_y');
      statsWrap.style.transform = `translateY(${a.stats_row_offset_y || 0}px)`;
    }
    const processWrap = $('about-process');
    if (processWrap && Array.isArray(a.process)) {
      processWrap.innerHTML = a.process.map((step, i) => {
        const arrow = i > 0 ? `<span class="process-arrow">→</span>` : '';
        return `${arrow}<span data-path="about.process.${i}">${esc(step)}</span>`;
      }).join('');
    }
  }

  // ── Roadmap ──
  if (data.roadmap) {
    const r = data.roadmap;
    setText('roadmap-eyebrow', r.eyebrow); markPath('roadmap-eyebrow', 'roadmap.eyebrow');
    setRaw('roadmap-title', 'roadmap.title', r.title, 'em');
    setText('roadmap-lead', r.lead); markPath('roadmap-lead', 'roadmap.lead');
    setText('roadmap-badge-status', r.badge_status); markPath('roadmap-badge-status', 'roadmap.badge_status');
    setText('roadmap-badge-duration', r.badge_duration); markPath('roadmap-badge-duration', 'roadmap.badge_duration');
    const blocksWrap = $('roadmap-blocks');
    if (blocksWrap && Array.isArray(r.blocks)) {
      blocksWrap.innerHTML = r.blocks.map((b, i) => `
        <div class="block">
          <span class="num" data-path="roadmap.blocks.${i}.key">${b.key || ''}</span><span class="months"><span data-path="roadmap.blocks.${i}.start_month">${b.start_month || ''}</span> – <span data-path="roadmap.blocks.${i}.end_month">${b.end_month || ''}</span></span>
          <h3 data-path="roadmap.blocks.${i}.title">${b.title || ''}</h3>
          <p data-path="roadmap.blocks.${i}.desc">${b.desc || ''}</p>
        </div>`).join('');
    }
  }

  // ── Sessions ──
  if (data.sessions) {
    const s = data.sessions;
    setText('sessions-eyebrow', s.eyebrow); markPath('sessions-eyebrow', 'sessions.eyebrow');
    setRaw('sessions-title', 'sessions.title', s.title, 'em');
    const grid = $('sessions-grid');
    if (grid && Array.isArray(s.cards)) {
      grid.innerHTML = s.cards.map((card, ci) => {
        const isAccent = ci === s.cards.length - 1;
        const shape = isAccent ? '<div class="shape shape-grid"></div>' : '<div class="shape shape-rings"></div>';
        const note = card.note ? ` <span style="opacity:.6" data-path="sessions.cards.${ci}.note">(${card.note})</span>` : `<span style="display:none" data-path="sessions.cards.${ci}.note"></span>`;
        const tags = (card.tags || []).map((t, ti) => `<li data-path="sessions.cards.${ci}.tags.${ti}">${t}</li>`).join('');

        let body;
        if (Array.isArray(card.subsessions) && card.subsessions.length) {
          // 세션 하나에 시간대가 다른 소주제 여러 개가 들어가는 경우 (예: 화요일 AI/Leadership)
          body = `
          <div class="sub-sessions">
            ${card.subsessions.map((sub, si) => `
            <div class="sub-session">
              <h4 data-path="sessions.cards.${ci}.subsessions.${si}.name">${sub.name || ''}</h4>
              <span class="sub-time" data-path="sessions.cards.${ci}.subsessions.${si}.time">${sub.time || ''}</span>
              <p data-path="sessions.cards.${ci}.subsessions.${si}.desc">${sub.desc || ''}</p>
            </div>`).join('')}
          </div>`;
        } else {
          const hasStat = !!(card.stat_number || card.stat_caption);
          const statRow = `
            <div class="stat-row"${hasStat ? '' : ' style="display:none"'}>
              <span class="big" data-path="sessions.cards.${ci}.stat_number">${card.stat_number || ''}</span>
              <span class="stat-cap"><span data-path="sessions.cards.${ci}.stat_caption">${card.stat_caption || ''}</span>${note}</span>
            </div>`;
          body = `
            <div class="card-head">
              <h3 data-path="sessions.cards.${ci}.title" data-format="raw">${hl(card.title, 'span')}</h3>
            </div>
            ${statRow}
            <p data-path="sessions.cards.${ci}.desc">${card.desc || ''}</p>`;
        }

        return `
        <div class="card ${isAccent ? 'card-accent' : 'card-light'} reveal" data-nudge-x-path="sessions.cards.${ci}.offset_x" style="--nudge-x:${card.offset_x || 0}px">
          ${shape}
          <div>
            <span class="eyebrow" data-path="sessions.cards.${ci}.day">${card.day || ''}</span>
            ${body}
          </div>
          <div class="stat-panel">
            <ul class="tags">${tags}</ul>
          </div>
        </div>`;
      }).join('');
      grid.setAttribute('data-nudge-y-path', 'sessions.row_offset_y');
      grid.style.transform = `translateY(${s.row_offset_y || 0}px)`;
      grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    }
  }

  // ── Offer ──
  if (data.offer) {
    const o = data.offer;
    setText('offer-eyebrow', o.eyebrow); markPath('offer-eyebrow', 'offer.eyebrow');
    const grid = $('offer-grid');
    if (grid && Array.isArray(o.items)) {
      grid.innerHTML = o.items.map((it, i) => `
        <div class="offer-item" data-nudge-x-path="offer.items.${i}.offset_x" style="--nudge-x:${it.offset_x || 0}px">
          ${ICONS[it.icon] || ''}
          <h4 data-path="offer.items.${i}.title">${it.title || ''}</h4><p data-path="offer.items.${i}.desc">${it.desc || ''}</p>
        </div>`).join('');
      grid.setAttribute('data-nudge-y-path', 'offer.row_offset_y');
      grid.style.transform = `translateY(${o.row_offset_y || 0}px)`;
    }
  }

  // ── Members ──
  if (data.members) {
    const m = data.members;
    setText('members-eyebrow', m.eyebrow); markPath('members-eyebrow', 'members.eyebrow');
    setRaw('members-title', 'members.title', m.title, 'em');
    setText('members-desc', m.desc); markPath('members-desc', 'members.desc');
    setText('members-note', m.note); markPath('members-note', 'members.note');
    const noteEl = $('members-note');
    if (noteEl) noteEl.style.display = m.note ? '' : 'none';

    // 이름 롤링 띠지는 애니메이션 때문에 내용이 통째로 2배 복제되어 흐릅니다.
    // (마우스를 올리면 멈추는 그 효과) 그래서 이 부분은 한 글자씩 화면에서 바로 고치는 게 아니라
    // 아래 "전체 JSON 편집" 칸에서 이름을 추가/삭제/수정하도록 안내만 남겨둡니다.
    const nameEl = (n, s) => `<span class="name">${n}${s ? `<small>${s}</small>` : ''}</span>`;
    const meisters = m.meisters || [];
    const makers = m.makers || [];
    const moderators = m.moderators || [];
    const half = Math.ceil(meisters.length / 2);
    setHTML('strip-meister-a', meisters.slice(0, half).map(n => nameEl(n)).join(''));
    setHTML('strip-meister-b', meisters.slice(half).map(n => nameEl(n)).join(''));
    setHTML('strip-maker-a', makers.map(mk => nameEl(mk.name, mk.cohorts ? 'C' + mk.cohorts : '')).join(''));
    setHTML('strip-mod', moderators.concat(moderators, moderators).map(n => nameEl(n, 'Moderator')).join(''));
    document.querySelectorAll('[data-dup]').forEach(t => { if (!t.dataset.duped) { t.innerHTML += t.innerHTML; t.dataset.duped = '1'; } });
    equalizeMarqueeSpeed();
  }

  // ── CTA ──
  if (data.cta) {
    const c = data.cta;
    setText('cta-badge', c.badge); markPath('cta-badge', 'cta.badge');
    setRaw('cta-title', 'cta.title', c.title, 'span');
    setText('cta-desc', c.desc); markPath('cta-desc', 'cta.desc');
    const ctaBg = $('cta-bg');
    if (ctaBg) {
      if (c.bg_image) ctaBg.style.backgroundImage = `url('${c.bg_image}')`;
      ctaBg.setAttribute('data-bg-path', 'cta.bg_image');
    }
  }
  if (data.hero) {
    // Hero의 버튼과 같은 값을 그대로 보여주는 하단 CTA 버튼 (같은 필드를 공유)
    const c1 = $('cta-cta1'), c2 = $('cta-cta2');
    if (c1) {
      const label = c1.querySelector('.btn-label');
      if (label) { label.textContent = data.hero.cta1_label || ''; label.setAttribute('data-path', 'hero.cta1_label'); }
      c1.setAttribute('href', data.hero.cta1_url || '#'); c1.setAttribute('data-href-path', 'hero.cta1_url');
    }
    if (c2) {
      const label = c2.querySelector('.btn-label');
      if (label) { label.textContent = data.hero.cta2_label || ''; label.setAttribute('data-path', 'hero.cta2_label'); }
      c2.setAttribute('href', data.hero.cta2_url || '#'); c2.setAttribute('data-href-path', 'hero.cta2_url');
    }
  }

  // ── Footer ──
  if (data.footer) {
    const f = data.footer;
    setRaw('footer-desc', 'footer.desc', f.desc, 'span');
    // 이메일 링크는 별도 주소 필드가 없고, 왼쪽 글자(footer.email) 자체가 곧 mailto: 주소라
    // 텍스트만 편집 가능하게 함 (data-href-path 없음 — 클릭해도 팝업 안 뜨고 메일 앱만 안 열림)
    setText('footer-email', f.email); markPath('footer-email', 'footer.email');
    setHref('footer-email', f.email ? 'mailto:' + f.email : null);
    setHref('footer-instagram', f.instagram_url); $('footer-instagram') && $('footer-instagram').setAttribute('data-href-path', 'footer.instagram_url');
    setHref('footer-newsletter', f.newsletter_url); $('footer-newsletter') && $('footer-newsletter').setAttribute('data-href-path', 'footer.newsletter_url');
    setHref('footer-youtube', f.youtube_url || '#'); $('footer-youtube') && $('footer-youtube').setAttribute('data-href-path', 'footer.youtube_url');
    setHref('footer-linkedin', f.linkedin_url || '#'); $('footer-linkedin') && $('footer-linkedin').setAttribute('data-href-path', 'footer.linkedin_url');
    setRaw('footer-address', 'footer.address', f.address, 'span');
    setText('footer-copyright', f.copyright); markPath('footer-copyright', 'footer.copyright');
    setText('footer-poweredby', f.poweredby); markPath('footer-poweredby', 'footer.poweredby');
  }
}

// 새로 만든 .reveal 요소(세션 카드)는 초기 로드 시 관찰자가 못 보므로 이 스크립트 전용 관찰자를 둠
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } }),
  { threshold: .15 }
);

(async function () {
  let data;
  try {
    const res = await fetch('content/landing.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('content fetch failed: ' + res.status);
    data = await res.json();
  } catch (err) {
    console.warn('[landing-render] content/landing.json을 못 불러와서(로컬 파일로 직접 열었거나 오프라인) 스크립트에 내장된 값을 씁니다.', err);
    data = FALLBACK_LANDING_DATA;
  }
  window.__landingData = data;
  renderLandingContent(data);
  // 저장된 로고 간격 값을 확실히 반영 (fonts.ready/load 타이밍과 fetch 완료 시점이
  // 엇갈릴 수 있어서, 데이터가 도착한 시점에 한 번 더 명시적으로 호출)
  if (typeof equalizeHeroLogoSpacing === 'function' && data.hero) {
    equalizeHeroLogoSpacing(data.hero.logo_kerning);
  }
  // 폰트가 늦게 로드되면 이름 띠지 글자 폭이 바뀌어 속도 계산이 틀어지므로 재계산
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => equalizeMarqueeSpeed());
  }
  let __marqueeResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(__marqueeResizeTimer);
    __marqueeResizeTimer = setTimeout(() => equalizeMarqueeSpeed(), 150);
  });
  document.dispatchEvent(new CustomEvent('landing-content-ready', { detail: data }));
})();
