/* Motor Design Pro - three-phase wound-field synchronous machine (salient-pole or cylindrical), motor or generator.
   Classical sizing: stator from the induction frame (designIM) with a larger air gap; two-reaction (dq) phasor model;
   field winding sized from the no-load MMF. Analytical preliminary sizing, not FEA. */
(function () {
  var E = Eng, clamp = E.clamp;
  function C(r, i) { return { r: r, i: i || 0 } }
  function mul(a, b) { return C(a.r * b.r - a.i * b.i, a.r * b.i + a.i * b.r) }
  function add(a, b) { return C(a.r + b.r, a.i + b.i) }
  function sub(a, b) { return C(a.r - b.r, a.i - b.i) }
  function ab(a) { return Math.hypot(a.r, a.i) }
  function cj(a) { return C(a.r, -a.i) }
  function sc(a, k) { return C(a.r * k, a.i * k) }
  function designWS(inp0) {
    var gen = inp0.mode === 'gen', P = inp0.kW * 1000, poles = inp0.poles, f = inp0.f, V = inp0.V, p = poles / 2, ns = 120 * f / poles;
    var pf = inp0.pf > 0 ? inp0.pf : (gen ? 0.8 : 0.9), lead = inp0.pfType === 'lead' && !gen;
    var rotorT = inp0.rotorType || (poles <= 4 ? 'cyl' : 'sal');
    var salient = rotorT === 'sal';
    var eta0 = E.typEta ? E.typEta(inp0.kW) : 0.9;
    // frame: induction frame sized for the apparent power
    var kVAeq = P / (pf * Math.max(0.6, eta0 - 0.04));
    var eq = {}; for (var k in inp0) eq[k] = inp0[k];
    eq.kW = (kVAeq / 1000) * 0.8 * (salient ? 1.0 : 1.0); eq.V = V; eq.conn = inp0.conn || 'star'; eq.speed = null; eq.current = null; eq.rotorMat = 'Al'; delete eq.pf;
    var r3 = E.designIM(eq);
    var tau = r3.tau * 1000, gap = clamp(0.4 + 0.012 * tau, 0.6, 12);
    if (inp0.gap > 0) gap = inp0.gap;
    if (r3.fail) return { fail: true, warn: r3.warn || [] };
    var r = {}; for (var kk in r3) r[kk] = r3[kk];
    r.kind = 'ws'; r.gen = gen; r.salient = salient; r.warn = (r3.warn || []).filter(function (w) { return ['tst_low', 'eta_diff', 'slip_target', 'rotor_root_tooth', 'rotor_slot_narrow', 'shaft_tight', 'im_high'].indexOf(w) < 0 });
    var Vph = r3.conn === 'delta' ? V : V / Math.sqrt(3); r.Vph = Vph;
    var lgm = gap * 1e-3, tauM = r3.tau, L = r3.L, Dm = r3.D;
    r.lg = lgm; r.Dr = Dm - 2 * lgm;
    // reactances: leakage from induction stator; magnetizing from gap
    var Kc = 1.1, kdsat = 1.15; // Carter, saturation of d-axis path
    var alpha = salient ? (inp0.embrace > 0 ? inp0.embrace : 0.7) : 0.7;
    var TK = r3.Tph * r3.Kw;
    var Xad = 6 * 2 * Math.PI * f * E.MU0 * (TK * TK) * tauM * L / (Math.PI * Math.PI * p * lgm * Kc * kdsat);
    // 3-phase armature reaction: Xad = (m/2)*omega*mu0*(4/pi... ) formula folded as above; ratio Xaq/Xad:
    var kq = salient ? 0.45 + 0.35 * (alpha - 0.6) / 0.2 * 0.0 + 0.0 : 0.95;
    if (salient) kq = clamp(0.35 + 0.4 * alpha, 0.5, 0.75);
    var Xaq = Xad * kq, X1 = r3.X1, R1 = r3.R1;
    var Xd = X1 + Xad, Xq = X1 + Xaq;
    // iterate on losses
    var Pfe = r3.Pfe * 0.9, Pfw = r3.Pfw, Pst = 0.005 * P, eta = eta0, Iph, res;
    var ang = Math.acos(pf);
    for (var it = 0; it < 12; it++) {
      var Pin3 = gen ? P : P / eta, S3; // motor: electrical input; generator: electrical output P
      if (gen) Pin3 = P;
      var Se = Pin3 / pf; Iph = Se / (3 * Vph);
      var Ic = C(Iph * Math.cos(ang), Iph * (lead ? 1 : -1) * Math.sin(ang));
      var Vc = C(Vph, 0), Iin = gen ? C(-Ic.r, -Ic.i) : Ic;
      var Zr = C(R1, Xq);
      var Eqp = sub(Vc, mul(Zr, Iin));
      var uq = sc(Eqp, 1 / ab(Eqp)), ud = mul(uq, C(0, -1));
      var Id = Iin.r * ud.r + Iin.i * ud.i, Iq = Iin.r * uq.r + Iin.i * uq.i;
      var Ef = ab(Eqp) - (Xd - Xq) * Id;
      var delta = Math.atan2(Eqp.i, Eqp.r);
      var Pcu1 = 3 * Iph * Iph * R1;
      var Egv = sub(Vc, mul(C(R1, X1), Iin)); res = { Id: Id, Iq: Iq, Ef: Ef, delta: delta, Pcu1: Pcu1, Eg: ab(Egv) };
      // field losses placeholder (sized later) added after field design; use estimate 1.2 % of P for iteration
      var Pf_est = 0.012 * P * (inp0.kW < 5 ? 1.5 : 1);
      var loss = Pcu1 + Pfe + Pfw + Pst + Pf_est;
      eta = gen ? P / (P + loss) : (P - 0) / (P + loss);
      r.PfEst = Pf_est;
    }
    r.Iph = Iph; r.Id = res.Id; r.Iq = res.Iq; r.Ef = res.Ef; r.delta = res.delta * 180 / Math.PI;
    // field design from no-load MMF
    var PhiF = res.Ef / (4.44 * f * TK); r.PhiNoLoadEq = PhiF; var Phi = res.Eg / (4.44 * f * TK); r.Eg = res.Eg;
    var Bg1 = Phi * Math.PI / (2 * tauM * L);
    var Bgpk = Bg1 / ((4 / Math.PI) * Math.sin(alpha * Math.PI / 2));
    var ATg = (PhiF / Phi) * Bgpk * lgm * Kc / E.MU0;
    var ATf = ATg * 1.30; // saturation of poles, yoke, teeth + armature-slot allowance
    var Ef_nom = res.Ef; r.ATg = ATg; r.ATf = ATf; r.Phi = Phi; r.Bg1 = Bg1; r.Bgpk = Bgpk;
    // pole geometry
    var Bp = 1.5, sigma = 1.15, kiR = inp0.ki || 0.95;
    var bp = sigma * Phi / (Bp * L * kiR); // pole body width
    var Dr = r.Dr, hs = 0.012 + 0.2 * lgm * 5;
    var Dyoke = Math.max(0.3 * Dr, Dr * 0.35), Dsh = Math.max(0.012, Math.cbrt(P / (Math.PI * 2 * Math.PI * ns / 60) * 16 / Math.PI / 40e6)); // from torque
    var dfAt = 4.0 * 1e6, kfill = 0.55, Afield, Awin, baseR = Dr / 2 - hs - 0.004, pitchBase = Math.PI * 2 * baseR / poles, cw, hp;
    var bpmax = 0.55 * pitchBase; if (bp > bpmax) { bp = bpmax; }
    r.BpAct = sigma * Phi / (bp * L * kiR);
    for (var q = 0; q < 5; q++) {
      dfAt = (4 + q) * 1e6;
      Afield = ATf / dfAt; Awin = Afield / kfill;
      cw = Math.max(0.004, (pitchBase - bp) / 2 * 0.85);
      hp = Math.max(Awin / (2 * cw), 0.01);
      if (hp < 0.28 * Dr) break;
    }
    var Rcore = baseR - hp;
    if (!salient) { hp = 0; }
    r.alpha = alpha; r.bp = bp; r.hpole = hp; r.hshoe = hs; r.cw = cw; r.pitchBase = pitchBase; r.Rcore = Rcore; r.Dsh = Dsh; r.DcoreRotor = 2 * Rcore;
    var Vf_t = inp0.Vfield > 0 ? inp0.Vfield : (inp0.kW < 20 ? 48 : 110);
    // turns per pole from field voltage: Vf = rho*Lmtf*poles*ATf*Nf/(Awin*kfill)
    var rhoCu = 2.3e-8 * (1 + 0.0039 * (115 - 75)), Lmtf = 2 * (L + bp) + 2.4 * 0.01 + 2 * cw;
    var Nf = Math.max(10, Math.round(Vf_t * Afield * 0.0 + Vf_t * Awin * kfill / (rhoCu * Lmtf * poles * ATf)));
    var Aw = Awin * kfill / Nf, If = ATf / Nf, Rf = rhoCu * Lmtf * Nf * poles / Aw, Vf = If * Rf, Pf = If * If * Rf + 2 * If;
    var dw = Math.sqrt(4 * Aw / Math.PI) * 1000;
    var wireF = E.pickWire(Aw * 1e6);
    r.Nf = Nf; r.If = If; r.Rf = Rf; r.Vf = Vf + 2; r.Pf = Pf; r.AwF = Aw * 1e6; r.wireF = wireF; r.Lmtf = Lmtf; r.Jf = If / (Aw * 1e6); r.Vf_t = Vf_t;
    r.Xad = Xad; r.Xaq = Xaq; r.Xd = Xd; r.Xq = Xq; r.X1 = X1; r.R1 = R1;
    var Pcu1 = 3 * Iph * Iph * R1, loss = Pcu1 + Pfe + Pfw + Pst + Pf, Pel = P, eta2;
    var Pin, Pout;
    if (gen) { Pout = P; Pin = P + loss; } else { Pin = P + loss; Pout = P; }
    // for motor, P is shaft power; electrical input = P + losses (excitation counted separately, supplied by DC)
    r.Pcu1 = Pcu1; r.Pfe = Pfe; r.Pfw = Pfw; r.Pst = Pst; r.Ploss = loss; r.Pin = Pin; r.Pout = Pout; r.eta = Pout / Pin;
    r.pf = pf; r.lead = lead; r.Tn = P / (2 * Math.PI * ns / 60);
    // power-angle curve and pull-out
    var Em = r.Ef, curve = [], Pmax = 0, dmax = 0;
    for (var dd = 0; dd <= 180; dd += 3) {
      var d = dd * Math.PI / 180, Pe = 3 * (Vph * Em / Xd * Math.sin(d) + Vph * Vph / 2 * (1 / Xq - 1 / Xd) * Math.sin(2 * d));
      curve.push({ d: dd, P: Pe }); if (Pe > Pmax) { Pmax = Pe; dmax = dd }
    }
    r.curveP = curve; r.Pmax = Pmax; r.dmax = dmax; r.Pull = Pmax / P; r.Tmax = Pmax / (2 * Math.PI * ns / 60);
    // V-curves (I vs If) at rated power, a few power levels
    var vc = [];
    [0.5, 1.0].forEach(function (kP) {
      var pts = [];
      for (var ef = 0.5; ef <= 1.8001; ef += 0.05) {
        var E0 = Em * ef, Pm = kP * P / 3 / (gen ? 1 : 1); // per phase
        // solve for delta then current: V = E + (R + j Xq..) I  approximated with Xd for cylindrical: I = (E - V)/jX
        var best = null;
        for (var dg = 0; dg < 90; dg += 0.5) {
          var d2 = dg * Math.PI / 180, Pe2 = Vph * E0 / Xd * Math.sin(d2) + Vph * Vph / 2 * (1 / Xq - 1 / Xd) * Math.sin(2 * d2);
          if (Pe2 >= Pm) { best = d2; break }
        }
        if (best === null) continue;
        var Ed = C(E0 * Math.cos(best), E0 * Math.sin(best)); // motor: E lags V; use symmetric magnitude
        var Ccur = gen ? sub(Ed, C(Vph, 0)) : sub(C(Vph, 0), C(E0 * Math.cos(best), -E0 * Math.sin(best)));
        var Iv = ab(Ccur) / Math.sqrt(Math.pow(Xd * 0.5 + Xq * 0.5, 2));
        pts.push({ If: If * ef * Ef_nom / Ef_nom, I: Iv });
      }
      vc.push({ k: kP, pts: pts });
    });
    r.vcurves = vc;
    r.SCR = 1 / (Xd / (Vph / Iph)); r.Isc = Vph / Xd; r.Zb = Vph / Iph;
    r.Xd_pu = Xd / (Vph / Iph); r.Xq_pu = Xq / (Vph / Iph);
    r.ns = ns; r.nr = ns; r.f = f; r.mode = gen ? 'gen' : 'mot';
    r.eta_gen = r.eta;
    if (res.Id > 0 && !gen && lead) r.warn.push('ws_underexc');
    if (r.BpAct > 1.9) r.warn.push('ws_bp_high'); if (r.Jf > 6) r.warn.push('ws_jf_high');
    if (r.Vf > 250) r.warn.push('ws_vf_high');
    if (r.Pull < 1.5) r.warn.push('ws_pull_low');
    if (Bgpk > 1.2) r.warn.push('ws_bg_high');
    if (salient && hp > 0.35 * Dr) r.warn.push('ws_pole_tall');
    r.fail = false;
    return r;
  }
  Eng.designWS = designWS;
})();
