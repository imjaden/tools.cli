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
})(window);
