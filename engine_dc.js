/* Motor Design Pro - brushed DC (shunt / series / compound) and universal motors.
   Classical output-equation sizing (Pa = pi^2 Bav ac D^2 L n), wave/lap armature, commutator, brushes, field design
   from the no-load MMF. Analytical preliminary sizing, not FEA. */
(function () {
  var E = Eng, MU0 = 4e-7 * Math.PI, RHO = 2.1e-8;
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)) }
  function H(B) { return 40 * B + 0.12 * Math.exp(6 * B) }
  function lg10(x) { return Math.log(x) / Math.LN10 }
  function design(inp, univ) {
    var kW = inp.kW, V = inp.V, n = inp.n, P = inp.poles || 2, typ = univ ? 'series' : (inp.dctype || 'shunt'), f = univ ? (inp.f || 0) : 0, ac_ = f > 0;
    var Pout = kW * 1000, ns = n / 60, r = { kind: univ ? 'un' : 'dc', dctype: typ, inp: inp, warn: [], P: P, f: f, Pout: Pout };
    var eta = inp.eta ? (inp.eta > 1 ? inp.eta / 100 : inp.eta) : clamp(univ ? 0.45 + 0.1 * lg10(kW / 0.05 + 1) : 0.68 + 0.07 * lg10(kW / 0.1 + 1), 0.4, 0.93);
    var Ish = 0, Rtot = 0.05 * V / (Pout / V / eta), Ia, Ea, Pin, Iline, pf = 1;
    var Bav = univ ? 0.42 : clamp(0.45 + 0.05 * lg10(kW + 1), 0.45, 0.66), psi = 0.68;
    var ac = univ ? clamp(7000 + 5000 * lg10(kW + 1), 7000, 20000) : clamp(15000 + 9000 * lg10(1 + kW), 15000, 40000);
    var d = {};
    for (var it = 0; it < 8; it++) {
      Pin = Pout / eta; Iline = Pin / V / (univ && ac_ ? 0.9 : 1);
      if (typ == 'shunt' || typ == 'comp') { Ish = Ish || 0.025 * Iline; Ia = Iline - Ish } else Ia = Iline;
      var Rall = d.Ra ? (d.Ra + (d.Rse || 0)) : Rtot;
      if (univ && ac_) {
        var Pe = Pout / 0.93 + 0.02 * Pout; var Iref = Pe / (0.9 * V), X = Math.min(d.X || 0.5 * Rall, 0.45 * V / Iref), Rt = Math.min(Rall, 0.2 * V / Iref);
        var A = V * V - 2 * Pe * Rt, disc = A * A - 4 * (Rt * Rt + X * X) * Pe * Pe;
        if (disc < 0) { r.warn.push('un_infeasible'); disc = 0 }
        Ia = Math.sqrt((A - Math.sqrt(disc)) / (2 * (Rt * Rt + X * X))); Ea = Pe / Ia; Iline = Ia;
        pf = (Ea + Ia * Rt) / V;
        Ea = Ea;
      } else { Ea = V - Ia * Rall - 2 }
      var Pa = Ea * Ia * (univ && ac_ ? 1.4142 : 1);
      var tau, D, L;
      D = Math.cbrt(Pa * P / (Math.PI * Math.PI * Bav * ac * ns * 0.8 * Math.PI)); tau = Math.PI * D / P; L = 0.8 * tau;
      var vp = Math.PI * D * ns; if (vp > 35) { D = 35 / (Math.PI * ns); tau = Math.PI * D / P; L = Pa / (Math.PI * Math.PI * Bav * ac * D * D * ns); r.warn.push('dc_speed_limit') }
      var Phi = Bav * tau * L, a = (Ia > 200 || P == 2) ? (P == 2 && Ia <= 200 ? 2 : P) : 2; if (P == 2) a = 2;
      var ysmm = clamp(12 + 60 * D, 12, 38), Ss = Math.max(12, Math.round(Math.PI * D / (ysmm / 1000)));
      var u = 1; while (u < 8 && Ea * P / (Ss * u) > (univ ? 20 : 14)) u++;
      var Nc = Ss * u, Z0 = (univ && ac_ ? 1.4142 : 1) * Ea * a / (P * Phi * ns), Nt = Math.max(1, Math.round(Z0 / (2 * Nc))), Z = 2 * Nc * Nt;
      Phi = (univ && ac_ ? 1.4142 : 1) * Ea * a / (P * Z * ns); L = Phi / (Bav * tau);
      var delta = clamp(6.5 - 1.2 * lg10(1 + kW), 4.5, 7) * (univ ? 0.9 : 1), Aa = (Ia / a) / delta / 1e6, da = Math.sqrt(4 * Aa / Math.PI);
      var Zs = Z / Ss, ki = 0.93, Bgm = Bav / psi, Bt = 1.85, wt = Bgm * (Math.PI * D / Ss) / (Bt * ki), bs = Math.PI * D / Ss - wt;
      var Aslot = Zs * Aa / 0.38, ds = Aslot / Math.max(bs, 1e-3) + 0.004;
      var Bc = 1.35, dcore = Phi / (2 * Bc * ki * L), Dsh = Math.max(0.008, Math.cbrt(16 * Pout / (2 * Math.PI * ns) / (Math.PI * 25e6)));
      var Di = Math.max(D - 2 * ds - 2 * dcore, Dsh * 1.15); dcore = (D - 2 * ds - Di) / 2;
      var lc = L + 1.1 * tau, Ra = RHO * Z * lc / (a * a * Aa);
      var ATac = Ia * Z / (2 * a * P), Bgpk = Bav / psi, Kg = 1.15;
      var lg = clamp(1.2 * ATac / (800000 * Bgpk * Kg), univ ? 0.0004 : 0.0007, 0.007); if (D < 0.06 && !univ) lg = Math.max(lg, 0.0005);
      var ATg = 800000 * Bgpk * Kg * lg, ATt = H(Bt) * ds, lcore = Math.PI * (D - 2 * ds - dcore) / (2 * P), ATc = H(Bc) * lcore;
      var Phip = 1.18 * Phi, Bp = 1.55, bp = Phip / (Bp * ki * L), bpa = psi * tau; if (bp > 0.85 * bpa) { bp = 0.85 * bpa; Bp = Phip / (bp * ki * L) }
      var By = 1.3, dy = Phip / 2 / (By * ki * L);
      var hpTry = 0.15 * D + 0.02, ATp = H(Bp) * hpTry, lyk = Math.PI * (D + 2 * (lg + hpTry) + dy) / (2 * P), ATy = H(By) * lyk;
      var Fnl = ATg + ATt + ATc + ATp + ATy, ATdem = 0.15 * ATac;
      var Lmtf = 2 * (bp + L) + 0.06, Af, Nsh = 0, Nse = 0, Ish_a = 0, Rsh = 0, Rse = 0, Ash = 0, Ase = 0, ATsh = 0, ATse = 0;
      if (typ == 'shunt') ATsh = Fnl + ATdem; else if (typ == 'comp') { ATsh = Fnl; ATse = 0.12 * Fnl + ATdem } else ATse = Fnl + ATdem;
      if (ATsh > 0) { var dfs = 3.2; Nsh = Math.max(50, Math.round(V / (dfs * 1e6 * RHO * P * Lmtf))); Ish_a = ATsh / Nsh; Ash = Ish_a / dfs / 1e6; Rsh = V / Ish_a }
      if (ATse > 0) { Nse = Math.max(1, Math.round(ATse / Ia)); Ase = Ia / 4.5 / 1e6; Rse = RHO * P * Nse * Lmtf / Ase }
      var asp = (Nsh * Ash + Nse * Ase) / 0.5, ww = 0.4 * (tau - bp), hw = asp / ww, hp = hw + 0.012;
      var Dc = clamp(0.65 * D, 0.012, 0.8 * D), segp = Math.PI * Dc / Nc;
      var arms = (a == 2 ? 2 : P), Jb = 6.5e4, Ibr = Ia * 2 / arms, Abr = Ibr / Jb, wb = Math.min(Math.max(2 * segp, 0.004), 0.025), lb = Abr / wb;
      var vc = Math.PI * Dc * ns, Pbf = 0.25 * 15e3 * (arms * Abr) * vc, Pbr = 2 * Ia;
      var mt = 7650 * wt * ds * L * ki * Ss, mc = 7650 * Math.PI / 4 * ((D - 2 * ds) * (D - 2 * ds) - Di * Di) * L * ki, fe = P * n / 120 * (univ && ac_ ? 1 : 1), fe2 = univ && ac_ ? f : fe;
      var pfe = function (B, ff) { return 3.2 * Math.pow(B / 1.5, 2) * Math.pow(ff / 50, 1.3) };
      var Pfe = 1.7 * mt * pfe(Bt, Math.max(fe, fe2)) + 1.3 * mc * pfe(Bc, Math.max(fe, fe2));
      var Pcua = Ia * Ia * Ra, Pcush = (typ == 'shunt' || typ == 'comp') ? V * Ish_a : 0, Pcuse = Ia * Ia * Rse, Pfw = (univ ? 0.06 : 0.015) * Pout + Pbf, Pst = 0.015 * Pout;
      var Ploss = Pcua + Pcush + Pcuse + Pbr + Pfe + Pfw + Pst, etaN = Pout / (Pout + Ploss);
      var Xl = univ && ac_ ? 2 * Math.PI * f * 1.3 * P * Nse * Nse * (Phip / (Math.max(ATse, 1))) : 0;
      d = { Ra: Ra, Rse: Rse, X: Xl || d.X }; 
      Ish = Ish_a; eta = 0.5 * eta + 0.5 * etaN;
      var done = { D: D, L: L, tau: tau, Phi: Phi, a: a, Ss: Ss, u: u, Nc: Nc, Nt: Nt, Z: Z, Zs: Zs, Aa: Aa, da: da, delta: delta, wt: wt, bs: bs, ds: ds, dcore: dcore, Di: Di, Dsh: Dsh, lc: lc, Ra: Ra, ATac: ATac, lg: lg, Bgpk: Bgpk, Bt: Bt, Bc: Bc, bp: bp, Bp: Bp, bpa: bpa, dy: dy, hp: hp, Do: D + 2 * lg + 2 * hp + 2 * dy, ATg: ATg, ATt: ATt, ATc: ATc, ATp: ATp, ATy: ATy, Fnl: Fnl, ATsh: ATsh, ATse: ATse, Nsh: Nsh, Nse: Nse, Ish: Ish_a, Rsh: Rsh, Rse: Rse, Ash: Ash, Ase: Ase, Dc: Dc, segp: segp, arms: arms, Jb: Jb, wb: wb, lb: lb, Pcua: Pcua, Pcush: Pcush, Pcuse: Pcuse, Pbr: Pbr, Pfe: Pfe, Pfw: Pfw, Pst: Pst, Ploss: Ploss, eta: etaN, Ia: Ia, Iline: Ia + Ish_a, Ea: Ea, Pin: Pout + Ploss, vp: vp, pf: pf, Bav: Bav, ac: ac, Eseg: Ea * P / Nc, Lmtf: Lmtf };
      for (var k in done) r[k] = done[k];
      Rtot = Ra + Rse;
    }
    r.Iline = typ == 'series' ? r.Ia : r.Ia + r.Ish; r.T = Pout / (2 * Math.PI * ns); r.Ke = r.Ea / (n * r.Phi);
    if (univ && ac_) { r.Iline = r.Ia; r.pf = clamp(pf, 0.5, 1) }
    // curves: speed and torque vs armature current
    var Iar = r.Ia, Rall = r.Ra + r.Rse, pts = [], kk = 0.03, sg = 0.25;
    [0.25, 0.4, 0.55, 0.7, 0.85, 1, 1.15, 1.3, 1.5].forEach(function (x) {
      var Iax = x * Iar, ph;
      if (typ == 'shunt') ph = 1 - kk * x + kk; else if (typ == 'series') ph = (1 + sg) * x / (x + sg); else { var phs = 1 / (1.12), phr = 0.12 / 1.12 * ((1 + sg) * x / (x + sg)); ph = (phs + phr) * (1 - kk * (x - 1)) }
      var Eax = V - Iax * Rall - 2, nx = Eax / (r.Ke * ph * r.Phi) * r.Phi / r.Phi, Tx = r.Ke * ph * r.Phi * Iax * 60 / (2 * Math.PI);
      if (univ && ac_) { Eax = Math.sqrt(Math.max(V * V - Math.pow(Iax * (Rall > 0 ? 0 : 0), 2), 0)) * 0; nx = n * ((V * 0.9 - Iax * Rall) / (r.Ea)) / (ph) } 
      pts.push({ x: x, Ia: Iax, n: nx, T: Tx });
    });
    r.curve = pts; r.Ist = V / Math.max(r.Ra + r.Rse, 1e-6); r.Rstart = Math.max(0, V / (1.5 * r.Ia) - (r.Ra + r.Rse));
    var w = r.warn;
    if (r.Eseg > 15 && !univ) w.push('dc_eseg'); if (r.segp < 0.0035) w.push('dc_segpitch'); if (r.ds / r.bs > 6) w.push('slot_deep'); if (r.hp > 0.35 * r.D) w.push('dc_pole_tall'); if (typ == 'series' || univ) w.push('dc_series_runaway'); if (r.Ish && r.Ish / r.Ia > 0.08 && !univ) w.push('dc_ish_high'); if (kW > 11 && !univ) w.push('dc_interpoles');
    r.nUnloaded = typ == 'shunt' ? (V - 2) / (r.Ke * r.Phi * 0.97) : null;
    return r;
  }
  E.designDC = function (inp) { return design(inp, false) };
  E.designUN = function (inp) { return design(inp, true) };
})();
