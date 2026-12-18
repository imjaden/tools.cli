/* 统一页内骨架 · #wc-meta-bar 填充器（SCRIPT-MINER-CL549）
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
    }
  };
})(window);
