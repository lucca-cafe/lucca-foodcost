/* Lucca Food Cost - app logic (vanilla JS, no build step, no backend). */
(function () {
  'use strict';

  var LS_KEY = 'lucca-foodcost-v1';
  var SEED = window.LUCCA_SEED;
  var I18N = window.LUCCA_I18N;

  var state = null;
  var lang = 'ar';
  var view = 'dashboard';
  var filters = { q: '', cat: '', status: '', sort: 'fc', iq: '' };
  var modal = null;

  /* ---------- helpers ---------- */
  function $(s, root) { return (root || document).querySelector(s); }
  function t(k) { return (I18N[lang] && I18N[lang][k]) || (I18N.en && I18N.en[k]) || k; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var NF = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
  function fmt(n) { return NF.format(isFinite(n) ? n : 0); }
  function money(n) { return fmt(Math.round((n || 0) * 100) / 100) + ' ' + (lang === 'ar' ? state.meta.currencyAr : state.meta.currency); }
  function pct(n) { return (isFinite(n) ? n : 0).toFixed(1) + '%'; }
  function today() { return new Date().toISOString().slice(0, 10); }
  function name(o) { return lang === 'ar' ? (o.ar || o.en || '') : (o.en || o.ar || ''); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var CONV = { kg: { g: 0.001, kg: 1 }, L: { ml: 0.001, L: 1 }, pc: { pc: 1 }, bunch: { bunch: 1 } };
  var UNIT_LABEL = {
    ar: { g: 'جرام', kg: 'كجم', ml: 'مل', L: 'لتر', pc: 'قطعة', bunch: 'حزمة' },
    en: { g: 'g', kg: 'kg', ml: 'ml', L: 'L', pc: 'pc', bunch: 'bunch' }
  };
  function unitLabel(u) { return (UNIT_LABEL[lang] || UNIT_LABEL.en)[u] || u; }
  function cnt(n, kind) {
    var ar = {
      items: ['صنف', 'صنفين', 'أصناف'],
      ing: ['خامة', 'خامتين', 'خامات'],
      inv: ['فاتورة', 'فاتورتين', 'فواتير'],
      lines: ['بند', 'بندين', 'بنود']
    };
    var en = { items: ['item', 'items'], ing: ['ingredient', 'ingredients'], inv: ['invoice', 'invoices'], lines: ['line', 'lines'] };
    if (lang === 'ar') {
      var a = ar[kind];
      var word = n === 1 ? a[0] : n === 2 ? a[1] : (n >= 3 && n <= 10) ? a[2] : a[0];
      return fmt(n) + ' ' + word;
    }
    var p = en[kind];
    return fmt(n) + ' ' + (n === 1 ? p[0] : p[1]);
  }

  /* ---------- data ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && d.items && d.ingredients && d.categories) return d;
      }
    } catch (e) { /* fall through to seed */ }
    return clone(SEED);
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch (e) { toast('Storage is full'); }
  }
  function commit(msg) { save(); render(); if (msg) toast(msg); }

  function ing(id) { return state.ingredients.filter(function (i) { return i.id === id; })[0]; }
  function ingPrice(i) {
    if (!i) return 0;
    if (i.history && i.history.length) return Number(i.history[i.history.length - 1].price) || 0;
    return Number(i.price) || 0;
  }
  function lineCost(l) {
    var i = ing(l.ing);
    if (!i) return 0;
    var conv = CONV[i.unit] || { pc: 1 };
    var mult = conv[l.unit] == null ? 1 : conv[l.unit];
    return (Number(l.qty) || 0) * mult * ingPrice(i) * (1 + (Number(l.waste) || 0) / 100);
  }
  function itemCost(it) { return (it.recipe || []).reduce(function (s, l) { return s + lineCost(l); }, 0); }
  function netPrice(it) {
    var p = Number(it.price) || 0;
    var vat = Number(state.settings.vatPct) || 0;
    return state.settings.pricesIncludeVat ? p / (1 + vat / 100) : p;
  }
  function metrics(it) {
    var cost = itemCost(it);
    var net = netPrice(it);
    var margin = net - cost;
    var fc = net > 0 ? (cost / net) * 100 : (cost > 0 ? 999 : 0);
    var status;
    if (!it.recipe || !it.recipe.length) status = 'none';
    else if (margin <= 0) status = 'loss';
    else if (fc > (Number(state.settings.targetFoodCost) || 35)) status = 'high';
    else status = 'ok';
    return { cost: cost, net: net, margin: margin, fc: fc, status: status };
  }
  function catName(id) {
    var c = state.categories.filter(function (x) { return x.id === id; })[0];
    return c ? name(c) : id;
  }
  function usedInCount(ingId) {
    return state.items.filter(function (it) {
      return (it.recipe || []).some(function (l) { return l.ing === ingId; });
    }).length;
  }
  function sampleCounts() {
    var s = 0, i = 0, inv = 0;
    state.ingredients.forEach(function (x) { if (x.sample) s++; });
    state.items.forEach(function (it) { (it.recipe || []).forEach(function (l) { if (l.sample) i++; }); });
    state.invoices.forEach(function (x) { if (x.sample) inv++; });
    return { ing: s, lines: i, inv: inv };
  }

  /* ---------- ui bits ---------- */
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2400);
  }
  function statusBadge(st) {
    if (st === 'none') return '<span class="badge none">' + t('noRecipe') + '</span>';
    var cls = st === 'loss' ? 'loss' : st === 'high' ? 'high' : 'ok';
    var label = st === 'loss' ? t('statusLoss') : st === 'high' ? t('statusHigh') : t('statusOk');
    return '<span class="badge ' + cls + '">' + label + '</span>';
  }
  function bar(fc, st) {
    var w = Math.max(2, Math.min(100, fc));
    return '<div class="bar ' + (st === 'loss' ? 'loss' : st === 'high' ? 'high' : '') + '"><i style="width:' + w + '%"></i></div>';
  }
  function sampleBadge(o) { return o && o.sample ? ' <span class="badge sample">' + t('sampleRow') + '</span>' : ''; }

  /* ---------- views ---------- */
  function kpi(label, value, sub, cls) {
    return '<div class="kpi ' + (cls || '') + '"><div class="label">' + label + '</div><div class="value">' + value + '</div><div class="sub">' + (sub || '') + '</div></div>';
  }

  function renderDashboard() {
    var withRecipe = state.items.filter(function (it) { return (it.recipe || []).length; });
    var mets = withRecipe.map(function (it) { return { it: it, m: metrics(it) }; });
    var avg = mets.length ? mets.reduce(function (s, x) { return s + x.m.fc; }, 0) / mets.length : 0;
    var loss = mets.filter(function (x) { return x.m.status === 'loss'; }).length;
    var high = mets.filter(function (x) { return x.m.status === 'high'; }).length;
    var target = Number(state.settings.targetFoodCost) || 35;

    var html = '<div class="kpis">';
    html += kpi(t('kpiItems'), fmt(state.items.length), t('itemsCount'));
    html += kpi(t('kpiRecipes'), '<bdi>' + fmt(withRecipe.length) + ' / ' + fmt(state.items.length) + '</bdi>', t('recipesCovered'));
    html += kpi(t('kpiAvgCost'), withRecipe.length ? pct(avg) : '-', t('target') + ' ' + pct(target), avg > target ? 'warn' : '');
    html += kpi(t('kpiLoss'), fmt(loss), t('lossWarn'), loss ? 'bad' : '');
    html += kpi(t('kpiHigh'), fmt(high), t('highWarn'), high ? 'warn' : '');
    html += '</div>';

    html += '<div class="card"><div class="card-head"><h2>' + t('worstItems') + '</h2>' +
      '<button class="btn sm" data-act="go" data-view="items">' + t('items') + '</button></div>';
    if (!mets.length) {
      html += '<p class="empty">' + t('noData') + '</p>';
    } else {
      var worst = mets.slice().sort(function (a, b) { return b.m.fc - a.m.fc; }).slice(0, 6);
      html += '<div class="table-wrap"><table><thead><tr><th>' + t('item') + '</th>' +
        '<th class="num">' + t('price') + '</th><th class="num">' + t('cost') + '</th>' +
        '<th class="num">' + t('foodCost') + '</th><th>' + t('status') + '</th></tr></thead><tbody>';
      worst.forEach(function (x) {
        html += '<tr class="clickable" data-act="open-item" data-id="' + x.it.id + '">' +
          '<td class="name-cell" data-label="' + t('item') + '"><strong>' + esc(name(x.it)) + '</strong><span>' + esc(catName(x.it.cat)) + '</span></td>' +
          '<td class="num" data-label="' + t('price') + '">' + money(x.it.price) + '</td>' +
          '<td class="num" data-label="' + t('cost') + '">' + money(x.m.cost) + '</td>' +
          '<td class="num" data-label="' + t('foodCost') + '">' + pct(x.m.fc) + '</td>' +
          '<td data-label="' + t('status') + '">' + statusBadge(x.m.status) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';

    html += '<div class="card"><div class="card-head"><h2>' + t('categoryCost') + '</h2></div>';
    var rows = '';
    state.categories.forEach(function (c) {
      var list = mets.filter(function (x) { return x.it.cat === c.id; });
      if (!list.length) return;
      var a = list.reduce(function (s, x) { return s + x.m.fc; }, 0) / list.length;
      var st = a > target ? 'high' : 'ok';
      rows += '<div class="bar-row"><div><strong>' + esc(name(c)) + '</strong> <span class="tiny muted">' +
        cnt(list.length, 'items') + '</span></div>' +
        '<div class="tiny" style="text-align:end">' + pct(a) + '</div>' +
        '<div style="grid-column:1/-1">' + bar(a, st) + '</div></div>';
    });
    html += rows || '<p class="empty">' + t('noData') + '</p>';
    html += '</div>';
    return html;
  }

  function renderItems() {
    var html = '<div class="toolbar">' +
      '<input class="grow" type="search" id="q" placeholder="' + t('search') + '" value="' + esc(filters.q) + '">' +
      '<select id="catFilter" style="max-width:220px"><option value="">' + t('allCategories') + '</option>' +
      state.categories.map(function (c) {
        return '<option value="' + c.id + '"' + (filters.cat === c.id ? ' selected' : '') + '>' + esc(name(c)) + '</option>';
      }).join('') + '</select>' +
      '<select id="statusFilter" style="max-width:200px">' +
      [['', t('allStatus')], ['none', t('noRecipe')], ['ok', t('statusOk')], ['high', t('statusHigh')], ['loss', t('statusLoss')]].map(function (o) {
        return '<option value="' + o[0] + '"' + (filters.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select>' +
      '<select id="sortBy" style="max-width:220px">' +
      [['fc', t('foodCost')], ['name', t('item')], ['price', t('price')], ['margin', t('margin')]].map(function (o) {
        return '<option value="' + o[0] + '"' + (filters.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>';

    var q = filters.q.trim().toLowerCase();
    var list = state.items.filter(function (it) {
      if (filters.cat && it.cat !== filters.cat) return false;
      if (q && (it.ar + ' ' + it.en).toLowerCase().indexOf(q) < 0) return false;
      if (filters.status && metrics(it).status !== filters.status) return false;
      return true;
    }).map(function (it) { return { it: it, m: metrics(it) }; });

    list.sort(function (a, b) {
      if (filters.sort === 'name') return name(a.it).localeCompare(name(b.it), lang);
      if (filters.sort === 'price') return b.it.price - a.it.price;
      if (filters.sort === 'margin') return a.m.margin - b.m.margin;
      return b.m.fc - a.m.fc;
    });

    html += '<div class="card" style="padding:0;overflow:hidden"><div class="table-wrap"><table><thead><tr>' +
      '<th>' + t('item') + '</th><th class="num">' + t('price') + '</th><th class="num">' + t('cost') + '</th>' +
      '<th class="num">' + t('margin') + '</th><th class="num">' + t('foodCost') + '</th><th>' + t('recipe') + '</th><th>' + t('status') + '</th></tr></thead><tbody>';

    list.forEach(function (x) {
      var n = (x.it.recipe || []).length;
      html += '<tr class="clickable" data-act="open-item" data-id="' + x.it.id + '">' +
        '<td class="name-cell" data-label="' + t('item') + '"><strong>' + esc(name(x.it)) + '</strong><span>' + esc(catName(x.it.cat)) + '</span></td>' +
        '<td class="num" data-label="' + t('price') + '">' + money(x.it.price) + '</td>' +
        '<td class="num" data-label="' + t('cost') + '">' + (n ? money(x.m.cost) : '-') + '</td>' +
        '<td class="num" data-label="' + t('margin') + '">' + (n ? money(x.m.margin) : '-') + '</td>' +
        '<td class="num" data-label="' + t('foodCost') + '">' + (n ? pct(x.m.fc) : '-') + '</td>' +
        '<td data-label="' + t('recipe') + '">' + (n ? '<span class="badge count">' + cnt(n, 'ing') + '</span>' : '<span class="badge none">' + t('noRecipe') + '</span>') + '</td>' +
        '<td data-label="' + t('status') + '">' + statusBadge(x.m.status) + '</td></tr>';
    });
    html += '</tbody></table></div>' + (list.length ? '' : '<p class="empty">' + t('noData') + '</p>') + '</div>';
    return html;
  }

  function renderIngredients() {
    var html = '<div class="toolbar"><input class="grow" type="search" id="ingq" placeholder="' + t('search') + '" value="' + esc(filters.iq) + '">' +
      '<button class="btn primary" data-act="new-ing">+ ' + t('addIngredient') + '</button></div>';
    var q = filters.iq.trim().toLowerCase();
    var list = state.ingredients.filter(function (i) {
      return !q || (i.ar + ' ' + i.en + ' ' + (i.supplier || '')).toLowerCase().indexOf(q) >= 0;
    });
    html += '<div class="card" style="padding:0;overflow:hidden"><div class="table-wrap"><table><thead><tr>' +
      '<th>' + t('item') + '</th><th>' + t('unit') + '</th><th class="num">' + t('unitPrice') + '</th>' +
      '<th>' + t('supplier') + '</th><th class="num">' + t('usedIn') + '</th><th>' + t('updated') + '</th><th></th></tr></thead><tbody>';
    list.forEach(function (i) {
      html += '<tr>' +
        '<td class="name-cell" data-label="' + t('item') + '"><strong>' + esc(name(i)) + sampleBadge(i) + '</strong><span>' + esc(lang === 'ar' ? i.en : i.ar) + '</span></td>' +
        '<td data-label="' + t('unit') + '">' + unitLabel(i.unit) + '</td>' +
        '<td class="num" data-label="' + t('unitPrice') + '"><input type="number" step="0.01" min="0" style="max-width:120px;text-align:end" value="' + ingPrice(i) + '" data-act="set-price" data-id="' + i.id + '"></td>' +
        '<td data-label="' + t('supplier') + '">' + esc(i.supplier || '-') + '</td>' +
        '<td class="num" data-label="' + t('usedIn') + '">' + fmt(usedInCount(i.id)) + '</td>' +
        '<td data-label="' + t('updated') + '"><span class="small muted">' + esc(i.updated || '-') + '</span></td>' +
        '<td><button class="btn sm" data-act="history" data-id="' + i.id + '">' + t('priceHistory') + '</button></td></tr>';
    });
    html += '</tbody></table></div>' + (list.length ? '' : '<p class="empty">' + t('noData') + '</p>') + '</div>';
    return html;
  }

  function renderInvoices() {
    var html = '<div class="toolbar"><button class="btn primary" data-act="new-invoice">+ ' + t('newInvoice') + '</button>' +
      '<span class="small muted">' + t('invoicePhotoNote') + '</span></div>';
    html += '<div class="card"><p class="small muted" style="margin-bottom:12px">' + t('invoiceNote') + '</p>' +
      '<div class="table-wrap"><table><thead><tr><th>' + t('invoiceNumber') + '</th><th>' + t('supplier') + '</th>' +
      '<th>' + t('date') + '</th><th class="num">' + t('lines') + '</th><th class="num">' + t('total') + '</th><th></th></tr></thead><tbody>';
    var list = state.invoices.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    list.forEach(function (inv) {
      var total = (inv.lines || []).reduce(function (s, l) { return s + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0); }, 0);
      html += '<tr><td data-label="' + t('invoiceNumber') + '"><strong>' + esc(inv.number || '-') + '</strong>' + sampleBadge(inv) + '</td>' +
        '<td data-label="' + t('supplier') + '">' + esc(inv.supplier || '-') + '</td>' +
        '<td data-label="' + t('date') + '">' + esc(inv.date || '-') + '</td>' +
        '<td class="num" data-label="' + t('lines') + '">' + cnt((inv.lines || []).length, 'lines') + '</td>' +
        '<td class="num" data-label="' + t('total') + '">' + money(total) + '</td>' +
        '<td><button class="btn sm" data-act="open-invoice" data-id="' + inv.id + '">' + t('edit') + '</button></td></tr>';
    });
    html += '</tbody></table></div>' + (list.length ? '' : '<p class="empty">' + t('noData') + '</p>') + '</div>';
    return html;
  }

  function renderSettings() {
    var s = state.settings;
    var counts = sampleCounts();
    var withRecipe = state.items.filter(function (it) { return (it.recipe || []).length; }).length;
    var html = '<div class="card"><div class="card-head"><h2>' + t('settings') + '</h2></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px">' +
      '<label class="field">' + t('targetFoodCost') + '<input type="number" min="1" max="99" step="1" value="' + (s.targetFoodCost || 35) + '" data-act="set-target"></label>' +
      '<label class="field">' + t('vat') + '<input type="number" min="0" max="30" step="1" value="' + (s.vatPct || 0) + '" data-act="set-vat"></label>' +
      '<label class="field">' + t('currency') + '<input type="text" value="' + esc(state.meta.currency) + '" data-act="set-currency"></label>' +
      '<label class="field">' + t('language') + '<select data-act="set-lang"><option value="ar"' + (lang === 'ar' ? ' selected' : '') + '>العربية</option><option value="en"' + (lang === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      '</div>' +
      '<label style="display:flex;gap:9px;align-items:center;margin-top:12px;font-size:14px"><input type="checkbox" data-act="set-vat-included"' + (s.pricesIncludeVat ? ' checked' : '') + '> ' + t('pricesIncludeVat') + '</label>' +
      '</div>';

    html += '<div class="card"><div class="card-head"><h2>' + t('dataSection') + '</h2></div>' +
      '<p class="small muted" style="margin-bottom:12px">' + t('appInfo') + '</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button class="btn" data-act="export">' + t('backup') + '</button>' +
      '<button class="btn" data-act="import">' + t('restore') + '</button>' +
      '<button class="btn danger" data-act="reset">' + t('resetSample') + '</button></div>' +
      '<p class="small muted" style="margin-top:12px"><bdi>' + fmt(withRecipe) + ' / ' + fmt(state.items.length) + '</bdi> ' + cnt(state.items.length, 'items') + ' · ' +
      cnt(state.ingredients.length, 'ing') + ' · ' + cnt(state.invoices.length, 'inv') + ' · ' +
      t('sampleData') + ': ' + fmt(counts.ing) + ' / ' + fmt(counts.inv) + '</p></div>';

    html += '<div class="card"><div class="card-head"><h2>' + t('dataChecklist') + '</h2></div><ul class="checklist">' +
      [t('checklist1'), t('checklist2'), t('checklist3'), t('checklist4')].map(function (x, i) {
        return '<li><span class="n">' + (i + 1) + '</span><span>' + x + '</span></li>';
      }).join('') + '</ul></div>';
    return html;
  }

  /* ---------- modal ---------- */
  function renderModal() {
    var box = $('#modal');
    if (!modal) { box.hidden = true; box.innerHTML = ''; return; }
    var body = '', head = '', foot = '';
    if (modal.type === 'item') {
      var it = modal.item;
      var m = metrics(it);
      var target = Number(state.settings.targetFoodCost) || 35;
      head = '<div><h2>' + esc(name(it)) + '</h2><p class="small muted">' + esc(catName(it.cat)) + '</p></div>';
      body += '<label class="field" style="max-width:220px">' + t('price') + '<input type="number" min="0" step="1" value="' + (it.price || 0) + '" data-act="m-price"></label>';
      body += '<div><div class="card-head"><h3>' + t('recipe') + '</h3><button class="btn sm" data-act="m-add-line">+ ' + t('addLine') + '</button></div>';
      if (!(it.recipe || []).length) {
        body += '<p class="empty">' + t('emptyRecipe') + '</p>';
      } else {
        body += '<div class="recipe-line recipe-head"><div>' + t('ingredients') + '</div><div>' + t('qty') + '</div><div>' + t('unit') + '</div><div>' + t('waste') + '</div><div class="lc">' + t('lineCost') + '</div><div></div></div>';
        it.recipe.forEach(function (l, idx) {
          var i = ing(l.ing);
          var units = i ? Object.keys(CONV[i.unit] || { pc: 1 }) : ['pc'];
          body += '<div class="recipe-line">' +
            '<div class="f"><span class="fl">' + t('ingredients') + '</span><select data-act="m-line-ing" data-idx="' + idx + '">' + state.ingredients.map(function (x) {
              return '<option value="' + x.id + '"' + (x.id === l.ing ? ' selected' : '') + '>' + esc(name(x)) + '</option>';
            }).join('') + '</select></div>' +
            '<div class="f"><span class="fl">' + t('qty') + '</span><input type="number" min="0" step="0.001" value="' + (l.qty || 0) + '" data-act="m-line-qty" data-idx="' + idx + '"></div>' +
            '<div class="f"><span class="fl">' + t('unit') + '</span><select data-act="m-line-unit" data-idx="' + idx + '">' + units.map(function (u) {
              return '<option value="' + u + '"' + (u === l.unit ? ' selected' : '') + '>' + unitLabel(u) + '</option>';
            }).join('') + '</select></div>' +
            '<div class="f"><span class="fl">' + t('waste') + '</span><input type="number" min="0" step="0.5" value="' + (l.waste || 0) + '" data-act="m-line-waste" data-idx="' + idx + '"></div>' +
            '<div class="lc">' + money(lineCost(l)) + '</div>' +
            '<button class="btn sm icon rm" data-act="m-del-line" data-idx="' + idx + '" title="' + t('remove') + '">x</button></div>';
        });
      }
      body += '</div>';
      body += '<div class="totals">' +
        '<div><div class="t">' + t('cost') + '</div><div class="v">' + money(m.cost) + '</div></div>' +
        '<div><div class="t">' + t('netPrice') + '</div><div class="v">' + money(m.net) + '</div></div>' +
        '<div><div class="t">' + t('margin') + '</div><div class="v">' + money(m.margin) + '</div></div>' +
        '<div><div class="t">' + t('foodCost') + '</div><div class="v">' + pct(m.fc) + '</div></div></div>';
      if (it.recipe && it.recipe.length && m.fc > target) {
        var suggested = Math.ceil((m.cost / (target / 100)) / 5) * 5;
        body += '<div class="suggest"><span>' + t('suggestedPrice') + ' (' + pct(target) + '): <strong>' + money(suggested) + '</strong></span>' +
          '<button class="btn sm primary" data-act="m-use-suggested" data-price="' + suggested + '">' + t('useSuggested') + '</button></div>';
      }
      foot = '<button class="btn" data-act="m-close">' + t('cancel') + '</button><button class="btn primary" data-act="m-save-item">' + t('save') + '</button>';
    } else if (modal.type === 'ing') {
      var d = modal.draft;
      head = '<div><h2>' + t('addIngredient') + '</h2></div>';
      body = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' +
        '<label class="field">' + t('nameAr') + '<input type="text" value="' + esc(d.ar) + '" data-act="i-ar"></label>' +
        '<label class="field">' + t('nameEn') + '<input type="text" value="' + esc(d.en) + '" data-act="i-en"></label>' +
        '<label class="field">' + t('unit') + '<select data-act="i-unit">' + ['kg', 'L', 'pc', 'bunch'].map(function (u) {
          return '<option value="' + u + '"' + (d.unit === u ? ' selected' : '') + '>' + unitLabel(u) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="field">' + t('unitPrice') + '<input type="number" min="0" step="0.01" value="' + (d.price || 0) + '" data-act="i-price"></label>' +
        '<label class="field" style="grid-column:1/-1">' + t('supplier') + '<input type="text" value="' + esc(d.supplier || '') + '" data-act="i-supplier"></label></div>';
      foot = '<button class="btn" data-act="m-close">' + t('cancel') + '</button><button class="btn primary" data-act="m-save-ing">' + t('save') + '</button>';
    } else if (modal.type === 'history') {
      var h = ing(modal.id);
      head = '<div><h2>' + esc(h ? name(h) : '') + '</h2><p class="small muted">' + t('priceHistory') + '</p></div>';
      body = '<div class="table-wrap"><table><thead><tr><th>' + t('date') + '</th><th class="num">' + t('unitPrice') + '</th><th>' + t('invoices') + '</th></tr></thead><tbody>' +
        ((h && h.history) || []).slice().reverse().map(function (e) {
          return '<tr><td data-label="' + t('date') + '">' + esc(e.date) + '</td><td class="num" data-label="' + t('unitPrice') + '">' + money(e.price) + '</td><td data-label="' + t('invoices') + '">' + esc(e.invoice || '-') + sampleBadge(e) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      foot = '<button class="btn" data-act="m-close">' + t('close') + '</button>';
    } else if (modal.type === 'invoice') {
      var inv = modal.draft;
      var total = (inv.lines || []).reduce(function (s, l) { return s + (Number(l.qty) || 0) * (Number(l.unitPrice) || 0); }, 0);
      head = '<div><h2>' + (modal.isNew ? t('newInvoice') : t('invoiceNumber') + ' ' + esc(inv.number || '')) + '</h2></div>';
      body = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">' +
        '<label class="field">' + t('invoiceNumber') + '<input type="text" value="' + esc(inv.number || '') + '" data-act="v-number"></label>' +
        '<label class="field">' + t('supplier') + '<input type="text" value="' + esc(inv.supplier || '') + '" data-act="v-supplier"></label>' +
        '<label class="field">' + t('date') + '<input type="date" value="' + esc(inv.date || today()) + '" data-act="v-date"></label></div>';
      body += '<div><div class="card-head"><h3>' + t('lines') + '</h3><button class="btn sm" data-act="v-add-line">+ ' + t('addLine') + '</button></div>';
      (inv.lines || []).forEach(function (l, idx) {
        var i = ing(l.ing);
        body += '<div class="recipe-line">' +
          '<div class="f"><span class="fl">' + t('ingredients') + '</span><select data-act="v-line-ing" data-idx="' + idx + '">' + state.ingredients.map(function (x) {
            return '<option value="' + x.id + '"' + (x.id === l.ing ? ' selected' : '') + '>' + esc(name(x)) + '</option>';
          }).join('') + '</select></div>' +
          '<div class="f"><span class="fl">' + t('qty') + ' (' + (i ? unitLabel(i.unit) : '') + ')</span><input type="number" min="0" step="0.01" value="' + (l.qty || 0) + '" data-act="v-line-qty" data-idx="' + idx + '"></div>' +
          '<div class="f"><span class="fl">' + t('unitPrice') + '</span><input type="number" min="0" step="0.01" value="' + (l.unitPrice || 0) + '" data-act="v-line-price" data-idx="' + idx + '"></div>' +
          '<div class="lc">' + money((Number(l.qty) || 0) * (Number(l.unitPrice) || 0)) + '</div>' +
          '<button class="btn sm icon rm" data-act="v-del-line" data-idx="' + idx + '">x</button></div>';
      });
      body += '</div>';
      body += '<div class="totals"><div><div class="t">' + t('total') + '</div><div class="v">' + money(total) + '</div></div></div>';
      foot = '<button class="btn" data-act="m-close">' + t('cancel') + '</button><button class="btn primary" data-act="v-save">' + t('save') + '</button>';
    }
    box.innerHTML = '<div class="modal-panel"><div class="modal-head">' + head +
      '<button class="x" data-act="m-close">x</button></div><div class="modal-body">' + body + '</div>' +
      '<div class="modal-foot">' + foot + '</div></div>';
    box.hidden = false;
  }
  function closeModal() { modal = null; renderModal(); }

  /* ---------- shell ---------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = I18N[lang].dir;
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    $('#langBtn').textContent = t('langLabel');
  }
  var TITLES = {
    dashboard: ['dashboard', 'dashboardSub'],
    items: ['items', 'itemsSub'],
    ingredients: ['ingredients', 'ingredientsSub'],
    invoices: ['invoices', 'invoicesSub'],
    settings: ['settings', 'settingsSub']
  };
  function render() {
    applyI18n();
    Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-view') === view);
    });
    $('#viewTitle').textContent = t(TITLES[view][0]);
    $('#viewSub').textContent = t(TITLES[view][1]);
    var counts = sampleCounts();
    var banner = $('#sampleBanner');
    if (counts.ing || counts.inv) {
      banner.hidden = false;
      banner.innerHTML = '<span class="tiny">i</span><span><strong>' + t('sampleData') + '.</strong> ' + t('sampleBanner') + '</span>';
    } else { banner.hidden = true; banner.innerHTML = ''; }
    $('#view').innerHTML = view === 'dashboard' ? renderDashboard()
      : view === 'items' ? renderItems()
      : view === 'ingredients' ? renderIngredients()
      : view === 'invoices' ? renderInvoices()
      : renderSettings();
  }

  /* ---------- actions ---------- */
  function setView(v) { view = v; render(); window.scrollTo(0, 0); }

  function onSetPrice(id, val) {
    var i = ing(id);
    if (!i) return;
    var p = Math.max(0, Number(val) || 0);
    if (p === ingPrice(i)) return;
    i.history = i.history || [];
    i.history.push({ date: today(), price: p, invoice: null });
    i.price = p;
    i.updated = today();
    commit(t('saved'));
  }

  function newInvoiceDraft() {
    var f = state.ingredients[0];
    return { id: 'inv-' + Date.now(), number: '', supplier: '', date: today(), lines: [{ ing: f ? f.id : '', qty: 0, unitPrice: f ? ingPrice(f) : 0 }] };
  }

  function saveInvoice(draft) {
    var lines = (draft.lines || []).filter(function (l) { return l.ing && (Number(l.qty) || 0) > 0; });
    if (!lines.length) { toast(t('noData')); return; }
    var record = {
      id: draft.id, number: draft.number, supplier: draft.supplier, date: draft.date || today(), sample: false,
      lines: lines.map(function (l) {
        return { ing: l.ing, qty: Number(l.qty) || 0, unit: (ing(l.ing) || {}).unit, unitPrice: Number(l.unitPrice) || 0 };
      })
    };
    var existing = state.invoices.filter(function (x) { return x.id === draft.id; })[0];
    if (existing) state.invoices[state.invoices.indexOf(existing)] = record;
    else state.invoices.push(record);
    record.lines.forEach(function (l) {
      var i = ing(l.ing);
      if (!i) return;
      i.history = i.history || [];
      i.history.push({ date: record.date, price: Number(l.unitPrice) || 0, invoice: record.number || record.id });
      i.price = Number(l.unitPrice) || 0;
      i.updated = record.date;
      if (record.supplier) i.supplier = record.supplier;
      i.sample = false;
    });
    closeModal();
    commit(t('saved'));
  }

  function exportJson() {
    var blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'lucca-foodcost-' + today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    toast(t('exported'));
  }
  function importJson(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(String(fr.result));
        if (!d || !d.items || !d.ingredients || !d.categories) throw new Error('bad');
        state = d;
        lang = (state.settings && state.settings.lang) || lang;
        commit(t('imported'));
      } catch (e) { toast(t('importFailed')); }
    };
    fr.readAsText(file);
  }
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'ar';
    state.settings.lang = lang;
    save();
    render();
    if (modal) renderModal();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    var idx = Number(el.getAttribute('data-idx'));

    if (act === 'go') { setView(el.getAttribute('data-view')); return; }
    if (act === 'open-item') { modal = { type: 'item', item: clone(state.items.filter(function (x) { return x.id === id; })[0]) }; renderModal(); return; }
    if (act === 'history') { modal = { type: 'history', id: id }; renderModal(); return; }
    if (act === 'new-ing') { modal = { type: 'ing', draft: { ar: '', en: '', unit: 'kg', price: 0, supplier: '' } }; renderModal(); return; }
    if (act === 'new-invoice') { modal = { type: 'invoice', draft: newInvoiceDraft(), isNew: true }; renderModal(); return; }
    if (act === 'open-invoice') {
      modal = { type: 'invoice', draft: clone(state.invoices.filter(function (x) { return x.id === id; })[0]), isNew: false };
      renderModal(); return;
    }
    if (act === 'm-close') { closeModal(); return; }
    if (act === 'export') { exportJson(); return; }
    if (act === 'import') { $('#importFile').click(); return; }
    if (act === 'reset') {
      if (window.confirm(t('confirmReset'))) {
        state = clone(SEED);
        lang = (state.settings && state.settings.lang) || 'ar';
        commit(t('resetDone'));
      }
      return;
    }
    if (act === 'm-add-line') {
      if (!state.ingredients.length) return;
      modal.item.recipe = modal.item.recipe || [];
      var first = state.ingredients[0];
      modal.item.recipe.push({ ing: first.id, qty: 1, unit: Object.keys(CONV[first.unit] || { pc: 1 })[0], waste: 0 });
      renderModal(); return;
    }
    if (act === 'm-del-line') { modal.item.recipe.splice(idx, 1); renderModal(); return; }
    if (act === 'm-use-suggested') { modal.item.price = Number(el.getAttribute('data-price')) || modal.item.price; renderModal(); return; }
    if (act === 'm-save-item') {
      var src = state.items.filter(function (x) { return x.id === modal.item.id; })[0];
      var clean = modal.item;
      clean.recipe = (clean.recipe || []).filter(function (l) { return l.ing; });
      state.items[state.items.indexOf(src)] = clean;
      closeModal(); commit(t('saved')); return;
    }
    if (act === 'm-save-ing') {
      var d = modal.draft;
      if (!d.ar && !d.en) { toast(t('noData')); return; }
      state.ingredients.push({
        id: 'ing-' + Date.now(), ar: d.ar || d.en, en: d.en || d.ar, unit: d.unit,
        price: Number(d.price) || 0, supplier: d.supplier || '', updated: today(), sample: false,
        history: [{ date: today(), price: Number(d.price) || 0, invoice: null }]
      });
      closeModal(); commit(t('added')); return;
    }
    if (act === 'v-add-line') {
      var f = state.ingredients[0];
      modal.draft.lines.push({ ing: f ? f.id : '', qty: 0, unitPrice: f ? ingPrice(f) : 0 });
      renderModal(); return;
    }
    if (act === 'v-del-line') { modal.draft.lines.splice(idx, 1); renderModal(); return; }
    if (act === 'v-save') { saveInvoice(modal.draft); return; }
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    var actEl = el.closest('[data-act]');
    var act = actEl ? actEl.getAttribute('data-act') : null;

    if (el.id === 'catFilter') { filters.cat = el.value; $('#view').innerHTML = renderItems(); return; }
    if (el.id === 'statusFilter') { filters.status = el.value; $('#view').innerHTML = renderItems(); return; }
    if (el.id === 'sortBy') { filters.sort = el.value; $('#view').innerHTML = renderItems(); return; }
    if (el.id === 'importFile' && el.files && el.files[0]) { importJson(el.files[0]); el.value = ''; return; }
    if (!act) return;
    var id = actEl.getAttribute('data-id');
    var idx = Number(actEl.getAttribute('data-idx'));

    if (act === 'set-price') { onSetPrice(id, el.value); return; }
    if (act === 'set-target') { state.settings.targetFoodCost = Number(el.value) || 35; commit(t('saved')); return; }
    if (act === 'set-vat') { state.settings.vatPct = Number(el.value) || 0; commit(t('saved')); return; }
    if (act === 'set-vat-included') { state.settings.pricesIncludeVat = !!el.checked; commit(t('saved')); return; }
    if (act === 'set-currency') { state.meta.currency = (el.value || 'EGP').toUpperCase(); commit(t('saved')); return; }
    if (act === 'set-lang') { setLang(el.value); return; }

    if (act === 'm-price') { modal.item.price = Number(el.value) || 0; renderModal(); return; }
    if (act === 'm-line-ing') {
      modal.item.recipe[idx].ing = el.value;
      var i = ing(el.value);
      modal.item.recipe[idx].unit = Object.keys(CONV[i.unit] || { pc: 1 })[0];
      renderModal(); return;
    }
    if (act === 'm-line-qty') { modal.item.recipe[idx].qty = Number(el.value) || 0; renderModal(); return; }
    if (act === 'm-line-unit') { modal.item.recipe[idx].unit = el.value; renderModal(); return; }
    if (act === 'm-line-waste') { modal.item.recipe[idx].waste = Number(el.value) || 0; renderModal(); return; }

    if (act === 'i-ar') { modal.draft.ar = el.value; return; }
    if (act === 'i-en') { modal.draft.en = el.value; return; }
    if (act === 'i-unit') { modal.draft.unit = el.value; return; }
    if (act === 'i-price') { modal.draft.price = Number(el.value) || 0; return; }
    if (act === 'i-supplier') { modal.draft.supplier = el.value; return; }

    if (act === 'v-number') { modal.draft.number = el.value; return; }
    if (act === 'v-supplier') { modal.draft.supplier = el.value; return; }
    if (act === 'v-date') { modal.draft.date = el.value; return; }
    if (act === 'v-line-ing') {
      modal.draft.lines[idx].ing = el.value;
      modal.draft.lines[idx].unitPrice = ingPrice(ing(el.value));
      renderModal(); return;
    }
    if (act === 'v-line-qty') { modal.draft.lines[idx].qty = Number(el.value) || 0; renderModal(); return; }
    if (act === 'v-line-price') { modal.draft.lines[idx].unitPrice = Number(el.value) || 0; renderModal(); return; }
  });

  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.id === 'q') { filters.q = el.value; $('#view').innerHTML = renderItems(); $('#q').focus(); }
    if (el.id === 'ingq') { filters.iq = el.value; $('#view').innerHTML = renderIngredients(); $('#ingq').focus(); }
  });

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    state = load();
    lang = (state.settings && state.settings.lang) || 'ar';
    var params = new URLSearchParams(location.search);
    if (params.get('lang')) lang = params.get('lang') === 'en' ? 'en' : 'ar';
    var v0 = params.get('view');
    if (v0 && TITLES[v0]) view = v0;
    Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (b) {
      b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
    });
    $('#langBtn').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
    $('#modal').addEventListener('click', function (ev) { if (ev.target.id === 'modal') closeModal(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && modal) closeModal(); });
    var openId = params.get('open');
    if (openId) {
      var target = state.items.filter(function (x) { return x.id === openId; })[0];
      if (target) modal = { type: 'item', item: clone(target) };
    }
    if (params.get('invoice') === 'new') modal = { type: 'invoice', draft: newInvoiceDraft(), isNew: true };
    render();
    if (modal) renderModal();
  });
})();
