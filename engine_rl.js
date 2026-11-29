/* Motor Design Pro - synchronous reluctance (SynRM) and switched reluctance (SRM) motors.
   SynRM: stator from the induction design, rotor with flux barriers, dq model with MTPA control.
   SRM: output-equation sizing from torque per rotor volume, flux-linkage and current from the DC-bus voltage.
   Analytical preliminary sizing, not FEA. */
(function () {
  var E = Eng, MU0 = 4e-7 * Math.PI, RHO = 2.1e-8;
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)) }
  function lg10(x) { return Math.log(x) / Math.LN10 }
  E.designSR = function (inp) {
    var kW = inp.kW, V = inp.V, f = inp.f, p = inp.poles / 2, Pout = kW * 1000, w = 2 * Math.PI * f, wm = w / p, T = Pout / wm;
    var nb = inp.barriers || (kW < 1 ? 2 : kW < 15 ? 3 : 4), xi = inp.saliency || (2.2 + 0.9 * nb);
    var r = { kind: 'sr', inp: inp, warn: [], nb: nb, xi: xi, Pout: Pout, T: T, ns: 120 * f / inp.poles, f: f }, best = null;
    var s0 = nb >= 4 ? 1.25 : 1.4, im0; try { im0 = E.designIM({ kW: kW * s0, poles: inp.poles, V: V, f: f, conn: inp.conn || 'auto', steel: inp.steel || 'M19_24G' }) } catch (e) { im0 = null }
    if (im0 && !im0.fail) {
      var Xd0 = im0.X1 + im0.Xm * 0.95, Xq0 = im0.X1 + im0.Xm * 0.95 / xi, dL0 = (Xd0 - Xq0) / w;
      var Ipk0 = Math.sqrt(4 * T / (3 * p * dL0)), i0 = Ipk0 / Math.SQRT2, V0 = Math.hypot(im0.R1 * i0 - Xq0 * i0, im0.R1 * i0 + Xd0 * i0) / Math.SQRT2;
      var k = 0.97 * im0.Vph / V0;
      best = { s: s0, im: im0, Xd: Xd0 * k * k, Xq: Xq0 * k * k, Ipk: Ipk0 / k, Vreq: V0 * k, R1: im0.R1 * k * k, turnsScale: k };
    }
    if (!best) { r.fail = true; return r }
    var im = best.im; r.turnsScale = best.turnsScale; var Irms = best.Ipk / Math.SQRT2, Pcu = 3 * Irms * Irms * best.R1, Pfe = im.Pfe * 0.85, Pfw = im.Pfw, Pst = 0.01 * Pout;
    var Ploss = Pcu + Pfe + Pfw + Pst, Pin = Pout + Ploss, S = 3 * best.Vreq * Irms;
    var g = { frameScale: best.s, Xd: best.Xd, Xq: best.Xq, Ld: best.Xd / w, Lq: best.Xq / w, Ipk: best.Ipk, Irms: Irms, Vph: im.Vph, Vreq: best.Vreq, R1: best.R1, Pcu: Pcu, Pfe: Pfe, Pfw: Pfw, Pst: Pst, Ploss: Ploss, Pin: Pin, eta: Pout / Pin, pf: Pin / S, im: im, D: im.D, L: im.L, Do: im.Do, lg: im.lg, Ss: im.Ss, Dr: im.D - 2 * im.lg, Tph: Math.round(im.Tph * best.turnsScale), Zs: Math.max(1, Math.round(im.Zs * best.turnsScale)), wire: im.wire };
    for (var k in g) r[k] = g[k];
    r.rib = clamp(0.0004 + 0.0000085 * r.Dr * 1000 * 1000 / 1000 * 100 / 100, 0.0005, 0.0015);
    r.tauP = Math.PI * r.Dr / inp.poles; r.barW = 0.35 * r.tauP / nb; r.barInsRatio = 0.4;
    r.gammaCurve = []; for (var a = 0; a <= 90; a += 5) { r.gammaCurve.push({ g: a, T: 0.75 * p * (r.Ld - r.Lq) * best.Ipk * best.Ipk * Math.sin(2 * a * Math.PI / 180) }) }
    r.Tmax = T; r.Ipk_mtpa = best.Ipk;
    if (r.pf < 0.6) r.warn.push('sr_pf_low'); if (best.turnsScale < 0.5 || best.turnsScale > 2) r.warn.push('sr_turns_scale');
    r.warn.push('sr_inverter');
    return r;
  };
  var TAB = { 3: [{ Ns: 6, Nr: 4, bs: 30, br: 32 }, { Ns: 12, Nr: 8, bs: 15, br: 16 }], 4: [{ Ns: 8, Nr: 6, bs: 20, br: 22 }], 5: [{ Ns: 10, Nr: 8, bs: 14, br: 16 }] };
  E.designSW = function (inp) {
    var kW = inp.kW, V = inp.V, n = inp.n, m = inp.phases || 3, Pout = kW * 1000, ns = n / 60, wm = 2 * Math.PI * ns, T = Pout / wm;
    var cfg = (TAB[m] || TAB[3])[(inp.config === '12/8' && m == 3) ? 1 : 0];
    var Ns = cfg.Ns, Nr = cfg.Nr, bs = cfg.bs * Math.PI / 180, br = cfg.br * Math.PI / 180, step = 2 * Math.PI / (m * Nr);
    var r = { kind: 'sw', inp: inp, warn: [], Ns: Ns, Nr: Nr, m: m, Pout: Pout, T: T, bs_deg: cfg.bs, br_deg: cfg.br, stepDeg: step * 180 / Math.PI, n: n };
    var TRV = clamp(4000 + 5000 * lg10(kW * 10 + 1), 4000, 30000), D, L, ki = 0.95;
    var ratio = 0.9, D3 = T / (TRV * Math.PI / 4 * ratio); D = Math.cbrt(D3); L = ratio * D;
    var lg = clamp(0.0003 + 0.0006 * D, 0.0003, 0.001), Bs = 1.7;
    var ws = D * Math.sin(bs / 2) * 1.0, Phi = Bs * ws * L * ki, theta = 0.8 * step;
    var lamPk = V * theta / (wm), Nph = Math.max(m, Math.round(lamPk / Phi)), Npole = Math.max(1, Math.round(Nph / (Ns / m)));
    Nph = Npole * Ns / m; lamPk = Nph * Phi;
    var kap = 0.45, Wstroke = kap * lamPk, Ipk = Pout / (0.85 * m * Nr * ns * Wstroke) / 1.0 * 1.0;
    var Ftot = 2 * lg * Bs / MU0 * 1.0 * 1.25, Freq = Ftot; if (Npole * Ipk < Freq) { Ipk = Freq / Npole; r.warn.push('sw_mmf_low') }
    var duty = theta * Nr / (2 * Math.PI), Irms = Ipk * Math.sqrt(duty), delta = clamp(6 - 1.0 * lg10(1 + kW), 4, 6.5), Aw = Irms / delta / 1e6;
    var by = 0.55 * ws, hr = by, Dsh = Math.max(0.008, Math.cbrt(16 * T / (Math.PI * 25e6)));
    var slotW = Math.PI * (D + 2 * lg) / Ns - ws, Aslot = 2 * Npole * Aw / 0.4 / 2 * 2 / 2, hs = Math.max(Aslot / Math.max(slotW * 0.8, 1e-3), 0.008);
    var Do = D + 2 * lg + 2 * hs + 2 * by, Dri = Math.max(D - 2 * hr - 2 * 0.012, Dsh * 1.1);
    var Lmt = 2 * L + 2 * (ws + 0.7 * hs) * 1.0 + 0.03, R = RHO * Nph * Lmt / Aw / 1, Pcu = m * Irms * Irms * R, Pfe = clamp(0.025 * Pout, 6, 1e9), Pfw = 0.015 * Pout;
    var Ploss = Pcu + Pfe + Pfw + 0.01 * Pout, Pin = Pout + Ploss;
    var g = { D: D, L: L, Do: Do, lg: lg, ws: ws, wr: D * Math.sin(br / 2), by: by, hs: hs, hr: hr, Dri: Dri, Dsh: Dsh, TRV: TRV, Bs: Bs, Phi: Phi, lamPk: lamPk, Nph: Nph, Npole: Npole, Ipk: Ipk, Irms: Irms, Aw: Aw, dw: Math.sqrt(4 * Aw / Math.PI), delta: delta, Rph: R, Pcu: Pcu, Pfe: Pfe, Pfw: Pfw, Pst: 0.01 * Pout, Ploss: Ploss, Pin: Pin, eta: Pout / Pin, theta: theta * 180 / Math.PI, duty: duty, Lal: lamPk / Ipk, Lun: lamPk / Ipk / 6, Idc: Pin / V, wd: Math.sqrt(4 * Aw / Math.PI), Aslot: Aslot };
    for (var k in g) r[k] = g[k];
    r.curve = []; var wb = wm; [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3].forEach(function (x) { var wx = wb * x; r.curve.push({ x: x, n: n * x, T: x <= 1 ? T : T / x, P: x <= 1 ? Pout * x : Pout }) });
    if (D * Math.PI * ns > 60) r.warn.push('sw_tip'); if (r.Idc > 2 * Pout / V) r.warn.push('sw_idc'); r.warn.push('sw_converter', 'sw_noise');
    return r;
  };
})();
