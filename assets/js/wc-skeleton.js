/* 统一页内骨架 · #wc-meta-bar + 页头/描述/跨载体链接公共器（SCRIPT-MINER-CL549 / CL601）
   CL601 新增：setPageHeader（#pageTitle data-* → document.title + 对侧外链 + 刷新描述）、
   setRefreshDesc、crossLink（file:// / 9090 源目录 / 发布扁平页自适应）。
   口径 = hermes-manager CL088 C4a：底部时效条形如
     「共 <N> 条 · 数据生成: <时间> · <自有补充> [⚠️ 数据偏旧（>H 小时未刷新）]」
   用法（页面数据到位后调用一次）：
     WCSkeleton.setMeta({total: 123, total_unit: ' 条', generated_at: '2026-12-18 09:00',
                         extra: '…', stale_hours: 24, empty: '无数据时效字段'})
   约束：只用 createElement + textContent（不拼 innerHTML）；#wc-meta-bar 缺失时静默返回。 */
(function (w) {
  if (w.WCSkeleton && w.WCSkeleton.setMeta) { return; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text !== undefined && text !== null) { n.textContent = String(text); }
    return n;
  }

  function sep(bar) {
    bar.appendChild(el('span', 'wc-sep', '·'));
  }

  function parseTs(s) {
    if (s === undefined || s === null) { return null; }
    var t = Date.parse(String(s).replace(' ', 'T'));
    return isNaN(t) ? null : t;
  }

  w.WCSkeleton = {
    setMeta: function (o) {
      o = o || {};
      var bar = document.getElementById('wc-meta-bar');
      if (!bar) { return; }
      bar.textContent = '';
      var n = 0;
      if (o.total !== undefined && o.total !== null) {
        bar.appendChild(el('span', null, (o.total_label || '共') + ' '));
        var tot = el('span', null, o.total);
        tot.id = 'wc-total';
        bar.appendChild(tot);
        bar.appendChild(el('span', null, o.total_unit || ' 条'));
        n = 1;
      }
      if (o.generated_at) {
        if (n) { sep(bar); }
        bar.appendChild(el('span', null, o.generated_label || '数据生成: '));
        var g = el('span', null, o.generated_at);
        g.id = 'wc-generated';
        bar.appendChild(g);
        n = 1;
      }
      if (o.extra) {
        if (n) { sep(bar); }
        bar.appendChild(el('span', null, o.extra));
        n = 1;
      }
      if (o.extra_el) {
        if (n) { sep(bar); }
        bar.appendChild(o.extra_el);
        n = 1;
      }
      if (o.stale_hours && o.generated_at) {
        var t = parseTs(o.generated_at);
        if (t !== null && (Date.now() - t) > o.stale_hours * 3600 * 1000) {
          bar.appendChild(el('span', 'wc-stale', ' ⚠️ 数据偏旧（>' + o.stale_hours + ' 小时未刷新）'));
        }
      }
      if (!n && o.empty) {
        bar.appendChild(el('span', null, o.empty));
      }
    },

    /* CL601：跨载体页面链接（file:// / 9090 源目录 / 发布扁平页） */
    crossLink: function (map, params) {
      map = map || {};
      var isFile = location.protocol === 'file:';
      var repoLayout = /(^|\/)(efficiency|projects)\//.test(location.pathname || '');
      var base = isFile ? (map.file || '#')
        : (repoLayout ? (map.repo || map.flat || '#') : (map.flat || '#'));
      if (!params) { return base; }
      if (typeof params === 'string') { return base + '?' + params; }
      var qs = [];
      Object.keys(params).forEach(function (k) {
        if (params[k] !== '' && params[k] !== undefined && params[k] !== null) {
          qs.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
        }
      });
      return qs.length ? base + '?' + qs.join('&') : base;
    },

    /* CL601：表格描述统一为「数据刷新时间 + 手工刷新指令」 */
    setRefreshDesc: function (o) {
      o = o || {};
      var box = document.querySelector(o.selector || '.table-desc');
      if (!box) { return; }
      box.textContent = '';
      box.appendChild(el('span', 'wc-desc-label', '数据刷新时间：'));
      box.appendChild(el('span', 'wc-desc-time', o.updatedAt || '未知'));
      if (o.cmd) {
        box.appendChild(el('span', 'wc-desc-sep', ' · '));
        box.appendChild(el('span', 'wc-desc-label', '手工刷新：'));
        box.appendChild(el('code', 'wc-desc-cmd', o.cmd));
      }
    },

    /* CL601：统一页头 —— 读 #pageTitle 的 data-page/data-version/data-date 生成 document.title，
       同步对侧外链按钮与刷新描述。opts: {peer:{href,label}, refreshCmd, updatedAt,
       titleSelector, peerLinkSelector, descSelector} */
    setPageHeader: function (o) {
      o = o || {};
      var h = document.querySelector(o.titleSelector || '#pageTitle');
      if (h) {
        var page = String(h.getAttribute('data-page') || '');
        var ver = String(h.getAttribute('data-version') || '').replace(/^v/i, '');
        var shortVer = ver.split('.').slice(0, 2).join('.');
        var date = String(h.getAttribute('data-date') || '').replace(/[^0-9]/g, '').slice(0, 8);
        if (page) {
          document.title = page + (shortVer ? ' · v' + shortVer : '') +
            (date ? '(' + date + ')' : '');
        }
      }
      var a = document.querySelector(o.peerLinkSelector || '#peerLinkBtn');
      if (a && o.peer) {
        if (o.peer.href) { a.href = o.peer.href; }
        if (o.peer.label) { a.title = o.peer.label; }
        if (o.peer.icon) { a.textContent = o.peer.icon; }
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      w.WCSkeleton.setRefreshDesc({
        selector: o.descSelector,
        cmd: o.refreshCmd,
        updatedAt: o.updatedAt
      });
    }
  };

  /* ═══════════════════════════════════════════
     CL608：公共搜索表达式 + Quick Search（三页共用）
     口径：| = 或，& 与空格 = 并，& 优先（a & b | c = (a AND b) OR c）
     ═══════════════════════════════════════════ */
  function escHtml(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  w.WCSkeleton.parseSearchExpr = function (raw) {
    var q = String(raw || '').trim().toLowerCase();
    if (!q) { return []; }
    return q.split('|').map(function (part) {
      return part.split(/[&\s]+/).map(function (t) { return t.trim(); }).filter(Boolean);
    }).filter(function (g) { return g.length; });
  };

  w.WCSkeleton.exprTerms = function (expr) {
    var terms = [];
    (expr || []).forEach(function (g) {
      (g || []).forEach(function (t) { if (terms.indexOf(t) === -1) { terms.push(t); } });
    });
    return terms;
  };

  /* 纯文本 haystack 匹配（大小写不敏感子串；| 或组任一命中，组内 & 全部命中） */
  w.WCSkeleton.matchText = function (hay, expr) {
    if (!expr || !expr.length) { return true; }
    var s = String(hay === undefined || hay === null ? '' : hay).toLowerCase();
    return expr.some(function (terms) {
      return terms.every(function (t) { return s.indexOf(t) !== -1; });
    });
  };

  w.WCSkeleton.highlightHtml = function (text, terms) {
    text = String(text === undefined || text === null ? '' : text);
    terms = (terms || []).filter(Boolean);
    if (!terms.length) { return escHtml(text); }
    var uniq = [];
    terms.forEach(function (t) { t = String(t).toLowerCase(); if (uniq.indexOf(t) === -1) { uniq.push(t); } });
    uniq.sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('(' + uniq.map(function (t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('|') + ')', 'gi');
    var parts = text.split(re), out = '';
    for (var i = 0; i < parts.length; i++) {
      out += (i % 2 === 1) ? '<mark class="qs-hl">' + escHtml(parts[i]) + '</mark>' : escHtml(parts[i]);
    }
    return out;
  };

  /* 创建 Cmd+F / Ctrl+F Quick Search 弹层控制器
     opts: { showSearch: bool|fn, headerInputId, limit,
             getItems(expr) -> items[], getResult(item, terms) -> {main, sub},
             onChoose(item), exposeGlobal(默认 true), bindGlobal(默认 true) } */
  w.WCSkeleton.createQuickSearch = function (opts) {
    opts = opts || {};
    var overlay = document.getElementById(opts.overlayId || 'qsOverlay');
    var input = document.getElementById(opts.inputId || 'qsInput');
    var listEl = document.getElementById(opts.resultsId || 'qsResults');
    var cntEl = document.getElementById(opts.countId || 'qsMatchCount');
    var headerInput = document.getElementById(opts.headerInputId || 'searchInput');
    var limit = opts.limit || 20;

    function canShow() {
      return typeof opts.showSearch === 'function' ? !!opts.showSearch() : opts.showSearch !== false;
    }

    var qs = {
      overlay: overlay,
      input: input,
      active: false,
      results: [],
      selected: 0,
      _headerSnapshot: '',

      open: function () {
        if (!canShow() || !overlay || !input) { return; }
        this._headerSnapshot = headerInput ? headerInput.value : '';
        this.input.value = this._headerSnapshot;
        overlay.classList.add('active');
        this.active = true;
        this.refresh();
        var self = this;
        setTimeout(function () { self.input.focus(); self.input.select(); }, 80);
      },

      close: function () {
        if (headerInput) { headerInput.value = this._headerSnapshot; }
        if (overlay) { overlay.classList.remove('active'); }
        this.active = false;
        this.results = [];
        this.selected = 0;
        if (listEl) { listEl.innerHTML = ''; listEl.classList.remove('active'); }
      },

      refresh: function () {
        if (!input) { return; }
        var expr = w.WCSkeleton.parseSearchExpr(input.value);
        if (!expr.length) {
          this.results = [];
          this.selected = 0;
          if (listEl) { listEl.innerHTML = ''; listEl.classList.remove('active'); }
          if (cntEl) { cntEl.textContent = ''; }
          return;
        }
        var terms = w.WCSkeleton.exprTerms(expr);
        var all = opts.getItems ? (opts.getItems(expr) || []) : [];
        this.results = all.slice(0, limit);
        this.selected = 0;
        if (cntEl) {
          cntEl.textContent = '匹配 ' + all.length + ' 条' + (all.length > limit ? ' · 显示前 ' + limit : '');
        }
        if (!listEl) { return; }
        if (!this.results.length) {
          listEl.innerHTML = '<div class="qs-empty">无匹配结果</div>';
          listEl.classList.add('active');
          return;
        }
        var self = this;
        listEl.innerHTML = this.results.map(function (item, pos) {
          var r = opts.getResult ? (opts.getResult(item, terms) || {}) : { main: String(item), sub: '' };
          return '<div class="qs-result-item' + (pos === self.selected ? ' selected' : '') + '"' +
            ' onclick="quickSearch.chooseAt(' + pos + ')">' +
            '<span class="qs-result-idx">' + (pos + 1) + '</span>' +
            '<div class="qs-result-body"><div class="qs-result-main">' + w.WCSkeleton.highlightHtml(r.main || '', terms) + '</div>' +
            (r.sub ? '<div class="qs-result-sub">' + w.WCSkeleton.highlightHtml(r.sub, terms) + '</div>' : '') +
            '</div></div>';
        }).join('');
        listEl.classList.add('active');
        listEl.scrollTop = 0;
      },

      move: function (delta) {
        if (!this.results.length) { return; }
        this.selected = (this.selected + delta + this.results.length) % this.results.length;
        if (!listEl) { return; }
        var items = listEl.querySelectorAll('.qs-result-item');
        for (var i = 0; i < items.length; i++) {
          items[i].classList.toggle('selected', i === this.selected);
        }
        if (items[this.selected] && items[this.selected].scrollIntoView) {
          items[this.selected].scrollIntoView({ block: 'nearest' });
        }
      },

      chooseAt: function (pos) {
        var r = this.results[pos];
        if (!r) { return; }
        this.close();
        if (opts.onChoose) { opts.onChoose(r); }
      },

      chooseSelected: function () {
        if (!this.results.length) { return; }
        this.chooseAt(this.selected);
      },

      handleKey: function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); this.move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.move(-1); }
        else if (e.key === 'Enter') { e.preventDefault(); this.chooseSelected(); }
        else if (e.key === 'Escape') { e.preventDefault(); this.close(); }
      }
    };

    if (opts.exposeGlobal !== false) {
      w.quickSearch = qs;
      w.qsOnInput = function () { qs.refresh(); };
      w.qsHandleKey = function (e) { qs.handleKey(e); };
    }
    if (opts.bindGlobal !== false) {
      document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && (e.key === 'f' || e.key === 'F')) {
          if (!canShow()) { return; }
          e.preventDefault();
          qs.open();
        }
        if (e.key === 'Escape' && qs.active) {
          qs.close();
        }
      });
    }
    return qs;
  };
})(window);
