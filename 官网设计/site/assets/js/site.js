/* =========================================================
   FindU.ai — site.js
   一个 rAF、一个滚动真值；所有场景只读 S，不自己计时。
   ========================================================= */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- 全局状态：滚动被指数阻尼追 ---------- */
  const S = { y: scrollY, sy: scrollY, v: 0, t: 0, px: 0, py: 0, vw: innerWidth, vh: innerHeight };
  let heroSplit = null;
  const dpr = Math.min(devicePixelRatio || 1, 2);

  /* ---------- 导航：滚过一屏就落底 ---------- */
  const nav = document.querySelector('.nav');
  const navSolid = () => nav && nav.classList.toggle('solid', scrollY > 24);

  /* ---------- 章节导航：走过去，而不是跳过去 ---------- */
  const chaptersBox = document.querySelector('.chapters');
  const sections = [...document.querySelectorAll('main section[data-title]')];
  let chapterBtns = [];
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  if (chaptersBox && sections.length){
    chaptersBox.innerHTML = sections.map((s, i) =>
      `<button data-i="${i}" aria-label="${s.dataset.title}">
         <span class="bar"></span>
         <span class="t">${String(i + 1).padStart(2, '0')}</span>
       </button>`).join('');
    chapterBtns = [...chaptersBox.querySelectorAll('button')];
    chapterBtns.forEach(b => b.addEventListener('click', () => jumpTo(sections[+b.dataset.i])));
  }

  /* 全站锚点：走过去，而不是跳过去 */
  document.querySelectorAll('a[href^="#"]').forEach(a =>
    a.addEventListener('click', e => {
      const t = document.querySelector(a.hash);
      if (!t) return;
      e.preventDefault();
      jumpTo(t);
    }));

  /* 从"这一段开头"补间到"这一段结尾" */
  let tween = null;
  function tweenScroll(to, dur){
    if (reduce){ window.scrollTo(0, to); return; }
    tween = { from: scrollY, to, t0: performance.now(), dur };
  }

  /* 章节定位：精准落到该节的标题，避开固定导航 */
  function jumpTo(s){
    if (!s) return;
    if (s.id === 'top'){ tweenScroll(0, 800); return; }
    const navH = nav ? nav.offsetHeight : 0;
    const pad = parseFloat(getComputedStyle(s).paddingTop) || 0;
    const to = Math.max(0, s.offsetTop + pad - navH - 16);
    tweenScroll(to, 900);
  }

  /* ---------- 折页转场 ---------- */
  let switching = false;
  function switchTrack(t){
    if (switching || t === root.dataset.track) return;
    if (reduce){ root.dataset.track = t; return; }
    switching = true;
    const overlay = document.createElement('div');
    overlay.className = 'fold-overlay';
    overlay.style.background = t === 'deep' ? 'var(--blue)' : '#fff';
    const edge = document.createElement('div');
    edge.className = 'edge';
    overlay.appendChild(edge);
    document.body.appendChild(overlay);

    const sweep = [
      { clipPath:'polygon(100% 0,220% 0,240% 100%,120% 100%)' },
      { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)', offset:.45 },
      { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)', offset:.55 },
      { clipPath:'polygon(-230% 0,-110% 0,-90% 100%,-210% 100%)' }
    ];
    const a = overlay.animate(sweep, { duration:660, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
    edge.animate([{left:'120%'},{left:'10%',offset:.45},{left:'10%',offset:.55},{left:'-210%'}],
      { duration:660, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });

    setTimeout(() => {
      root.dataset.track = t;
      const url = new URL(location.href);
      url.searchParams.set('track', t);
      history.replaceState(null, '', url);
      document.querySelectorAll('[data-switch]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.switch === t)));
    }, 300);
    a.onfinish = () => { overlay.remove(); switching = false; };
    setTimeout(() => { if (overlay.isConnected){ overlay.remove(); switching = false; } }, 1200);
  }
  document.querySelectorAll('[data-switch]').forEach(b =>
    b.addEventListener('click', () => switchTrack(b.dataset.switch)));

  /* ---------- 开屏：供给日志 + 折纸揭开（仅首访） ---------- */
  function revealHero(){
    if (heroSplit) requestAnimationFrame(() => heroSplit.classList.add('in'));
  }
  function boot(){
    if (reduce || sessionStorage.getItem('fu-boot')){ revealHero(); return; }
    sessionStorage.setItem('fu-boot', '1');
    const ov = document.createElement('div');
    ov.className = 'boot';
    ov.innerHTML = `
      <div class="boot-panel l"></div><div class="boot-panel r"></div>
      <div class="boot-center">
        <div class="boot-log">
          <div>PARSING 100,000+ PROFILES</div>
          <div>INTERVIEW TREE · READY</div>
          <div>MATCH ENGINE · OK</div>
        </div>
        <div class="boot-bar"><i></i></div>
        <span class="boot-brand">FINDU.AI — TALENT SUPPLY</span>
      </div>`;
    document.body.appendChild(ov);
    root.classList.add('no-anim');
    const bar = ov.querySelector('.boot-bar i');
    bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
      { duration:980, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
    [...ov.querySelectorAll('.boot-log div')].forEach((l, i) =>
      setTimeout(() => l.classList.add('show'), 140 + i * 250));
    setTimeout(() => {
      ov.classList.add('open');
      root.classList.remove('no-anim');
      /* 首访时 hero 内容在遮罩下提前入过场，重播一遍 */
      document.querySelectorAll('.hero-in .mask.in, .hero-in .rv.in').forEach(el => {
        el.classList.remove('in');
        void el.offsetWidth;
        el.classList.add('in');
      });
      revealHero();
      setTimeout(() => ov.remove(), 950);
    }, 1080);
  }

  /* ---------- 页面折页转场：出半场 → 导航 → 入半场 ---------- */
  function foldCover(track, done){
    const ov = document.createElement('div');
    ov.className = 'fold-overlay';
    ov.style.pointerEvents = 'all';
    ov.style.background = track === 'deep' ? 'var(--blue)' : '#fff';
    const edge = document.createElement('div');
    edge.className = 'edge';
    ov.appendChild(edge);
    document.body.appendChild(ov);
    ov.animate([
      { clipPath:'polygon(120% 0,240% 0,260% 100%,140% 100%)' },
      { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)' }
    ], { duration:560, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
    edge.animate([{ left:'120%' }, { left:'10%' }],
      { duration:560, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
    setTimeout(done, 470);
  }
  function arrive(){
    const t = sessionStorage.getItem('fu-arrive');
    sessionStorage.removeItem('fu-arrive');
    if (!t || reduce) return;
    const ov = document.createElement('div');
    ov.className = 'fold-overlay';
    ov.style.pointerEvents = 'all';
    ov.style.background = t === 'deep' ? 'var(--blue)' : '#fff';
    ov.style.clipPath = 'polygon(-10% 0,110% 0,130% 100%,10% 100%)';
    const edge = document.createElement('div');
    edge.className = 'edge';
    edge.style.left = '10%';
    ov.appendChild(edge);
    document.body.appendChild(ov);
    setTimeout(() => {
      ov.animate([
        { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)' },
        { clipPath:'polygon(-230% 0,-110% 0,-90% 100%,-210% 100%)' }
      ], { duration:640, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
      edge.animate([{ left:'10%' }, { left:'-210%' }],
        { duration:640, easing:'cubic-bezier(.65,0,.35,1)', fill:'forwards' });
      setTimeout(() => ov.remove(), 700);
    }, 120);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.dataset.switch) return;
    let url;
    try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (!/\.html?$/.test(url.pathname)) return;
    e.preventDefault();
    if (reduce){ location.href = a.href; return; }
    if (switching) return;
    switching = true;
    const q = url.searchParams.get('track');
    const track = (q === 'deep' || q === 'light') ? q : root.dataset.track;
    sessionStorage.setItem('fu-arrive', track);
    foldCover(track, () => { location.href = a.href; });
  });
  arrive();
  boot();

  /* ---------- 业务翻页：封面 → 详情，蓝白折页跟随目标面 ---------- */
  (() => {
    const book = document.querySelector('[data-book]');
    if (!book) return;
    const views = [...book.querySelectorAll('.view')];
    const wipe = book.querySelector('.book-wipe');
    const nameOf = v => v.dataset.view || v.dataset.open;
    let cur = 'cover', busy = false;
    function show(name){
      views.forEach(v => v.classList.toggle('on', nameOf(v) === name));
    }
    function go(name){
      if (busy || name === cur || !views.some(v => nameOf(v) === name)) return;
      const target = views.find(v => nameOf(v) === name);
      if (reduce || !wipe){ show(name); cur = name; return; }
      busy = true;
      /* 折页颜色 = 目标面的配色：进蓝领/从蓝领回封面用蓝，其余用白 */
      wipe.style.background = (name === 'deep' || (cur === 'deep' && name === 'cover'))
        ? 'var(--blue)' : '#fff';
      const E = 'cubic-bezier(.65,0,.35,1)';
      wipe.animate([
        { clipPath:'polygon(120% 0,240% 0,260% 100%,140% 100%)' },
        { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)' }
      ], { duration:420, easing:E, fill:'forwards' });
      setTimeout(() => {
        show(name); cur = name;
        const out = wipe.animate([
          { clipPath:'polygon(-10% 0,110% 0,130% 100%,10% 100%)' },
          { clipPath:'polygon(-230% 0,-110% 0,-90% 100%,-210% 100%)' }
        ], { duration:460, easing:E, fill:'forwards' });
        out.onfinish = () => { wipe.getAnimations().forEach(a => a.cancel()); busy = false; };
      }, 400);
    }
    book.addEventListener('click', e => {
      const t = e.target.closest('[data-open]');
      if (!t) return;
      e.preventDefault();
      go(t.dataset.open);
    });
  })();

  /* ---------- 数字 ---------- */
  const fmt = n => n.toLocaleString('en-US');
  function countUp(el){
    const target = parseFloat(el.dataset.to) || 0;
    const suffix = el.dataset.suffix || '';
    if (reduce){ el.textContent = fmt(target) + suffix; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = now => {
      const k = clamp01((now - t0) / dur);
      const e = 1 - Math.pow(2, -10 * k);
      el.textContent = fmt(Math.round(target * e)) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- 入场 ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-to]').forEach(countUp);
    io.unobserve(e.target);
  }), { threshold:.22, rootMargin:'0px 0px -8% 0px' });

  /* 遮罩揭示：包一层内层 span，外层裁切内层上滑 */
  document.querySelectorAll('.mask').forEach(el => {
    const inner = document.createElement('span');
    inner.className = 'mr-in';
    [...el.childNodes].forEach(node => inner.appendChild(node));
    el.textContent = '';
    el.appendChild(inner);
  });
  document.querySelectorAll('.rv,.mask,.split,[data-count-block]').forEach(el => io.observe(el));

  /* 数字单独兜底 */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting){ countUp(e.target); cio.unobserve(e.target); }
  }), { threshold:.6 });
  document.querySelectorAll('[data-to]').forEach(el => cio.observe(el));

  /* ---------- 首屏大字：逐字（保留换行） ---------- */
  document.querySelectorAll('.split').forEach(el => {
    const frag = document.createDocumentFragment();
    let i = 0;
    [...el.childNodes].forEach(node => {
      if (node.nodeType === 1 && node.tagName === 'BR'){ frag.appendChild(document.createElement('br')); return; }
      const text = node.textContent;
      [...text].forEach(ch => {
        if (ch === '\n'){ frag.appendChild(document.createElement('br')); return; }
        const sp = document.createElement('span');
        sp.textContent = ch === ' ' ? '\u00A0' : ch;
        sp.style.transitionDelay = (i++ * 34) + 'ms';
        frag.appendChild(sp);
      });
    });
    el.textContent = '';
    el.appendChild(frag);
    if (el.closest('.hero')) heroSplit = el;
  });

  /* ---------- 画布：折叠的双面（首屏） ---------- */
  function ribbon(canvas){
    const ctx = canvas.getContext('2d');
    const deep = canvas.dataset.ribbon === 'deep';
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener('resize', resize);

    // 两个面的填充与描边，全部取自品牌色
    const faces = deep ? [
      { fill:'rgba(11,62,201,.95)', line:'rgba(200,218,255,.38)', dot:'#fff' },
      { fill:'rgba(233,240,255,.94)', line:'rgba(255,255,255,.55)', dot:'#0B3EC9' }
    ] : [
      { fill:'#0057FF', line:'rgba(255,255,255,.35)', dot:'#FFFFFF' },
      { fill:'#E9F0FF', line:'#C8DAFF', dot:'#0B3EC9' }
    ];

    /* 一个平面：以折痕为轴翻折，逐点做透视投影 */
    function plane(cx, cy, halfW, halfH, ang, dir, face){
      const f = 1500, seg = 18;
      const pts = [];
      for (let i = 0; i <= seg; i++){
        const t = i / seg;
        const x = cx + dir * t * halfW * Math.cos(ang);
        const z = -t * halfW * Math.sin(ang);
        const s = f / (f + Math.abs(z));
        pts.push([x, halfH * s]);
      }
      ctx.beginPath();
      pts.forEach(([x, hh], i) => i ? ctx.lineTo(x, cy - hh) : ctx.moveTo(x, cy - hh));
      for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0], cy + pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = face.fill;
      ctx.fill();
      ctx.strokeStyle = face.line;
      ctx.lineWidth = 1;
      ctx.stroke();
      // 纸的竖向纹理：等距细线，不叠半透明面
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = face.line;
      ctx.globalAlpha = .5;
      for (let i = 1; i < seg; i += 2){
        const [x, hh] = pts[i];
        ctx.beginPath();
        ctx.moveTo(x, cy - hh);
        ctx.lineTo(x, cy + hh);
        ctx.stroke();
      }
      ctx.restore();
      return pts;
    }

    return {
      draw(){
        if (!w) return;
        const p = clamp01(S.sy / (S.vh * 1.15));
        const base = parseFloat(canvas.dataset.ribbonAngle || '0.46');
        const ang = (1 - p) * base + 0.05 + S.px * 0.04;
        const cx = w * 0.76 + S.px * 10;
        const cy = h * 0.48 + S.py * 8 - p * h * 0.05;
        const halfW = Math.min(w < 700 ? w * 0.30 : w * 0.17, h * 0.26, 360);
        const halfH = Math.min(halfW * 1.28, h * 0.36);

        ctx.clearRect(0, 0, w, h);
        const a = plane(cx, cy, halfW, halfH, ang * 1.22, -1, faces[1]);
        const b = plane(cx, cy, halfW, halfH, ang, 1, faces[0]);

        // 折痕
        ctx.beginPath();
        ctx.moveTo(cx, cy - halfH * 0.98);
        ctx.lineTo(cx, cy + halfH * 0.98);
        ctx.strokeStyle = deep ? 'rgba(255,255,255,.7)' : 'rgba(11,62,201,.45)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 两个点：折叠时靠近
        const gap = halfW * Math.cos(ang) * 0.82;
        const r = 4.5;
        ctx.fillStyle = faces[1].dot;
        ctx.beginPath(); ctx.arc(cx - gap, cy, r, 0, 7); ctx.fill();
        ctx.fillStyle = faces[0].dot;
        ctx.beginPath(); ctx.arc(cx + gap, cy, r, 0, 7); ctx.fill();
      }
    };
  }

  /* ---------- 画布：雷达扫描人才库（首屏） ---------- */
  function radar(canvas){
    const ctx = canvas.getContext('2d');
    const deep = canvas.dataset.radar === 'deep';
    const TAU = Math.PI * 2;
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener('resize', resize);

    const inkA = a => deep ? `rgba(255,255,255,${a})` : `rgba(11,62,201,${a})`;
    const popA = a => deep ? `rgba(200,218,255,${a})` : `rgba(0,87,255,${a})`;

    /* 预置候选点：扫过即点亮 */
    const blips = [
      { a:.6,  r:.42, id:'C-0142' },
      { a:1.8, r:.78, id:'C-0218' },
      { a:2.6, r:.30, id:'C-0335' },
      { a:3.6, r:.62, id:'C-0411' },
      { a:4.8, r:.88, id:'C-0477' },
      { a:5.6, r:.50, id:'C-0523' }
    ];

    return {
      draw(){
        if (!w) return;
        const now = performance.now();
        const p = clamp01(S.sy / (S.vh * 1.15));
        const cx = w * 0.74 + S.px * 8;
        const cy = h * 0.46 + S.py * 6 - p * h * 0.04;
        const R = Math.min(w < 700 ? w * 0.42 : w * 0.20, h * 0.33, 330);
        const a = (now / 1000 * 1.1) % TAU;

        ctx.clearRect(0, 0, w, h);

        /* 同心环 + 十字基准线 */
        ctx.lineWidth = 1;
        [.34, .67, 1].forEach(k => {
          ctx.beginPath();
          ctx.arc(cx, cy, R * k, 0, TAU);
          ctx.strokeStyle = inkA(.18 - k * .07);
          ctx.stroke();
        });
        ctx.strokeStyle = inkA(.10);
        ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();

        /* 扫描拖尾扇面 + 前沿亮线 */
        ctx.lineWidth = 2.2;
        for (let i = 0; i < 26; i++){
          const ang = a - i * .022;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R);
          ctx.strokeStyle = popA(.12 * (1 - i / 26));
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.strokeStyle = popA(.8);
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = popA(.9);
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fill();

        /* blip：扫描经过时点亮 + 扩散环 + 编号浮现 */
        blips.forEach(b => {
          const bx = cx + Math.cos(b.a) * R * b.r;
          const by = cy + Math.sin(b.a) * R * b.r;
          const d = (a - (b.a % TAU) + TAU) % TAU;
          if (d < .05 && now - (b.pop || 0) > 1500) b.pop = now;
          const k = b.pop ? (now - b.pop) / 1100 : 2;
          ctx.fillStyle = k < 1 ? popA(.95) : inkA(.2);
          ctx.beginPath(); ctx.arc(bx, by, k < 1 ? 4 : 3, 0, TAU); ctx.fill();
          if (k < 1){
            ctx.beginPath();
            ctx.arc(bx, by, 4 + 26 * k, 0, TAU);
            ctx.strokeStyle = popA(.6 * (1 - k));
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.font = '10px "JetBrains Mono",monospace';
            ctx.fillStyle = popA(.75 * (1 - k));
            ctx.fillText(b.id, bx + 10, by - 8);
          }
        });
      }
    };
  }

  /* ---------- 画布：全屏雷达分镜（候选人页，滚动驱动扫描） ---------- */
  function stageRadar(sec){
    const canvas = sec.querySelector('[data-stage-radar]');
    const ctx = canvas.getContext('2d');
    const cards = [...sec.querySelectorAll('.opp')];
    const TAU = Math.PI * 2;
    const TURNS = 2.5, SWEEP0 = .35, STEP = 2.45;
    const mobileMq = matchMedia('(max-width:820px)');
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener('resize', resize);

    /* 每张卡对应一个 blip：屏幕角由扫过进度决定，半径固定 */
    const fr = [.42, .7, .3, .62, .85, .5];
    const ids = ['JD', 'SCAN', 'C-0142', 'C-0218', 'C-0335', 'NEXT'];

    if (reduce) cards.forEach(c => c.classList.add('on'));

    return {
      draw(){
        if (!w) return;
        const now = performance.now();
        let ang;
        if (mobileMq.matches){
          ang = now / 1000 * 1.1;
          cards.forEach(c => c.classList.add('on'));
        } else {
          const r = sec.getBoundingClientRect();
          const total = Math.max(1, sec.offsetHeight - innerHeight);
          const p = clamp01(-r.top / total);
          ang = SWEEP0 + p * TURNS * TAU;
          const last = Math.max(0, Math.floor((ang - SWEEP0 - .2) / STEP));
          cards.forEach((c, i) => {
            c.classList.toggle('on', i <= last);
            c.classList.toggle('dim', i < last);
          });
        }
        const cx = w / 2, cy = h / 2;
        const R = Math.min(w, h) * .42;
        const a = ang % TAU;
        ctx.clearRect(0, 0, w, h);

        /* 外圈刻度 */
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(255,255,255,.16)';
        for (let i = 0; i < 48; i++){
          const t = i / 48 * TAU;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(t) * R * .965, cy + Math.sin(t) * R * .965);
          ctx.lineTo(cx + Math.cos(t) * R, cy + Math.sin(t) * R);
          ctx.stroke();
        }
        /* 同心环 + 十字基准线 */
        [.3, .55, .78, 1].forEach(k => {
          ctx.beginPath();
          ctx.arc(cx, cy, R * k, 0, TAU);
          ctx.strokeStyle = `rgba(255,255,255,${.22 - k * .08})`;
          ctx.stroke();
        });
        ctx.strokeStyle = 'rgba(255,255,255,.1)';
        ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();

        /* 扫描拖尾扇面 + 前沿亮线 */
        ctx.lineWidth = 2.6;
        for (let i = 0; i < 30; i++){
          const t = a - i * .02;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(t) * R, cy + Math.sin(t) * R);
          ctx.strokeStyle = `rgba(200,218,255,${.15 * (1 - i / 30)})`;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.strokeStyle = 'rgba(200,218,255,.9)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,.95)';
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fill();

        /* blip：扫过即点亮 + 扩散环 + 编号；未扫到时只露淡点 */
        ctx.font = '11px "JetBrains Mono",monospace';
        for (let i = 0; i < cards.length; i++){
          const at = SWEEP0 + .2 + i * STEP;
          const sA = at % TAU;
          const bx = cx + Math.cos(sA) * R * fr[i];
          const by = cy + Math.sin(sA) * R * fr[i];
          const swept = mobileMq.matches || ang >= at;
          const k = swept ? (ang - at) / 1.4 : -1;
          ctx.fillStyle = swept ? 'rgba(200,218,255,.95)' : 'rgba(255,255,255,.18)';
          ctx.beginPath(); ctx.arc(bx, by, swept ? 4.5 : 3, 0, TAU); ctx.fill();
          if (k >= 0 && k < 1){
            ctx.beginPath();
            ctx.arc(bx, by, 6 + 34 * k, 0, TAU);
            ctx.strokeStyle = `rgba(200,218,255,${.6 * (1 - k)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          if (swept){
            ctx.fillStyle = 'rgba(255,255,255,.6)';
            ctx.fillText(ids[i], bx + 11, by - 9);
          }
        }
      }
    };
  }

  /* ---------- 方法引擎：终端实录驱动五层管线 + 七类缺口 ---------- */
  (() => {
    const box = document.querySelector('[data-engine]');
    if (!box) return;
    const rows = [...box.querySelectorAll('.el-row')];
    const gaps = [...box.querySelectorAll('.egap')];
    const body = box.querySelector('.et-body');
    const STEPS = [
      { l:0, g:-1, tag:'01 · 锚定', txt:'「讲一个你主导落地的项目。」' },
      { l:1, g:-1, tag:'02 · 回答', txt:'「中台从 0 到 1，量翻了三倍。」' },
      { l:1, g:3,  tag:'03 · 识别', txt:'有结果，无代价 —— 缺口：代价。', hit:true },
      { l:2, g:3,  tag:'04 · 追问', txt:'「三倍，花了多少人、多少时间？」' },
      { l:2, g:-1, tag:'05 · 回答', txt:'「三个人，四个月，砍了原计划。」' },
      { l:3, g:-1, tag:'06 · 反证', txt:'「只有两个人，你先砍哪一步？」' },
      { l:4, g:-1, tag:'07 · 收敛', txt:'证据闭环 · 判定可信 ✓', ok:true }
    ];
    const wait = ms => new Promise(r => setTimeout(r, ms));
    let active = false, run = 0;

    function setState(step){
      rows.forEach((r, i) => {
        r.classList.toggle('on', i === step.l);
        r.classList.toggle('done', i < step.l);
      });
      gaps.forEach(g => g.classList.toggle('hit', +g.dataset.g === step.g));
    }
    function addLine(step){
      const line = document.createElement('div');
      line.className = 'et-line' + (step.hit ? ' hit' : '') + (step.ok ? ' ok' : '');
      const tag = document.createElement('span');
      tag.className = 'et-tag';
      tag.textContent = step.tag;
      const val = document.createElement('span');
      val.className = 'et-val';
      line.append(tag, val);
      body.appendChild(line);
      return val;
    }
    async function play(token){
      body.innerHTML = '';
      rows.forEach(r => r.classList.remove('on', 'done'));
      gaps.forEach(g => g.classList.remove('hit'));
      for (const step of STEPS){
        if (!active || token !== run) return;
        setState(step);
        const val = addLine(step);
        if (reduce){ val.textContent = step.txt; continue; }
        for (let i = 1; i <= step.txt.length; i++){
          if (!active || token !== run) return;
          val.textContent = step.txt.slice(0, i);
          await wait(15);
        }
        await wait(430);
      }
      if (active && token === run && !reduce){
        await wait(3000);
        if (active && token === run) play(token);   // 循环下一轮实录
      }
    }
    const eio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !active){ active = true; run++; play(run); }
      else if (!e.isIntersecting && active){ active = false; run++; }
    }), { threshold:.3 });
    eio.observe(box);
  })();

  /* ---------- 横向轨道 ---------- */
  function rail(sec){
    const track = sec.querySelector('.rail-track');
    const bar = sec.querySelector('.rail-progress i');
    return {
      draw(){
        const r = sec.getBoundingClientRect();
        const total = sec.offsetHeight - innerHeight;
        const p = clamp01(-r.top / Math.max(1, total));
        const dist = Math.max(0, track.scrollWidth - innerWidth + 64);
        track.style.transform = `translate3d(${-p * dist}px,0,0)`;
        if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
      }
    };
  }

  /* ---------- 注册场景 ---------- */
  const scenes = [];
  document.querySelectorAll('canvas[data-ribbon]').forEach(c => scenes.push(ribbon(c)));
  document.querySelectorAll('canvas[data-radar]').forEach(c => scenes.push(radar(c)));
  document.querySelectorAll('[data-stage]').forEach(s => scenes.push(stageRadar(s)));
  document.querySelectorAll('[data-rail]').forEach(s => scenes.push(rail(s)));

  /* ---------- 指针 ---------- */
  addEventListener('pointermove', e => {
    S.px = (e.clientX / innerWidth - .5) * 2;
    S.py = (e.clientY / innerHeight - .5) * 2;
  }, { passive:true });

  /* ---------- 主循环 ---------- */
  let raf = 0, last = performance.now();
  function loop(now){
    const dt = Math.min((now - last) / 1000, .05); last = now;
    S.t = now;

    if (tween){
      const k = clamp01((now - tween.t0) / tween.dur);
      const e = (1 - Math.cos(Math.PI * k)) / 2;         // 余弦缓动 0→1（注意括号，否则会超调 50%）
      scrollTo({ left: 0, top: lerp(tween.from, tween.to, e), behavior: 'instant' });
      if (k >= 1) tween = null;
    }

    // 指数阻尼追目标（帧率无关）
    S.y = scrollY;
    S.sy = reduce ? S.y : S.y - (S.y - S.sy) * Math.exp(-dt * 9);
    if (Math.abs(S.y - S.sy) < .1) S.sy = S.y;

    navSolid();
    if (!reduce) scenes.forEach(s => s.draw());

    // 章节高亮（右侧指示 + 顶部导航）
    let active = 0;
    sections.forEach((s, i) => { if (s.offsetTop - innerHeight * .4 <= S.y) active = i; });
    chapterBtns.forEach((b, i) => b.classList.toggle('on', i === active));
    navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + sections[active].id));
    raf = requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* 不可见即停 */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden){ cancelAnimationFrame(raf); }
    else { last = performance.now(); raf = requestAnimationFrame(loop); }
  });

  /* 验收用：?at=N 把第 N 屏钉到视口顶部，便于截图比对 */
  const at = new URLSearchParams(location.search).get('at');
  if (at !== null){
    const el = document.querySelectorAll('main section')[+at];
    if (el) document.body.style.transform = `translateY(${-el.offsetTop}px)`;
  }

  /* 首帧定调，避免闪一下 */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.remove('no-anim');
  }));
})();
