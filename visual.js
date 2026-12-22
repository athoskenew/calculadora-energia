/* Figura viva: redesenha a cada cálculo com os números que app.js já calculou. */
(function () {
  'use strict';
  var fig = function (id, inner, box) { var el = document.getElementById(id || 'fig'); if (el) el.innerHTML = '<svg viewBox="0 0 ' + (box || '480 180') + '">' + inner + '</svg>'; };
  var R = function (x, y, w, h, c, r, more) { return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) + '" rx="' + (r == null ? 6 : Math.min(r, w / 2, h / 2)).toFixed(1) + '" class="' + c + '"' + (more || '') + '/>'; };
  var X = function (x, y, s, c, a) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '"' + (c ? ' class="' + c + '"' : '') + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; };
  var nf = function (n, d) { return n.toLocaleString('pt-BR', { maximumFractionDigits: d == null ? 2 : d }); };
  var brl = function (n) { return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };
  // Um dia de 24 horas e um mês de dias: acende o que o aparelho fica ligado. A altura da faixa é a potência.
  Kit.onCalc(function (d) {
    var s = '', k, p, h = 18 + 62 * Math.min(1, Math.sqrt(d.w / 7500)), H = 84;
    for (k = 0; k < 24; k++) {
      p = Math.max(0, Math.min(1, d.h - k));
      s += R(k * 20, 20, 17, H, 'fs', 5);
      if (p > 0) s += R(k * 20, 20 + H - h, Math.max(3, 17 * p), h, 'f1', 5);
    }
    s += X(0, 12, nf(d.w) + ' W durante ' + nf(d.h) + (d.h === 1 ? ' hora' : ' horas') + ' por dia', 'b');
    for (k = 0; k < 31; k++) s += '<circle cx="' + (k * 15.5 + 7).toFixed(1) + '" cy="146" r="5.6" class="' + (k < Math.round(d.d) ? 'f1' : 'fs') + '"/>';
    s += X(0, 130, nf(d.d) + (d.d === 1 ? ' dia' : ' dias') + ' no mês', 'b');
    fig('fig', s, '480 156');
  });
})();
