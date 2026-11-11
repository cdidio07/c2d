/* Opportunity Tracker — data model, local storage and UI.
   Data never leaves the browser: records live in localStorage on this device. */
(function () {
  'use strict';

  var STORAGE_KEY = 'c2d.opportunities.v1';

  /* ---------- Model ---------- */

  // Each stage carries the default win probability applied when the stage is chosen.
  var STAGES = [
    { name: 'Lead', probability: 10 },
    { name: 'Initial Conversation', probability: 20 },
    { name: 'Qualified', probability: 40 },
    { name: 'Proposal Sent', probability: 60 },
    { name: 'Negotiation', probability: 80 },
    { name: 'Closed Won', probability: 100 },
    { name: 'Closed Lost', probability: 0 },
    { name: 'On Hold', probability: 10 }
  ];
  var CLOSED = ['Closed Won', 'Closed Lost'];
  var NOT_OPEN = CLOSED.concat(['On Hold']);

  // The opportunity model. The form, CSV export and import validation are all generated from this list.
  var GROUPS = [
    { title: 'Opportunity', fields: [
      { key: 'name', label: 'Opportunity name', type: 'text', required: true, wide: true },
      { key: 'stage', label: 'Stage', type: 'select', required: true, options: STAGES.map(function (s) { return s.name; }) },
      { key: 'probability', label: 'Win probability (%)', type: 'number', min: 0, max: 100, step: 5 },
      { key: 'priority', label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'] },
      { key: 'practiceArea', label: 'Practice area', type: 'select', options: [
        'Enterprise & Revenue Model Transformation',
        'Audience, Education & Community Growth',
        'Partnership Ecosystems & New-Market Growth',
        'Strategy Execution & Institutional Performance',
        'Multiple / To be determined'] },
      { key: 'engagementType', label: 'Engagement type', type: 'select', options: [
        'Performing Arts Enterprise Diagnostic',
        'Revenue Engine Blueprint',
        'Audience-to-Advocate Blueprint',
        'Education & Talent Ecosystem Strategy',
        'Ninety-Day Growth Accelerator',
        'Enterprise Transformation Partnership',
        'Speaking / Workshop',
        'Board or Advisory Role',
        'Custom / Other'] },
      { key: 'owner', label: 'Owner', type: 'text' }
    ] },
    { title: 'Organization', fields: [
      { key: 'organization', label: 'Organization', type: 'text', required: true },
      { key: 'orgType', label: 'Organization type', type: 'select', options: [
        'Ballet / Dance Company', 'Opera Company', 'Orchestra / Music Ensemble', 'Theater Company',
        'Performing Arts Center / Venue', 'Festival / Competition', 'School / Academy / Conservatory',
        'University', 'Foundation / Funder', 'Corporate Partner', 'Government / Civic', 'Other'] },
      { key: 'orgBudget', label: 'Annual operating budget', type: 'select', options: [
        'Under $1M', '$1M – $5M', '$5M – $15M', '$15M – $50M', 'Over $50M', 'Unknown'] },
      { key: 'city', label: 'City / region', type: 'text' },
      { key: 'country', label: 'Country', type: 'text' },
      { key: 'website', label: 'Website', type: 'url' }
    ] },
    { title: 'Primary contact', fields: [
      { key: 'contactName', label: 'Name', type: 'text' },
      { key: 'contactTitle', label: 'Title', type: 'text' },
      { key: 'contactRole', label: 'Role in decision', type: 'select', options: [
        'Decision maker', 'Champion', 'Influencer', 'Board member', 'Gatekeeper', 'Unknown'] },
      { key: 'contactEmail', label: 'Email', type: 'email' },
      { key: 'contactPhone', label: 'Phone', type: 'tel' },
      { key: 'contactLinkedIn', label: 'LinkedIn', type: 'url' },
      { key: 'otherStakeholders', label: 'Other stakeholders', type: 'textarea', wide: true }
    ] },
    { title: 'Source', fields: [
      { key: 'source', label: 'Lead source', type: 'select', options: [
        'Referral', 'Board / personal network', 'Past client or colleague', 'Alliance partner',
        'Conference / event', 'Website booking', 'LinkedIn', 'Press / media', 'Outbound outreach', 'Other'] },
      { key: 'referredBy', label: 'Referred by', type: 'text' },
      { key: 'firstContactDate', label: 'First contact', type: 'date' }
    ] },
    { title: 'Value and timing', fields: [
      { key: 'estimatedValue', label: 'Estimated value', type: 'number', min: 0, step: 'any' },
      { key: 'currency', label: 'Currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'CHF', 'CAD'], noBlank: true },
      { key: 'feeStructure', label: 'Fee structure', type: 'select', options: [
        'Fixed fee', 'Monthly retainer', 'Time and materials', 'Success-based / hybrid', 'Honorarium', 'Pro bono'] },
      { key: 'expectedCloseDate', label: 'Expected close', type: 'date' },
      { key: 'expectedStartDate', label: 'Expected start', type: 'date' },
      { key: 'durationWeeks', label: 'Duration (weeks)', type: 'number', min: 0, step: 1 }
    ] },
    { title: 'Qualification', fields: [
      { key: 'need', label: 'Challenge / need', type: 'textarea', wide: true },
      { key: 'budgetStatus', label: 'Budget status', type: 'select', options: [
        'Confirmed', 'In discussion', 'Not yet discussed', 'No budget'] },
      { key: 'fundingSource', label: 'Funding source', type: 'select', options: [
        'Operating budget', 'Grant / foundation', 'Board-designated funds', 'Donor-funded', 'Campaign funds', 'Unknown'] },
      { key: 'boardApproval', label: 'Board approval required', type: 'select', options: ['Yes', 'No', 'Unknown'] },
      { key: 'competition', label: 'Competing firms / alternatives', type: 'text' },
      { key: 'decisionProcess', label: 'Decision process and timeline', type: 'textarea', wide: true },
      { key: 'risks', label: 'Risks / obstacles', type: 'textarea', wide: true }
    ] },
    { title: 'Activity', fields: [
      { key: 'lastContactDate', label: 'Last contact', type: 'date' },
      { key: 'proposalSentDate', label: 'Proposal sent', type: 'date' },
      { key: 'nextStepDate', label: 'Next step due', type: 'date' },
      { key: 'nextStep', label: 'Next step', type: 'text', wide: true },
      { key: 'notes', label: 'Notes', type: 'textarea', wide: true }
    ] },
    { title: 'Outcome', fields: [
      { key: 'closedDate', label: 'Closed on', type: 'date' },
      { key: 'actualValue', label: 'Actual value', type: 'number', min: 0, step: 'any' },
      { key: 'closeReason', label: 'Won / lost reason', type: 'select', options: [
        'Won – relationship / trust', 'Won – expertise fit', 'Won – referral strength',
        'Lost – budget', 'Lost – timing', 'Lost – competitor', 'Lost – no decision',
        'Lost – leadership change', 'Lost – not a fit', 'Other'] },
      { key: 'outcomeNotes', label: 'Outcome notes', type: 'textarea', wide: true }
    ] }
  ];

  var FIELDS = [];
  GROUPS.forEach(function (g) { g.fields.forEach(function (f) { FIELDS.push(f); }); });
  var SYSTEM_KEYS = ['id', 'createdAt', 'updatedAt'];

  /* ---------- Storage ---------- */

  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(raw) ? raw.map(sanitize).filter(Boolean) : [];
    } catch (e) { return []; }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch (e) {
      alert('Could not save: this browser is blocking or has run out of local storage. Your latest change is not stored.');
      return false;
    }
  }

  // Keep only known fields, coerced to the model's types. Returns null for unusable records.
  function sanitize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var rec = {};
    FIELDS.forEach(function (f) {
      var v = raw[f.key];
      if (f.type === 'number') {
        var n = (v === '' || v === null || v === undefined) ? NaN : Number(v);
        rec[f.key] = isFinite(n) ? n : null;
      } else if (f.type === 'date') {
        rec[f.key] = (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) ? v : '';
      } else if (f.type === 'select') {
        rec[f.key] = f.options.indexOf(v) !== -1 ? v : (f.noBlank ? f.options[0] : '');
      } else {
        rec[f.key] = (typeof v === 'string' ? v : (v === null || v === undefined ? '' : String(v))).trim();
      }
    });
    if (!rec.name || !rec.organization) return null;
    if (!rec.stage) rec.stage = STAGES[0].name;
    if (rec.probability !== null) rec.probability = Math.min(100, Math.max(0, rec.probability));
    rec.id = typeof raw.id === 'string' && raw.id ? raw.id : newId();
    rec.createdAt = typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString();
    rec.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : rec.createdAt;
    return rec;
  }

  function newId() {
    return 'opp-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  /* ---------- Helpers ---------- */

  function $(id) { return document.getElementById(id); }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function formatDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function formatMoney(amount, currency) {
    if (amount === null || amount === undefined) return '';
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(amount);
    } catch (e) { return String(Math.round(amount)) + ' ' + (currency || ''); }
  }

  function stageProbability(stage) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].name === stage) return STAGES[i].probability;
    return 0;
  }

  function probabilityOf(rec) {
    return rec.probability === null ? stageProbability(rec.stage) : rec.probability;
  }

  function weightedOf(rec) {
    return rec.estimatedValue === null ? null : rec.estimatedValue * probabilityOf(rec) / 100;
  }

  function isOpen(rec) { return NOT_OPEN.indexOf(rec.stage) === -1; }

  function isOverdue(rec) {
    return CLOSED.indexOf(rec.stage) === -1 && rec.nextStepDate && rec.nextStepDate < todayISO();
  }

  // Sums amounts per currency and renders them as "$120,000 · €40,000".
  function sumByCurrency(records, amountOf) {
    var totals = {};
    records.forEach(function (r) {
      var amount = amountOf(r);
      if (amount === null || amount === undefined) return;
      totals[r.currency] = (totals[r.currency] || 0) + amount;
    });
    var parts = Object.keys(totals).sort().map(function (c) { return formatMoney(totals[c], c); });
    return parts.length ? parts.join(' · ') : '–';
  }

  /* ---------- State ---------- */

  var items = load();
  var editingId = null;
  var sort = { key: 'expectedCloseDate', dir: 1 };

  /* ---------- Rendering ---------- */

  function renderKpis() {
    var open = items.filter(isOpen);
    var year = String(new Date().getFullYear());
    var wonThisYear = items.filter(function (r) {
      return r.stage === 'Closed Won' && (r.closedDate || r.expectedCloseDate || '').slice(0, 4) === year;
    });
    $('kpi-open').textContent = String(open.length);
    $('kpi-pipeline').textContent = sumByCurrency(open, function (r) { return r.estimatedValue; });
    $('kpi-weighted').textContent = sumByCurrency(open, weightedOf);
    $('kpi-won').textContent = sumByCurrency(wonThisYear, function (r) {
      return r.actualValue !== null ? r.actualValue : r.estimatedValue;
    });
    $('kpi-overdue').textContent = String(items.filter(isOverdue).length);
  }

  function filtered() {
    var q = $('f-search').value.trim().toLowerCase();
    var stage = $('f-stage').value;
    var practice = $('f-practice').value;
    var priority = $('f-priority').value;
    return items.filter(function (r) {
      if (stage === '__open' ? !isOpen(r) : (stage && r.stage !== stage)) return false;
      if (practice && r.practiceArea !== practice) return false;
      if (priority && r.priority !== priority) return false;
      if (!q) return true;
      return FIELDS.some(function (f) {
        return typeof r[f.key] === 'string' && r[f.key].toLowerCase().indexOf(q) !== -1;
      });
    });
  }

  function sortValue(rec, key) {
    if (key === 'weighted') return weightedOf(rec);
    if (key === 'probability') return probabilityOf(rec);
    if (key === 'stage') return STAGES.map(function (s) { return s.name; }).indexOf(rec.stage);
    var v = rec[key];
    return typeof v === 'string' ? v.toLowerCase() : v;
  }

  function sorted(list) {
    return list.slice().sort(function (a, b) {
      var x = sortValue(a, sort.key), y = sortValue(b, sort.key);
      var xEmpty = x === null || x === '' || x === undefined, yEmpty = y === null || y === '' || y === undefined;
      if (xEmpty && yEmpty) return a.name.localeCompare(b.name);
      if (xEmpty) return 1; // blanks always last
      if (yEmpty) return -1;
      if (x < y) return -sort.dir;
      if (x > y) return sort.dir;
      return a.name.localeCompare(b.name);
    });
  }

  function stageClass(stage) {
    if (stage === 'Closed Won') return 'opp-stage opp-stage--won';
    if (stage === 'Closed Lost') return 'opp-stage opp-stage--lost';
    if (stage === 'On Hold') return 'opp-stage opp-stage--hold';
    if (stage === 'Proposal Sent' || stage === 'Negotiation') return 'opp-stage opp-stage--late';
    return 'opp-stage';
  }

  function renderTable() {
    var rows = sorted(filtered());
    var tbody = $('opp-rows');
    tbody.textContent = '';

    rows.forEach(function (r) {
      var tr = el('tr');

      var nameCell = el('td');
      nameCell.appendChild(el('span', { 'class': 'opp-name' }, r.name));
      nameCell.appendChild(el('span', { 'class': 'opp-sub' }, [r.organization, r.contactName].filter(Boolean).join(' · ')));
      tr.appendChild(nameCell);

      var stageCell = el('td');
      stageCell.appendChild(el('span', { 'class': stageClass(r.stage) }, r.stage));
      tr.appendChild(stageCell);

      var practiceCell = el('td', null, r.practiceArea);
      if (r.engagementType) practiceCell.appendChild(el('span', { 'class': 'opp-sub' }, r.engagementType));
      tr.appendChild(practiceCell);

      tr.appendChild(el('td', { 'class': 'num' }, formatMoney(r.estimatedValue, r.currency)));
      tr.appendChild(el('td', { 'class': 'num' }, probabilityOf(r) + '%'));
      tr.appendChild(el('td', { 'class': 'num' }, formatMoney(weightedOf(r), r.currency)));
      tr.appendChild(el('td', null, formatDate(r.expectedCloseDate)));

      var nextCell = el('td', null, r.nextStep);
      if (r.nextStepDate) {
        var overdue = isOverdue(r);
        nextCell.appendChild(el('span', { 'class': overdue ? 'opp-sub opp-overdue' : 'opp-sub' },
          (overdue ? 'Overdue · ' : '') + formatDate(r.nextStepDate)));
      }
      tr.appendChild(nextCell);

      var actionCell = el('td');
      var edit = el('button', { type: 'button', 'class': 'opp-edit', 'aria-label': 'Edit ' + r.name }, 'Edit');
      edit.addEventListener('click', function () { openDialog(r.id); });
      actionCell.appendChild(edit);
      tr.appendChild(actionCell);

      tbody.appendChild(tr);
    });

    var empty = $('opp-empty');
    empty.hidden = rows.length > 0;
    empty.textContent = items.length
      ? 'No opportunities match these filters.'
      : 'No opportunities yet. Choose “New opportunity” to add the first one.';

    Array.prototype.forEach.call(document.querySelectorAll('.opp-table thead th'), function (th) {
      var btn = th.querySelector('[data-sort]');
      if (btn && btn.getAttribute('data-sort') === sort.key) {
        th.setAttribute('aria-sort', sort.dir === 1 ? 'ascending' : 'descending');
      } else {
        th.removeAttribute('aria-sort');
      }
    });
  }

  function render() { renderKpis(); renderTable(); }

  /* ---------- Form ---------- */

  function buildForm() {
    var host = $('opp-fields');
    GROUPS.forEach(function (group) {
      var fieldset = el('fieldset', { 'class': 'opp-group' });
      fieldset.appendChild(el('legend', null, group.title));
      var grid = el('div', { 'class': 'opp-grid' });

      group.fields.forEach(function (f) {
        var label = el('label', { 'class': 'opp-field' + (f.wide ? ' opp-field--wide' : '') });
        var caption = el('span', null, f.label);
        if (f.required) {
          caption.appendChild(document.createTextNode(' '));
          caption.appendChild(el('span', { 'class': 'req', 'aria-hidden': 'true' }, '*'));
        }
        label.appendChild(caption);

        var input;
        if (f.type === 'select') {
          input = el('select');
          if (!f.noBlank) input.appendChild(el('option', { value: '' }, '—'));
          f.options.forEach(function (o) { input.appendChild(el('option', { value: o }, o)); });
        } else if (f.type === 'textarea') {
          input = el('textarea', { rows: '3' });
        } else {
          input = el('input', { type: f.type });
          if (f.min !== undefined) input.setAttribute('min', f.min);
          if (f.max !== undefined) input.setAttribute('max', f.max);
          if (f.step !== undefined) input.setAttribute('step', f.step);
        }
        input.id = 'fld-' + f.key;
        input.name = f.key;
        if (f.required) input.required = true;
        label.appendChild(input);
        grid.appendChild(label);
      });

      fieldset.appendChild(grid);
      host.appendChild(fieldset);
    });

    // Choosing a stage applies its default probability; the value stays editable afterwards.
    $('fld-stage').addEventListener('change', function () {
      $('fld-probability').value = stageProbability(this.value);
      if (CLOSED.indexOf(this.value) !== -1 && !$('fld-closedDate').value) $('fld-closedDate').value = todayISO();
    });
  }

  function openDialog(id) {
    editingId = id || null;
    var rec = null;
    if (editingId) rec = items.filter(function (r) { return r.id === editingId; })[0] || null;

    FIELDS.forEach(function (f) {
      var input = $('fld-' + f.key);
      var v = rec ? rec[f.key] : '';
      input.value = (v === null || v === undefined) ? '' : v;
      input.removeAttribute('aria-invalid');
    });
    if (!rec) {
      $('fld-stage').value = STAGES[0].name;
      $('fld-probability').value = STAGES[0].probability;
      $('fld-currency').value = 'USD';
    }

    $('opp-dialog-title').textContent = rec ? 'Edit opportunity' : 'New opportunity';
    $('opp-delete').hidden = !rec;
    $('opp-error').textContent = '';
    $('opp-dialog').showModal();
    $('opp-fields').scrollTop = 0;
    $('fld-name').focus();
  }

  function closeDialog() { $('opp-dialog').close(); }

  function submitForm(event) {
    event.preventDefault();
    var raw = {};
    var firstInvalid = null;

    FIELDS.forEach(function (f) {
      var input = $('fld-' + f.key);
      raw[f.key] = input.value;
      var bad = (f.required && !input.value.trim()) || !input.checkValidity();
      if (bad) { input.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || input; }
      else input.removeAttribute('aria-invalid');
    });

    if (firstInvalid) {
      $('opp-error').textContent = 'Please fix the highlighted fields.';
      firstInvalid.focus();
      return;
    }

    var now = new Date().toISOString();
    var existing = editingId ? items.filter(function (r) { return r.id === editingId; })[0] : null;
    raw.id = existing ? existing.id : newId();
    raw.createdAt = existing ? existing.createdAt : now;
    raw.updatedAt = now;
    var rec = sanitize(raw);

    if (existing) items[items.indexOf(existing)] = rec;
    else items.push(rec);

    save();
    closeDialog();
    render();
  }

  function deleteCurrent() {
    var rec = items.filter(function (r) { return r.id === editingId; })[0];
    if (!rec || !confirm('Delete “' + rec.name + '”? This cannot be undone.')) return;
    items = items.filter(function (r) { return r.id !== editingId; });
    save();
    closeDialog();
    render();
  }

  /* ---------- Import / export ---------- */

  function download(filename, mime, content) {
    var url = URL.createObjectURL(new Blob([content], { type: mime }));
    var a = el('a', { href: url, download: filename });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function csvCell(value) {
    var s = (value === null || value === undefined) ? '' : String(value);
    // Neutralize spreadsheet formulas in free-text cells.
    if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function exportCsv() {
    var keys = FIELDS.map(function (f) { return f.key; });
    var header = FIELDS.map(function (f) { return f.label; }).concat(['Weighted value', 'Created', 'Updated']);
    var lines = [header.map(csvCell).join(',')];
    sorted(items).forEach(function (r) {
      var row = keys.map(function (k) { return k === 'probability' ? probabilityOf(r) : r[k]; });
      row.push(weightedOf(r), r.createdAt, r.updatedAt);
      lines.push(row.map(csvCell).join(','));
    });
    download('c2d-opportunities-' + todayISO() + '.csv', 'text/csv;charset=utf-8', '﻿' + lines.join('\r\n'));
  }

  function exportJson() {
    var payload = { app: 'c2d-opportunities', version: 1, exportedAt: new Date().toISOString(), opportunities: items };
    download('c2d-opportunities-backup-' + todayISO() + '.json', 'application/json', JSON.stringify(payload, null, 2));
  }

  function importJson(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var list;
      try {
        var parsed = JSON.parse(String(reader.result));
        list = Array.isArray(parsed) ? parsed : parsed.opportunities;
      } catch (e) { list = null; }
      if (!Array.isArray(list)) { alert('That file is not an Opportunity Tracker backup.'); return; }

      var incoming = list.map(sanitize).filter(Boolean);
      var skipped = list.length - incoming.length;
      var message = 'Restore ' + incoming.length + ' opportunit' + (incoming.length === 1 ? 'y' : 'ies') + ' from this backup?' +
        (skipped ? ' (' + skipped + ' unreadable record' + (skipped === 1 ? '' : 's') + ' will be skipped.)' : '') +
        '\n\nRecords already here with the same ID are replaced; everything else is kept.';
      if (!confirm(message)) return;

      incoming.forEach(function (rec) {
        var at = -1;
        items.forEach(function (r, i) { if (r.id === rec.id) at = i; });
        if (at === -1) items.push(rec); else items[at] = rec;
      });
      save();
      render();
    };
    reader.readAsText(file);
  }

  /* ---------- Wiring ---------- */

  function fillFilter(id, allLabel, options, extra) {
    var select = $(id);
    select.appendChild(el('option', { value: '' }, allLabel));
    (extra || []).forEach(function (o) { select.appendChild(el('option', { value: o.value }, o.label)); });
    options.forEach(function (o) { select.appendChild(el('option', { value: o }, o)); });
  }

  function fieldByKey(key) { return FIELDS.filter(function (f) { return f.key === key; })[0]; }

  buildForm();
  fillFilter('f-stage', 'All stages', fieldByKey('stage').options, [{ value: '__open', label: 'Open only' }]);
  fillFilter('f-practice', 'All practice areas', fieldByKey('practiceArea').options);
  fillFilter('f-priority', 'All priorities', fieldByKey('priority').options);

  ['f-search', 'f-stage', 'f-practice', 'f-priority'].forEach(function (id) {
    $(id).addEventListener('input', renderTable);
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-sort]'), function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-sort');
      sort = { key: key, dir: sort.key === key ? -sort.dir : 1 };
      renderTable();
    });
  });

  $('opp-add').addEventListener('click', function () { openDialog(null); });
  $('opp-cancel').addEventListener('click', closeDialog);
  $('opp-cancel-x').addEventListener('click', closeDialog);
  $('opp-delete').addEventListener('click', deleteCurrent);
  $('opp-form').addEventListener('submit', submitForm);
  $('opp-export-csv').addEventListener('click', exportCsv);
  $('opp-export-json').addEventListener('click', exportJson);
  $('opp-import').addEventListener('click', function () { $('opp-import-file').click(); });
  $('opp-import-file').addEventListener('change', function () {
    if (this.files && this.files[0]) importJson(this.files[0]);
    this.value = '';
  });

  // Keep several open tabs in step with each other.
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) { items = load(); render(); }
  });

  render();
})();
