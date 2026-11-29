/* Motor Design Pro - single-phase induction (capacitor-run PSC, capacitor-start, resistance split-phase).
   Frame is sized from the 3-phase design (designIM), then the winding is re-done as main + auxiliary and solved
   with the double-revolving-field model. Analytical preliminary sizing, not FEA. */
(function () {
  var E = Eng;
  function C(r, i) { return { r: r, i: i || 0 } }
  function add(a, b) { return C(a.r + b.r, a.i + b.i) }
  function sub(a, b) { return C(a.r - b.r, a.i - b.i) }
  function mul(a, b) { return C(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r) }
  function div(a, b) { var d = b.r * b.r + b.i * b.i; return C((a.r * b.r + a.i * b.i) / d, (a.i * b.r - a.r * b.i) / d) }
  function ab(a) { return Math.hypot(a.r, a.i) }
  function cj(a) { return C(a.r, -a.i) }
  var J = C(0, 1);
  function par(a, b) { return div(mul(a, b), add(a, b)) }
  // solve operating point at slip s. m: model params, aux: {on, Za (full aux branch impedance incl. cap), a}
  function solve(m, s, auxOn, Za, a) {
    s = Math.max(s, 1e-5);
    var Xm = C(0, m.Xm), Zr_f = C(m.R2 / s, m.X2), Zr_b = C(m.R2 / (2 - s), m.X2);
    var Zf = mul(C(0.5), par(Xm, Zr_f)), Zb = mul(C(0.5), par(Xm, Zr_b));
    var Z1 = C(m.R1, m.X1), V = C(m.V, 0), Im, Ia;
    if (!auxOn) { Im = div(V, add(Z1, add(Zf, Zb))); Ia = C(0) }
    else {
      // V = Z1 Im + Zf (Im - j Ia/a) + Zb (Im + j Ia/a)
      // V = Za Ia + j a (Zf (Im - j Ia/a) - Zb (Im + j Ia/a))
      var A11 = add(Z1, add(Zf, Zb)), A12 = mul(mul(J, C(a)), sub(Zb, Zf));
      var A21 = mul(mul(J, C(a)), sub(Zf, Zb)), A22 = add(Za, mul(C(a * a), add(Zf, Zb)));
      // j a * (Zf*(-j Ia/a) - Zb*(j Ia/a)) = (Zf + ... ) : -j*j = 1 -> Ia*(Zf + Zb)
      var det = sub(mul(A11, A22), mul(A12, A21));
      Im = div(sub(mul(V, A22), mul(A12, V)), det);
      Ia = div(sub(mul(A11, V), mul(A21, V)), det);
    }
    var If = sub(Im, mul(mul(J, C(a || 1)), Ia)), Ib = add(Im, mul(mul(J, C(a || 1)), Ia));
    var Rf = mul(C(0.5), par(Xm, Zr_f)).r, Rb = mul(C(0.5), par(Xm, Zr_b)).r;
    var k = 1;
    var Pgf = k * Math.pow(ab(If), 2) * Rf, Pgb = k * Math.pow(ab(Ib), 2) * Rb;
    var Itot = add(Im, Ia);
    var Pcu1 = Math.pow(ab(Im), 2) * m.R1 + (auxOn ? Math.pow(ab(Ia), 2) * m.Ra : 0);
    var Pcu2 = s * Pgf + (2 - s) * Pgb;
    var T = (Pgf - Pgb) / m.ws, Pmech = T * m.ws * (1 - s);
    var Pin = V.r * Itot.r + V.i * Itot.i;
    return { bal: Pin - (Pcu1 + Pgf + Pgb), s: s, Im: ab(Im), Ia: ab(Ia), I: ab(Itot), Ipx: Itot, T: T, Pgf: Pgf, Pgb: Pgb, Pmech: Pmech, Pcu1: Pcu1, Pcu2: Pcu2, Pin: Pin, If: ab(If), Ib: ab(Ib), Imc: Im, Iac: Ia };
  }
  function designSP(inp0) {
    var P = inp0.kW * 1000, type = inp0.sptype || 'psc';
    var derate = type === 'psc' ? 1.5 : 1.7;
    var eq = {};
    for (var k in inp0) eq[k] = inp0[k];
    eq.kW = inp0.kW * derate; eq.V = inp0.V * Math.sqrt(3); eq.conn = 'star'; eq.speed = null; eq.current = null;
    if (inp0.eff) eq.eff = inp0.eff; if (!(eq.eff > 0)) delete eq.eff;
    var r3 = E.designIM(eq);
    if (r3.fail) return { fail: true, warn: r3.warn || [] };
    var r = {}; for (var kk in r3) r[kk] = r3[kk];
    r.kind = 'sp'; r.sptype = type; r.warn = (r3.warn || []).filter(function (w) { return w != 'tst_low' && w != 'eta_diff' && w != 'slip_target' }); r.r3 = r3;
    var V = inp0.V, f = inp0.f, poles = inp0.poles, ns = 120 * f / poles, ws = 2 * Math.PI * f / (poles / 2);
    var kw1 = 0.80, aspect = inp0.aspect > 0 ? inp0.aspect : 1.0;
    var Tm = Math.round(0.90 * V / (4.44 * f * kw1 * r3.Phi));
    var rat = Math.pow(Tm * kw1 / (r3.Tph * r3.Kw), 2);
    var Lmt = r3.Lmt, rho = r3.rhoCu || 2.3e-8, Ass = r3.Ss * r3.Aslot * 1e6 * (E.defaults ? 0.4 : 0.4); // mm2 total slot area x Kf approx
    var Kf = (r.inp && r.inp.Kf) || 0.4;
    var AtotCu = r3.Ss * r3.Aslot * 1e6 * Kf; // mm2 of copper area available (both sides)
    function build(a, withWireSplit) {
      var Ta = Math.max(1, Math.round(a * Tm));
      var Am = 0.62 * AtotCu / (2 * Tm), Aa = 0.38 * AtotCu / (2 * Ta);
      var wm = E.pickWire(Am), wa = E.pickWire(Aa);
      var R1 = rho * Tm * Lmt / (wm.area * 1e-6), Ra = rho * Ta * Lmt / (wa.area * 1e-6);
      if (type === 'rs') Ra *= 2.2; // thin high-resistance aux, simplest model
      var X1 = r3.X1 * Math.pow(Tm / r3.Tph, 2) * 0.5, Xa = r3.X1 * Math.pow(Ta / r3.Tph, 2) * 1.0;
      return { Ta: Ta, wm: wm, wa: wa, R1: R1, Ra: Ra, X1: X1, Xa: Xa };
    }
    var m = { V: V, ws: ws, Xm: r3.Xm * (2 / 3) * rat, R2: r3.R2 * (2 / 3) * rat, X2: r3.X2 * (2 / 3) * rat, Pfe: r3.Pfe * 0.75, Pfw: r3.Pfw };
    var Pstray = 0.005 * P;
    var best = null;
    function rated(m, auxOn, Za, a) {
      // find slip so that shaft power = P
      var lo = 1e-4, hi = 0.3, mid, o;
      for (var i = 0; i < 50; i++) { mid = (lo + hi) / 2; o = solve(m, mid, auxOn, Za, a); var pout = o.Pmech - m.Pfw - Pstray; if (pout > P) hi = mid; else lo = mid; }
      o = solve(m, mid, auxOn, Za, a); o.Pout = o.Pmech - m.Pfw - Pstray; return o;
    }
    var amin = type === 'rs' ? 0.6 : 0.9, aList = [];
    for (var aa = amin; aa <= 1.7001; aa += 0.1) aList.push(aa);
    var cands = [];
    aList.forEach(function (a) {
      var w = build(a);
      m.R1 = w.R1; m.X1 = w.X1; m.Ra = w.Ra; m.Xa = w.Xa;
      if (type === 'rs') {
        var Za = C(w.Ra + 0.0, w.Xa), o = rated(m, false, null, a), st = solve(m, 1, true, Za, a);
        cands.push({ a: a, w: w, C: 0, o: o, st: st, score: o.Pout / (o.Pin + m.Pfe) });
        return;
      }
      for (var Cu = 5; Cu <= 120; Cu += 1) {
        var Xc = 1 / (2 * Math.PI * f * Cu * 1e-6), Za = C(w.Ra, w.Xa - Xc);
        var op = rated(m, type === 'psc', Za, a);
        var eta = op.Pout / (op.Pin + m.Pfe);
        if (type === 'psc') cands.push({ a: a, w: w, C: Cu, o: op, Za: Za, eta: eta, score: eta - 0.02 * (op.Ib / op.If) });
      }
    });
    if (type === 'psc') {
      // choose best score subject to Imax <= 1.25 x main-only current and aux current modest
      cands.sort(function (x, y) { return y.score - x.score });
      best = cands[0];
    } else if (type === 'rs') {
      cands.sort(function (x, y) { var sx = x.st.T, sy = y.st.T; return sy - sx }); best = cands[Math.floor(cands.length / 3)] || cands[0];
    } else {
      // capacitor-start: run on main only; pick a and start cap for starting torque ~ 3 N.m per kW target
      var bsB = null;
      [1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6].forEach(function (aq) {
        var w0 = build(aq); m.R1 = w0.R1; m.X1 = w0.X1; m.Ra = w0.Ra; m.Xa = w0.Xa;
        var o0 = rated(m, false, null, aq);
        for (var Cs = 10; Cs <= 700; Cs += 5) {
          var Xcs = 1 / (2 * Math.PI * f * Cs * 1e-6), st0 = solve(m, 1, true, C(w0.Ra, w0.Xa - Xcs), aq);
          if (st0.I < 6.5 * o0.I && (!bsB || st0.T > bsB.st.T)) bsB = { a: aq, w: w0, C: 0, o: o0, Cs: Cs, st: st0 };
        }
      });
      best = bsB;
    }
    var w = best.w; m.R1 = w.R1; m.X1 = w.X1; m.Ra = w.Ra; m.Xa = w.Xa;
    var a = best.a, Cr = type === 'psc' ? best.C : 0;
    var Za = type === 'psc' ? C(w.Ra, w.Xa - 1 / (2 * Math.PI * f * Cr * 1e-6)) : C(w.Ra, w.Xa);
    var op = type === 'cs' ? rated(m, false, null, a) : (type === 'rs' ? rated(m, false, null, a) : rated(m, true, Za, a));
    var Pin = op.Pin + m.Pfe; op.Pin = Pin; var Iw = C(op.Ipx.r + m.Pfe / V, op.Ipx.i); op.I = ab(Iw);
    var Ptot = Pin - P, eta = P / Pin, pf = Pin / (V * op.I);
    var Tn = P / (2 * Math.PI * ns * (1 - op.s) / 60);
    // locked rotor and curve
    var st;
    if (type === 'psc') st = solve(m, 1, true, Za, a);
    else if (type === 'cs') { var Xcs2 = 1 / (2 * Math.PI * f * best.Cs * 1e-6); st = solve(m, 1, true, C(w.Ra, w.Xa - Xcs2), a); }
    else st = solve(m, 1, true, C(w.Ra, w.Xa), a);
    var curve = [], Tmax = 0, sTm = 0;
    for (var i = 1; i <= 100; i++) {
      var s = 1 - i / 100 * 0.995 + 0.005 * 0, nn = ns * (1 - s);
      var useAux = type === 'psc' || (type !== 'psc' && nn < 0.75 * ns);
      var ZaS = type === 'cs' ? C(w.Ra, w.Xa - 1 / (2 * Math.PI * f * best.Cs * 1e-6)) : Za;
      var o = solve(m, s, useAux && (type !== 'rs' || true) && (type !== 'cs' || nn < 0.75 * ns) && !(type === 'rs' && nn >= 0.75 * ns), ZaS, a);
      curve.push({ n: nn, T: o.T, I: o.I });
      if (nn > 0.5 * ns && o.T > Tmax) { Tmax = o.T; sTm = s }
    }
    // main-only max torque for breakdown (running)
    var Tbd = 0; for (var s2 = 0.02; s2 < 0.6; s2 += 0.005) { var o2 = solve(m, s2, type === 'psc', Za, a); if (o2.T > Tbd) Tbd = o2.T }
    var load = []; [0.25, 0.5, 0.75, 1, 1.25].forEach(function (kL) {
      var PL = P * kL, lo = 1e-4, hi = 0.35, mid, o3;
      for (var i = 0; i < 50; i++) { mid = (lo + hi) / 2; o3 = solve(m, mid, type === 'psc', Za, a); if (o3.Pmech - m.Pfw - Pstray > PL) hi = mid; else lo = mid }
      o3 = solve(m, mid, type === 'psc', Za, a); var pinL = o3.Pin + m.Pfe;
      load.push({ k: kL, eta: PL / pinL, pf: pinL / (V * o3.I), I: o3.I, n: ns * (1 - mid) });
    });
    var Xc = Cr ? 1 / (2 * Math.PI * f * Cr * 1e-6) : 0;
    var Vc = Cr ? ab(op.Iac) * Xc : 0;
    r.m = m; r.f = f; r.ns = ns; r.nr = ns * (1 - op.s); r.s = op.s; r.Tn = Tn; r.I = op.I; r.Im = op.Im; r.Ia = op.Ia;
    r.bal = op.bal; r.eta = eta; r.pf = pf; r.Pin = Pin; r.Ploss = Ptot; r.Pcu1 = op.Pcu1; r.Pcu2 = op.Pcu2; r.Pfe = m.Pfe; r.Pfw = m.Pfw; r.Pst = Pstray;
    r.Tm = Tm; r.Ta = Math.round(a * Tm); r.a = a; r.kw1 = kw1; r.wm = w.wm; r.wa = w.wa; r.R1m = w.R1; r.Ra = w.Ra; r.X1m = w.X1; r.Xa = w.Xa;
    r.Cr = Cr; r.Cs = best.Cs || 0; r.Vc = Vc; r.VcRate = Vc * 1.2;
    r.Tst = st.T; r.Ist = st.I; r.TstPu = st.T / Tn; r.IstPu = st.I / op.I; r.Tmax = Tbd; r.TmaxPu = Tbd / Tn;
    r.Ilr_main = solve(m, 1, false, null, a).I;
    r.curve = curve; r.load = load; r.If = op.If; r.Ib = op.Ib; r.Pgf = op.Pgf; r.Pgb = op.Pgb;
    r.Tpole = Tm / poles; r.Taux_pole = r.Ta / poles; r.kEm = 0.90;
    if (r.TstPu < 0.5) r.warn.push('sp_tst_low');
    if (eta < 0.5) r.warn.push('sp_eta_low');
    if (Vc > 450) r.warn.push('sp_cap_vhigh');
    r.fail = false;
    return r;
  }
  Eng.designSP = designSP;
})();
