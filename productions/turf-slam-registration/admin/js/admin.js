/*
 * THE TURF SLAM — organiser console.
 * Vanilla JS. Reads registrations through Supabase (anon key + organiser
 * login, enforced by RLS), reviews them through the review_registration RPC,
 * and shows images through 60-second signed URLs.
 * All data is written to the DOM with textContent / properties, never innerHTML.
 */
(function () {
  'use strict';

  var CFG = window.TURF_SLAM_ADMIN_CONFIG || {};
  var BUCKET = CFG.BUCKET || 'registration-uploads';
  var COLUMNS =
    'id, reference, name, age, phone, role, crichero_url, tournaments_played, consent_at, photo_path, payment_path, ' +
    'status, organiser_note, created_at, completed_at, reviewed_at, reviewed_by';
  var STATUS_LABEL = {
    uploading: 'Uploading',
    failed: 'Failed',
    pending_review: 'Pending review',
    approved: 'Approved',
    rejected: 'Rejected',
  };
  var SUBMITTED = ['pending_review', 'approved', 'rejected'];

  var $ = function (id) { return document.getElementById(id); };
  var sb = null;
  var state = { rows: [], filtered: [], current: null, user: null, busy: false };

  // ---------- small DOM helpers ----------
  function el(tag, props, children) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === 'text') n.textContent = props[k];
        else if (k === 'className') n.className = props[k];
        else if (k === 'dataset') Object.assign(n.dataset, props[k]);
        else n.setAttribute(k, props[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function show(id) {
    ['view-setup', 'view-login', 'view-denied', 'view-app'].forEach(function (v) { $(v).hidden = v !== id; });
  }
  function setError(id, msg) { var n = $(id); n.textContent = msg || ''; n.hidden = !msg; }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function statusPill(status) {
    return el('span', { className: 'pill pill-' + status, text: STATUS_LABEL[status] || status });
  }

  // ---------- boot ----------
  function configured() {
    return (
      typeof CFG.SUPABASE_URL === 'string' && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(CFG.SUPABASE_URL) &&
      typeof CFG.SUPABASE_ANON_KEY === 'string' && CFG.SUPABASE_ANON_KEY.length > 20 &&
      CFG.SUPABASE_ANON_KEY.indexOf('YOUR-') !== 0
    );
  }

  async function boot() {
    if (!configured() || !window.supabase || !window.supabase.createClient) {
      show('view-setup');
      return;
    }
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'turfslam-admin-auth' },
    });
    sb.auth.onAuthStateChange(function (event) {
      if (event === 'SIGNED_OUT') { state.user = null; state.rows = []; renderSignedOut(); }
    });
    var res = await sb.auth.getSession();
    var session = res && res.data && res.data.session;
    if (session) await enter(session.user);
    else renderSignedOut();
  }

  function renderSignedOut() {
    closeDrawer();
    $('session-bar').hidden = true;
    show('view-login');
    $('login-password').value = '';
  }

  async function enter(user) {
    state.user = user;
    $('who').textContent = user.email || '';
    $('session-bar').hidden = false;
    var r = await sb.from('organisers').select('user_id').eq('user_id', user.id).maybeSingle();
    if (r.error || !r.data) { show('view-denied'); return; }
    show('view-app');
    await loadRows();
  }

  // ---------- auth ----------
  $('login-form').addEventListener('submit', async function (e) {
    e.preventDefault();
    setError('login-error', '');
    var email = $('login-email').value.trim();
    var password = $('login-password').value;
    if (!email || !password) { setError('login-error', 'Enter your email and password.'); return; }
    var btn = $('login-submit');
    btn.disabled = true;
    try {
      var r = await sb.auth.signInWithPassword({ email: email, password: password });
      if (r.error) { setError('login-error', 'Sign in failed. Check the email and password.'); return; }
      $('login-password').value = '';
      await enter(r.data.user);
    } catch (err) {
      setError('login-error', 'Could not reach the server. Check your connection.');
    } finally {
      btn.disabled = false;
    }
  });

  async function signOut() {
    try { await sb.auth.signOut(); } catch (e) { /* ignore */ }
    state.user = null;
    state.rows = [];
    clear($('rows'));
    renderSignedOut();
  }
  $('sign-out').addEventListener('click', signOut);
  $('denied-sign-out').addEventListener('click', signOut);

  // ---------- data ----------
  async function loadRows() {
    $('status-line').textContent = 'Loading registrations…';
    var all = [];
    var page = 1000;
    for (var from = 0; ; from += page) {
      var r = await sb.from('registrations').select(COLUMNS)
        .order('created_at', { ascending: false })
        .range(from, from + page - 1);
      if (r.error) {
        $('status-line').textContent = 'Could not load registrations: ' + (r.error.message || 'unknown error');
        return;
      }
      all = all.concat(r.data || []);
      if (!r.data || r.data.length < page) break;
    }
    state.rows = all;
    applyFilters();
  }

  function matchesStatus(row, f) {
    if (f === 'all') return true;
    if (f === 'submitted') return SUBMITTED.indexOf(row.status) !== -1;
    if (f === 'incomplete') return row.status === 'uploading' || row.status === 'failed';
    return row.status === f;
  }

  function applyFilters() {
    var fs = $('filter-status').value;
    var fr = $('filter-role').value;
    var q = $('filter-search').value.trim().toLowerCase();
    state.filtered = state.rows.filter(function (row) {
      if (!matchesStatus(row, fs)) return false;
      if (fr && row.role !== fr) return false;
      if (q) {
        var hay = ((row.name || '') + ' ' + (row.reference || '') + ' ' + (row.phone || '')).toLowerCase();
        var qDigits = q.replace(/[^0-9]/g, '');
        var phoneHit = qDigits.length >= 3 && (row.phone || '').replace(/[^0-9]/g, '').indexOf(qDigits) !== -1;
        if (hay.indexOf(q) === -1 && !phoneHit) return false;
      }
      return true;
    });
    renderCounts();
    renderRows();
  }

  function renderCounts() {
    var c = { submitted: 0, pending_review: 0, approved: 0, rejected: 0, incomplete: 0 };
    state.rows.forEach(function (r) {
      if (SUBMITTED.indexOf(r.status) !== -1) c.submitted++;
      if (c[r.status] !== undefined) c[r.status]++;
      if (r.status === 'uploading' || r.status === 'failed') c.incomplete++;
    });
    var box = $('counts');
    clear(box);
    [
      ['Submitted', c.submitted, 'submitted'],
      ['Pending review', c.pending_review, 'pending_review'],
      ['Approved', c.approved, 'approved'],
      ['Rejected', c.rejected, 'rejected'],
      ['Incomplete', c.incomplete, 'incomplete'],
    ].forEach(function (x) {
      var b = el('button', { type: 'button', className: 'count count-' + x[2], dataset: { filter: x[2] } }, [
        el('span', { className: 'count-n', text: String(x[1]) }),
        el('span', { className: 'count-l', text: x[0] }),
      ]);
      b.addEventListener('click', function () { $('filter-status').value = x[2]; applyFilters(); });
      box.appendChild(b);
    });
  }

  function renderRows() {
    var tbody = $('rows');
    clear(tbody);
    if (!state.filtered.length) {
      tbody.appendChild(el('tr', null, [el('td', { colspan: '7', className: 'empty', text: 'No registrations match these filters.' })]));
    }
    state.filtered.forEach(function (row) {
      var tr = el('tr', { tabindex: '0', className: 'row' }, [
        el('td', { className: 'mono', text: row.reference || '—' }),
        el('td', { text: row.name || '' }),
        el('td', { text: row.age != null ? String(row.age) : '' }),
        el('td', { className: 'mono', text: row.phone || '' }),
        el('td', { text: row.role || '' }),
        el('td', null, [statusPill(row.status)]),
        el('td', { text: fmtDate(row.completed_at || row.created_at) }),
      ]);
      tr.addEventListener('click', function () { openDrawer(row.id); });
      tr.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(row.id); }
      });
      tbody.appendChild(tr);
    });
    $('status-line').textContent = 'Showing ' + state.filtered.length + ' of ' + state.rows.length + ' rows.';
  }

  ['filter-status', 'filter-role'].forEach(function (id) { $(id).addEventListener('change', applyFilters); });
  $('filter-search').addEventListener('input', applyFilters);
  $('refresh').addEventListener('click', loadRows);

  // ---------- drawer ----------
  var lastFocus = null;

  function fact(label, valueNode) {
    return [el('dt', { text: label }), el('dd', null, [valueNode])];
  }
  function txt(s) { return document.createTextNode(s == null || s === '' ? '—' : String(s)); }

  function safeHttpsUrl(u) {
    try {
      var p = new URL(u);
      return p.protocol === 'https:' ? p.href : null;
    } catch (e) { return null; }
  }

  async function openDrawer(id) {
    var row = state.rows.find(function (r) { return r.id === id; });
    if (!row) return;
    state.current = row;
    lastFocus = document.activeElement;
    $('drawer-title').textContent = (row.reference || 'Incomplete') + ' · ' + row.name;

    var facts = $('drawer-facts');
    clear(facts);
    var link = safeHttpsUrl(row.crichero_url);
    var linkNode = link
      ? el('a', { href: link, target: '_blank', rel: 'noopener noreferrer', text: link })
      : txt(null);
    var phoneNode = row.phone && /^\+[1-9][0-9]{7,14}$/.test(row.phone)
      ? el('a', { href: 'tel:' + row.phone, text: row.phone })
      : txt(row.phone);
    [
      fact('Status', statusPill(row.status)),
      fact('Name', txt(row.name)),
      fact('Age', txt(row.age)),
      fact('Phone', phoneNode),
      fact('Role', txt(row.role)),
      fact('CricHeroes', linkNode),
      fact('Tournaments played', txt(row.tournaments_played)),
      fact('Consent given', txt(fmtDate(row.consent_at))),
      fact('Started', txt(fmtDate(row.created_at))),
      fact('Submitted', txt(fmtDate(row.completed_at))),
      fact('Reviewed', txt(fmtDate(row.reviewed_at))),
      fact('Organiser note', txt(row.organiser_note)),
      fact('Registration id', el('span', { className: 'mono small', text: row.id })),
    ].forEach(function (pair) { pair.forEach(function (n) { facts.appendChild(n); }); });

    $('review-note').value = row.organiser_note || '';
    setError('review-error', '');
    var reviewable = SUBMITTED.indexOf(row.status) !== -1;
    $('review').hidden = !reviewable;

    $('scrim').hidden = false;
    $('drawer').hidden = false;
    $('drawer-close').focus();

    loadImage('img-photo', row.photo_path, 'Player photo');
    loadImage('img-payment', row.payment_path, 'Payment screenshot');
  }

  async function loadImage(slotId, path, alt) {
    var slot = $(slotId);
    clear(slot);
    if (!path) { slot.appendChild(el('p', { className: 'hint', text: 'No file.' })); return; }
    slot.appendChild(el('p', { className: 'hint', text: 'Loading…' }));
    var forRow = state.current && state.current.id;
    var r = await sb.storage.from(BUCKET).createSignedUrl(path, 60);
    if (!state.current || state.current.id !== forRow) return; // drawer moved on
    clear(slot);
    var url = r && r.data && r.data.signedUrl;
    if (r.error || !url || !safeHttpsUrl(url)) {
      slot.appendChild(el('p', { className: 'hint', text: 'Could not load this image (it may not have finished uploading).' }));
      return;
    }
    var img = el('img', { src: url, alt: alt, loading: 'lazy', decoding: 'async' });
    var a = el('a', { href: url, target: '_blank', rel: 'noopener noreferrer', className: 'img-link' }, [img]);
    slot.appendChild(a);
    slot.appendChild(el('p', { className: 'mono small path', text: path }));
  }

  function closeDrawer() {
    if ($('drawer').hidden) return;
    $('drawer').hidden = true;
    $('scrim').hidden = true;
    clear($('img-photo'));
    clear($('img-payment'));
    state.current = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('drawer-close').addEventListener('click', closeDrawer);
  $('scrim').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  // ---------- review ----------
  Array.prototype.forEach.call(document.querySelectorAll('#review [data-status]'), function (btn) {
    btn.addEventListener('click', async function () {
      var row = state.current;
      if (!row || state.busy) return;
      var status = btn.getAttribute('data-status');
      var note = $('review-note').value.trim();
      if (note.length > 1000) { setError('review-error', 'Keep the note to 1000 characters.'); return; }
      state.busy = true;
      setError('review-error', '');
      var buttons = document.querySelectorAll('#review button');
      Array.prototype.forEach.call(buttons, function (b) { b.disabled = true; });
      try {
        var r = await sb.rpc('review_registration', { p_id: row.id, p_status: status, p_note: note || null });
        if (r.error) { setError('review-error', 'Could not save: ' + (r.error.message || 'unknown error')); return; }
        var out = Array.isArray(r.data) ? r.data[0] : r.data;
        if (out) {
          row.status = out.status;
          row.organiser_note = out.organiser_note;
          row.reviewed_at = out.reviewed_at;
          row.reviewed_by = out.reviewed_by;
        }
        applyFilters();
        openDrawer(row.id);
      } catch (err) {
        setError('review-error', 'Could not reach the server. Try again.');
      } finally {
        state.busy = false;
        Array.prototype.forEach.call(buttons, function (b) { b.disabled = false; });
      }
    });
  });

  // ---------- CSV ----------
  var CSV_COLUMNS = [
    'reference', 'name', 'age', 'phone', 'role', 'crichero_url', 'tournaments_played', 'status', 'organiser_note',
    'consent_at', 'created_at', 'completed_at', 'reviewed_at', 'photo_path', 'payment_path', 'id',
  ];
  function csvCell(v) {
    var s = v == null ? '' : String(v);
    // Stop spreadsheet formula injection (=, +, -, @, tab, CR at the start).
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  $('export-csv').addEventListener('click', function () {
    var lines = [CSV_COLUMNS.join(',')];
    state.filtered.forEach(function (row) {
      lines.push(CSV_COLUMNS.map(function (c) { return csvCell(row[c]); }).join(','));
    });
    var blob = new Blob(['﻿' + lines.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    var a = el('a', { href: url, download: 'turf-slam-registrations-' + stamp + '.csv' });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  boot().catch(function () {
    $('status-line').textContent = 'Something went wrong while starting the console. Reload the page.';
  });
})();
