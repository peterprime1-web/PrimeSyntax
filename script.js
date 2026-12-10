(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  $('#theme').addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('ps-theme', next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var menu = $('#menu'), links = $('#links');
  function setMenu(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  d.addEventListener('click', function (e) { if (!e.target.closest('.nav')) setMenu(false); });

  /* ---------- Scroll progress, nav shadow, active link ---------- */
  var bar = $('#progress'), nav = $('#nav');
  var sections = $$('main section[id]').filter(function (s) { return $('.links a[href="#' + s.id + '"]'); });
  function onScroll() {
    var h = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    nav.classList.toggle('scrolled', scrollY > 8);
    var cur = '';
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= 120) cur = s.id; });
    $$('.links a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Hero: glow follows the pointer, rotating word ---------- */
  var hero = $('.hero'), glow = $('#glow');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      glow.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      glow.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    });
  }
  var words = ['properly.', 'for phones.', 'to last.', 'with care.'], wi = 0, rot = $('#rotator');
  if (!reduce) {
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 260);
    }, 2800);
  }

  /* ---------- Card spotlight ---------- */
  $$('.spot').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Project filters ---------- */
  var chips = $$('.chip'), cards = $$('.project'), empty = $('#empty');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter, shown = 0;
      chips.forEach(function (c) { var on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
      cards.forEach(function (card) {
        var show = f === 'all' || card.dataset.cat === f;
        card.hidden = !show;
        if (show && card.dataset.cat !== 'all-only') shown++;
        if (show) card.classList.add('in');
      });
      empty.hidden = shown > 0;
    });
  });

  /* ---------- Project details (modal) ---------- */
  var P = {
    moat: {
      tags: ['Online store', 'In progress'], title: 'MOAT Glamour',
      sum: 'An online shop for physical goods where buyers browse, pay securely and follow their order, and the owner runs everything from a phone-friendly dashboard.',
      does: ['Product options such as size and colour, with live stock levels',
        'Checkout as a guest or with Google, paying through Paystack',
        'Delivery to any country, or free pickup; the delivery address can be changed until the order ships',
        'Owner dashboard for orders, stock, refunds and settings',
        'Order, shipping and refund emails sent automatically'],
      stack: ['React', 'Vite', 'Firebase Auth', 'Realtime Database', 'Node / Express', 'Paystack', 'Cloudflare R2', 'Render'], links: []
    },
    sazolu: {
      tags: ['Attendance system', 'In progress'], title: 'Sazolu',
      sum: 'Class attendance for universities that checks where students are. Lecturers open an attendance window and students mark themselves present only when they are inside the venue.',
      does: ['Student and lecturer accounts, with each student account tied to one phone',
        'Courses with join codes and class lists, and venues set on a map with a radius',
        'Location-checked check-in, with protection against fake locations and clock changes',
        'Attendance summaries with filters, downloadable as CSV or PDF',
        'Lecturer web dashboard, student web app and Android apps'],
      stack: ['Node / Express', 'Firebase', 'JavaScript', 'Android', 'GPS'], links: []
    },
    csc: {
      tags: ['Education platform'], title: 'CSC Elite 30 Portal',
      sum: 'A student-focused academic platform that brings course materials, notes, assignments, announcements, forms and a timetable into one system.',
      does: ['Course materials, notes and assignments in one place',
        'Announcements and notifications for students',
        'Forms and timetable features',
        'AI assistance and other study tools',
        'File storage and real-time messaging'],
      stack: ['JavaScript', 'Firebase', 'Cloud Storage', 'Realtime Messaging', 'AI', 'Notifications'], links: []
    },
    rechabite: {
      tags: ['NGO / education', 'Collaboration'], title: 'Rechabite Educational Development Initiative',
      sum: 'Collaborative work on the website of an educational development initiative focused on STEM education and youth empowerment.',
      does: ['A public website presenting the initiative and its mission', 'Built in collaboration with the team behind the initiative'],
      stack: ['Website', 'Collaboration'], links: [['Visit the website', 'https://rechabitedu.com/']]
    },
    primefi: {
      tags: ['Product concept', 'Concept'], title: 'PrimeFi',
      sum: 'A product concept exploring a simple digital wallet experience, with a strong focus on clear interfaces and useful financial workflows.',
      does: ['Straightforward screens for everyday money tasks', 'A concept for exploring ideas before committing to a build'],
      stack: ['Fintech', 'UX design'], links: []
    }
  };
  var modal = $('#modal'), lastBtn = null;
  function li(t) { var e = d.createElement('li'); e.textContent = t; return e; }
  function openProject(id, btn) {
    var p = P[id]; if (!p) return;
    lastBtn = btn;
    var tags = $('#mTags'); tags.textContent = '';
    p.tags.forEach(function (t, i) { var s = d.createElement('span'); s.className = i ? 'status' : 'tag'; s.textContent = t; tags.appendChild(s); });
    $('#mTitle').textContent = p.title; $('#mSum').textContent = p.sum;
    var does = $('#mDoes'); does.textContent = ''; p.does.forEach(function (t) { does.appendChild(li(t)); });
    var st = $('#mStack'); st.textContent = ''; p.stack.forEach(function (t) { st.appendChild(li(t)); });
    var act = $('#mActions'); act.textContent = '';
    p.links.forEach(function (l) {
      var a = d.createElement('a'); a.className = 'btn primary'; a.href = l[1]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = l[0] + ' →'; act.appendChild(a);
    });
    var ask = d.createElement('a'); ask.className = 'btn secondary'; ask.href = '#contact'; ask.textContent = 'Discuss a similar project';
    ask.addEventListener('click', function () { modal.close(); });
    act.appendChild(ask);
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    d.body.style.overflow = 'hidden';
  }
  $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openProject(b.dataset.open, b); }); });
  $$('.project[data-id]').forEach(function (c) {
    c.addEventListener('click', function (e) { if (!e.target.closest('a,button')) openProject(c.dataset.id, $('.more', c)); });
  });
  function closed() { d.body.style.overflow = ''; if (lastBtn) lastBtn.focus(); }
  modal.addEventListener('close', closed);
  $('#mClose').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

  /* ---------- Process tabs ---------- */
  var tabs = $$('.step');
  function pick(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      var panel = d.getElementById(t.getAttribute('aria-controls')); panel.hidden = !on; panel.classList.toggle('is-on', on);
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
      else if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (k === 'Home') n = tabs[0]; else if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); pick(n, true); }
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  var det = $$('.faq details');
  det.forEach(function (x) { x.addEventListener('toggle', function () { if (x.open) det.forEach(function (y) { if (y !== x) y.open = false; }); }); });

  /* ---------- Toast + copy ---------- */
  var toast = $('#toast'), tt;
  function say(msg) { toast.textContent = msg; toast.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toast.hidden = true; }, 2200); }
  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.dataset.copy;
      function ok() { say('Copied ' + v); }
      function fallback() {
        var t = d.createElement('textarea'); t.value = v; t.style.position = 'fixed'; t.style.opacity = '0'; d.body.appendChild(t); t.select();
        try { d.execCommand('copy'); ok(); } catch (e) { say('Press and hold to copy: ' + v); } d.body.removeChild(t);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, fallback); else fallback();
    });
  });

  /* ---------- Contact form: builds an email draft ---------- */
  var form = $('#form'), err = $('#formErr'), msg = form.elements.msg;
  msg.addEventListener('input', function () { $('#count').textContent = msg.value.length; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, bad = [];
    ['name', 'reach', 'msg'].forEach(function (n) {
      var empty = !f[n].value.trim(); f[n].classList.toggle('bad', empty); if (empty) bad.push(n);
    });
    if (bad.length) { err.textContent = 'Please fill in your name, how to reach you, and a short description.'; err.hidden = false; f[bad[0]].focus(); return; }
    err.hidden = true;
    var types = $$('input[name=type]:checked', form).map(function (i) { return i.value; });
    var body = 'Hello PrimeSyntax,\n\n' + (types.length ? 'I am looking for: ' + types.join(', ') + '\n\n' : '') +
      f.msg.value.trim() + '\n\nName: ' + f.name.value.trim() + '\nContact: ' + f.reach.value.trim();
    location.href = 'mailto:primesyntaxmain@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + f.name.value.trim()) + '&body=' + encodeURIComponent(body);
    say('Opening your email app…');
  });
  ['name', 'reach', 'msg'].forEach(function (n) { form.elements[n].addEventListener('input', function (e) { e.target.classList.remove('bad'); }); });
})();
