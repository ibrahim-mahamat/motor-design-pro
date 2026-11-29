/* UI for brushed DC, universal, synchronous reluctance and switched reluctance machines + report cover (all machines) */
var XK = ['dc', 'un', 'sr', 'sw'];
var XNAME = { dc: 'Brushed DC Machine', un: 'Universal Motor', sr: 'Synchronous Reluctance Motor', sw: 'Switched Reluctance Motor' };
var XW = {
  un_infeasible: 'The voltage/power combination is hard to reach with a universal motor: check V, power and speed.',
  dc_speed_limit: 'Armature peripheral speed limited to 35 m/s: the armature was made longer and thinner.',
  dc_eseg: 'Average voltage between commutator segments above 15 V: increase segments (coils per slot).',
  dc_segpitch: 'Commutator segment pitch below 3.5 mm: use a larger commutator or fewer segments.',
  dc_pole_tall: 'Field winding window is tall (> 35 % of armature diameter): check geometry, consider thinner wire or lower current density.',
  dc_series_runaway: 'Series-excited: never run unloaded, speed rises very high at light load.',
  dc_ish_high: 'Shunt field current above 8 % of armature current.',
  dc_interpoles: 'Above about 11 kW, commutating poles (interpoles) and compensating winding are normally needed. They are not designed here.',
  slot_deep: 'Armature slot deep and narrow (depth/width > 6).',
  sr_pf_low: 'Power factor below 0.6: typical for reluctance machines, size the inverter accordingly.',
  sr_turns_scale: 'Turns were rescaled by more than 2x to match the voltage: check the frame/voltage combination.',
  sr_inverter: 'Needs a vector-controlled inverter (MTPA). It does not run directly on the grid.',
  sw_mmf_low: 'Current raised so the coil MMF can saturate the pole (aligned position).',
  sw_tip: 'Rotor tip speed above 60 m/s.', sw_idc: 'DC-link current is high versus rated power.',
  sw_converter: 'Needs an asymmetric half-bridge converter and rotor position sensing.', sw_noise: 'Switched reluctance machines have higher torque ripple and acoustic noise than induction machines.'
};
function xFld(id, lab, ph, v) { return fld(id, lab, ph, v) }
function xSel(id, lab, opts, v) { return '<label class="fl"><span>' + lab + '</span><select id="' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(v) == String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>' }).join('') + '</select></label>' }
function xFormHTML(v) {
  var k = TYPE, h = '<div class="grid">', pw = X('Puissance mécanique (kW)', 'Mekanik güç (kW)', 'Output power (kW)');
  if (k == 'dc') h += xFld('kW', pw, 'ex. 5', v('kW')) + xFld('V', X('Tension d\'induit (V DC)', 'Endüvi gerilimi (V DC)', 'Terminal voltage (V DC)'), 'ex. 220', v('V')) + xFld('n', X('Vitesse nominale (tr/min)', 'Nominal hız (dev/dk)', 'Rated speed (rpm)'), 'ex. 1500', v('n')) + xSel('poles', t('poles'), [[2, 2], [4, 4], [6, 6], [8, 8]], v('poles') || 4);
  if (k == 'un') h += xFld('kW', pw, 'ex. 0.3', v('kW')) + xFld('V', X('Tension (V)', 'Gerilim (V)', 'Voltage (V)'), 'ex. 230', v('V')) + xFld('f', X('Fréquence (Hz, 0 = continu)', 'Frekans (Hz, 0 = DC)', 'Frequency (Hz, 0 = DC)'), 'ex. 50', v('f')) + xFld('n', X('Vitesse nominale (tr/min)', 'Nominal hız (dev/dk)', 'Rated speed (rpm)'), 'ex. 15000', v('n'));
  if (k == 'sr') h += xFld('kW', pw, 'ex. 1.5', v('kW')) + xFld('V', t('volt'), 'ex. 380', v('V')) + xFld('f', t('freq'), 'ex. 50', v('f')) + xSel('poles', t('poles'), [[2, 2], [4, 4], [6, 6]], v('poles') || 4);
  if (k == 'sw') h += xFld('kW', pw, 'ex. 1.5', v('kW')) + xFld('V', X('Tension du bus DC (V)', 'DC bara gerilimi (V)', 'DC bus voltage (V)'), 'ex. 310', v('V')) + xFld('n', X('Vitesse nominale (tr/min)', 'Nominal hız (dev/dk)', 'Rated speed (rpm)'), 'ex. 3000', v('n')) + xSel('phases', X('Nombre de phases', 'Faz sayısı', 'Number of phases'), [[3, '3 (6/4 or 12/8)'], [4, '4 (8/6)']], v('phases') || 3) + (v('phases') == 4 ? '' : xSel('config', 'Stator/Rotor poles', [['6/4', '6/4'], ['12/8', '12/8']], v('config') || '6/4'));
  h += '</div><details><summary>' + t('adv') + '</summary><p class="hint">' + t('advhint') + '</p><div class="grid">';
  if (k == 'dc' || k == 'un') h += xFld('xeta', X('Rendement supposé (%)', 'Varsayılan verim (%)', 'Assumed efficiency (%)'), 'auto', v('xeta'));
  if (k == 'sr') h += xFld('xbar', 'Number of flux barriers per pole', 'auto', v('xbar')) + xFld('xsal', 'Saliency ratio Ld/Lq', 'auto', v('xsal'));
  if (k == 'sw') h += xFld('xnone', '-', '', '').replace('<input ', '<input disabled ');
  return h + '</div></details>';
}
function goX() {
  var k = TYPE, err = $('err'), g = function (id) { return $(id) ? num(id) : null };
  window.FV = window.FV || {}; ['kW', 'V', 'f', 'n', 'poles', 'phases', 'config', 'xeta', 'xbar', 'xsal'].forEach(function (id) { if ($(id)) FV[id] = $(id).value });
  var kW = g('kW'), V = g('V');
  if (!(kW > 0) || !(V > 0)) { err.textContent = t('needAll'); return }
  var inp = { kW: kW, V: V }, r;
  try {
    if (k == 'dc') { var n = g('n'); if (!(n > 0)) { err.textContent = t('needAll'); return } inp.n = n; inp.poles = parseInt($('poles').value); inp.dctype = FV.dctype || 'shunt'; if (g('xeta')) inp.eta = g('xeta'); r = Eng.designDC(inp) }
    if (k == 'un') { var n2 = g('n'), f = g('f'); if (!(n2 > 0) || f === null) { err.textContent = t('needAll'); return } inp.n = n2; inp.f = f; inp.poles = 2; if (g('xeta')) inp.eta = g('xeta'); r = Eng.designUN(inp) }
    if (k == 'sr') { var f2 = g('f'); if (!(f2 > 0)) { err.textContent = t('needAll'); return } inp.f = f2; inp.poles = parseInt($('poles').value); if (g('xbar')) inp.barriers = g('xbar'); if (g('xsal')) inp.saliency = g('xsal'); r = Eng.designSR(inp) }
    if (k == 'sw') { var n3 = g('n'); if (!(n3 > 0)) { err.textContent = t('needAll'); return } inp.n = n3; inp.phases = parseInt($('phases').value); inp.config = $('config') ? $('config').value : '6/4'; r = Eng.designSW(inp) }
  } catch (e) { err.textContent = 'Error: ' + e.message; return }
  if (!r || r.fail || isNaN(r.eta)) { err.textContent = X('Conception impossible avec ces données', 'Bu verilerle tasarım mümkün değil', 'No feasible design for these inputs'); return }
  err.textContent = ''; LAST = r; window.SHOWREP = true; renderReport(r); drawForm(); $('rep').innerHTML = repHTML(r); window.scrollTo(0, 0);
}
function xSections(r) {
  var k = r.kind, I = r.inp, S = [], N = nf, M = function (x, d) { return mm(x, d) };
  if (k == 'dc' || k == 'un') {
    var u = k == 'un', typ = r.dctype;
    S.push(['Machine', [['Machine Type', u ? 'Universal Motor' : 'Brushed DC Motor (' + (typ == 'shunt' ? 'shunt' : typ == 'series' ? 'series' : 'compound, cumulative long-shunt') + ')', ''], ['Rated Output Power', N(I.kW, 3), 'kW'], ['Rated Voltage', N(I.V, 1), u ? 'V (' + (r.f > 0 ? 'AC ' + r.f + ' Hz' : 'DC') + ')' : 'V DC'], ['Rated Speed', N(I.n, 0), 'rpm'], ['Number of Poles', r.P, ''], ['Rated Torque', N(r.T, 3), 'N·m'], ['Frictional and Windage Loss', N(r.Pfw, 1), 'W']]]);
    S.push(['Armature (Rotor)', [['Outer Diameter', M(r.D, 2), 'mm'], ['Inner Diameter', M(r.Di, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Stacking Factor', '0.93', ''], ['Steel Type', 'M19_24G', ''], ['Number of Slots', r.Ss, ''], ['Peripheral Speed', N(r.vp, 1), 'm/s'], ['Air Gap', M(r.lg, 2), 'mm'], ['Shaft Diameter (min)', M(r.Dsh, 1), 'mm']]]);
    S.push(['Armature Slot', [['Slot Depth', M(r.ds, 2), 'mm'], ['Slot Width (mean)', M(r.bs, 2), 'mm'], ['Tooth Width', M(r.wt, 2), 'mm'], ['Tooth Flux Density', N(r.Bt, 2), 'T'], ['Core Depth', M(r.dcore, 2), 'mm'], ['Core Flux Density', N(r.Bc, 2), 'T']]]);
    S.push(['Armature Winding', [['Winding Type', r.a == 2 ? 'Wave' : 'Lap', ''], ['Parallel Paths', r.a, ''], ['Total Conductors Z', r.Z, ''], ['Conductors per Slot', N(r.Zs, 0), ''], ['Coils per Slot (u)', r.u, ''], ['Turns per Coil', r.Nt, ''], ['Wire Diameter', 'Ø' + N(r.da * 1000, 2), 'mm'], ['Current Density', N(r.delta, 2), 'A/mm²'], ['Armature Resistance (115 °C)', N(r.Ra, 3), 'Ω'], ['Armature Current', N(r.Ia, 2), 'A'], ['Induced EMF', N(r.Ea, 1), 'V'], ['Flux per Pole', N(r.Phi * 1000, 3), 'mWb']]]);
    S.push(['Commutator and Brushes', [['Number of Segments', r.Nc, ''], ['Commutator Diameter', M(r.Dc, 1), 'mm'], ['Segment Pitch', M(r.segp, 2), 'mm'], ['Avg. Voltage between Segments', N(r.Eseg, 1), 'V'], ['Number of Brush Arms', r.arms, ''], ['Brush Width', M(r.wb, 1), 'mm'], ['Brush Length (axial)', M(r.lb, 1), 'mm'], ['Brush Current Density', N(r.Jb / 1e4, 1), 'A/cm²'], ['Brush Voltage Drop (pair)', '2.0', 'V']]]);
    S.push(['Stator (Field Poles and Yoke)', [['Outer Diameter (frame core)', M(r.Do, 1), 'mm'], ['Pole Body Width', M(r.bp, 1), 'mm'], ['Pole Arc', M(r.bpa, 1), 'mm'], ['Pole Height (with winding)', M(r.hp, 1), 'mm'], ['Pole Flux Density', N(r.Bp, 2), 'T'], ['Yoke Thickness', M(r.dy, 1), 'mm'], ['Air-Gap MMF per Pole', N(r.ATg, 0), 'A·t'], ['Teeth + Core + Pole + Yoke MMF', N(r.ATt + r.ATc + r.ATp + r.ATy, 0), 'A·t'], ['No-load MMF per Pole', N(r.Fnl, 0), 'A·t']]]);
    var fw = []; if (r.Nsh) fw.push(['Shunt Field Turns per Pole', r.Nsh, ''], ['Shunt Wire Diameter', 'Ø' + N(Math.sqrt(4 * r.Ash / Math.PI) * 1000, 2), 'mm'], ['Shunt Field Current', N(r.Ish, 3), 'A'], ['Shunt Field Resistance', N(r.Rsh, 1), 'Ω']);
    if (r.Nse) fw.push(['Series Field Turns per Pole', r.Nse, ''], ['Series Wire Section', N(r.Ase * 1e6, 2), 'mm²'], ['Series Field Resistance', N(r.Rse, 3), 'Ω']);
    S.push(['Field Winding', fw]);
    S.push(['Losses and Performance', [['Armature Copper Loss', N(r.Pcua, 1), 'W'], ['Shunt Field Loss', N(r.Pcush, 1), 'W'], ['Series Field Loss', N(r.Pcuse, 1), 'W'], ['Brush Electrical Loss', N(r.Pbr, 1), 'W'], ['Iron-Core Loss', N(r.Pfe, 1), 'W'], ['Friction and Windage (incl. brushes)', N(r.Pfw, 1), 'W'], ['Stray Loss', N(r.Pst, 1), 'W'], ['Total Loss', N(r.Ploss, 1), 'W'], ['Input Power', N(r.Pin, 1), 'W'], ['Efficiency', N(r.eta * 100, 2), '%'], ['Line Current', N(r.Iline, 2), 'A'], ['Starting Current (no starter)', N(r.Ist, 1), 'A'], ['Starter Resistance for 1.5 × rated', N(r.Rstart, 3), 'Ω']].concat(u && r.f > 0 ? [['Power Factor', N(r.pf, 3), '']] : [], r.nUnloaded ? [['Approx. No-load Speed', N(r.nUnloaded, 0), 'rpm']] : [])]);
  }
  if (k == 'sr') {
    S.push(['Machine', [['Machine Type', 'Synchronous Reluctance Motor (MTPA, inverter-fed)', ''], ['Number of Poles', I.poles, ''], ['Rated Output Power', N(I.kW, 3), 'kW'], ['Rated Voltage', N(I.V, 1), 'V'], ['Frequency', N(r.f, 1), 'Hz'], ['Rated Speed (synchronous)', N(r.ns, 0), 'rpm'], ['Rated Torque', N(r.T, 3), 'N·m'], ['Frictional Loss', N(r.Pfw, 1), 'W']]]);
    S.push(['Stator', [['Outer Diameter', M(r.Do, 2), 'mm'], ['Inner Diameter', M(r.D, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Number of Slots', r.Ss, ''], ['Steel Type', 'M19_24G', ''], ['Turns per Phase', r.Tph, ''], ['Conductors per Slot', r.Zs, ''], ['Phase Resistance', N(r.R1, 3), 'Ω']]]);
    S.push(['Rotor (flux-barrier)', [['Outer Diameter', M(r.Dr, 2), 'mm'], ['Air Gap', M(r.lg, 2), 'mm'], ['Number of Barriers per Pole', r.nb, ''], ['Barrier Width (typ.)', M(r.barW, 2), 'mm'], ['Tangential Rib (typ.)', M(r.rib, 2), 'mm'], ['Saliency Ratio Ld/Lq', N(r.xi, 2), '']]]);
    S.push(['Electrical Model (dq)', [['d-axis Reactance Xd', N(r.Xd, 2), 'Ω'], ['q-axis Reactance Xq', N(r.Xq, 2), 'Ω'], ['Ld', N(r.Ld * 1000, 1), 'mH'], ['Lq', N(r.Lq * 1000, 1), 'mH'], ['Current (rms, MTPA)', N(r.Irms, 2), 'A'], ['Current Angle (MTPA)', '45', '° el'], ['Phase Voltage Required', N(r.Vreq, 1), 'V'], ['Turns scale vs induction frame', N(r.turnsScale, 2), '×'], ['Frame scale vs induction rating', N(r.frameScale, 2), '×']]]);
    S.push(['Losses and Performance', [['Stator Copper Loss', N(r.Pcu, 1), 'W'], ['Iron-Core Loss', N(r.Pfe, 1), 'W'], ['Friction and Windage', N(r.Pfw, 1), 'W'], ['Stray Loss', N(r.Pst, 1), 'W'], ['Total Loss', N(r.Ploss, 1), 'W'], ['Input Power', N(r.Pin, 1), 'W'], ['Efficiency', N(r.eta * 100, 2), '%'], ['Power Factor', N(r.pf, 3), '']]]);
  }
  if (k == 'sw') {
    S.push(['Machine', [['Machine Type', 'Switched Reluctance Motor ' + r.Ns + '/' + r.Nr, ''], ['Number of Phases', r.m, ''], ['Rated Output Power', N(I.kW, 3), 'kW'], ['DC Bus Voltage', N(I.V, 1), 'V'], ['Rated Speed', N(I.n, 0), 'rpm'], ['Rated Torque', N(r.T, 3), 'N·m'], ['Stroke (step) Angle', N(r.stepDeg, 2), '° mech'], ['Frictional Loss', N(r.Pfw, 1), 'W']]]);
    S.push(['Stator', [['Outer Diameter', M(r.Do, 2), 'mm'], ['Inner Diameter', M(r.D, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Stacking Factor', '0.95', ''], ['Steel Type', 'M19_24G', ''], ['Number of Poles', r.Ns, ''], ['Pole Embrace (arc)', N(r.bs_deg, 1), '° mech'], ['Pole Width', M(r.ws, 2), 'mm'], ['Yoke Thickness', M(r.by, 2), 'mm'], ['Slot Depth', M(r.hs, 2), 'mm']]]);
    S.push(['Rotor', [['Outer Diameter', M(r.D - 2 * r.lg, 2), 'mm'], ['Air Gap', M(r.lg, 2), 'mm'], ['Number of Poles', r.Nr, ''], ['Pole Embrace (arc)', N(r.br_deg, 1), '° mech'], ['Pole Width', M(r.wr, 2), 'mm'], ['Yoke Thickness', M(r.hr, 2), 'mm'], ['Shaft Diameter (min)', M(r.Dsh, 1), 'mm']]]);
    S.push(['Winding', [['Turns per Phase', r.Nph, ''], ['Turns per Pole', r.Npole, ''], ['Wire Diameter', 'Ø' + N(r.wd * 1000, 2), 'mm'], ['Current Density', N(r.delta, 2), 'A/mm²'], ['Phase Resistance (115 °C)', N(r.Rph, 3), 'Ω'], ['Peak Phase Current', N(r.Ipk, 2), 'A'], ['RMS Phase Current', N(r.Irms, 2), 'A'], ['Conduction Angle', N(r.theta, 1), '° mech'], ['Peak Flux Linkage', N(r.lamPk * 1000, 2), 'mWb·t'], ['Aligned Inductance (approx.)', N(r.Lal * 1000, 2), 'mH'], ['Unaligned Inductance (approx.)', N(r.Lun * 1000, 2), 'mH'], ['Pole Flux Density (aligned)', N(r.Bs, 2), 'T']]]);
    S.push(['Losses and Performance', [['Phase Copper Loss', N(r.Pcu, 1), 'W'], ['Iron-Core Loss', N(r.Pfe, 1), 'W'], ['Friction and Windage', N(r.Pfw, 1), 'W'], ['Stray Loss', N(r.Pst, 1), 'W'], ['Total Loss', N(r.Ploss, 1), 'W'], ['Input Power', N(r.Pin, 1), 'W'], ['DC-link Current', N(r.Idc, 2), 'A'], ['Efficiency', N(r.eta * 100, 2), '%'], ['Torque per Rotor Volume', N(r.TRV / 1000, 1), 'kN·m/m³']]]);
  }
  return S;
}
/* generic drawings */
function xP(cx, cy, rad, ang) { return (cx + rad * Math.cos(ang)).toFixed(1) + ',' + (cy - rad * Math.sin(ang)).toFixed(1) }
function xSketch(r) {
  var C = 180, k = r.kind, s = '<svg viewBox="0 0 360 360" class="sk"><rect width="360" height="360" fill="#fff"/>', sc, Ro = 160;
  var O = '#37474f';
  if (k == 'dc' || k == 'un') {
    sc = Ro / (r.Do / 2); var Rg = r.D / 2 * sc, Rb = (r.Di / 2) * sc, P = r.P, ro = Rg + r.lg * sc;
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="' + O + '"/>';
    for (var i = 0; i < P; i++) { var th = i * 2 * Math.PI / P + Math.PI / P, hb = r.bp * sc / 2, ha = r.bpa * sc / 2, rin = ro, rbase = Ro - r.dy * sc;
      var pts = [[rbase, -hb], [rin + 10, -hb], [rin, -ha], [rin, ha], [rin + 10, hb], [rbase, hb]].map(function (q) { return (C + q[0] * Math.cos(th) - q[1] * Math.sin(th)).toFixed(1) + ',' + (C - q[0] * Math.sin(th) - q[1] * Math.cos(th)).toFixed(1) });
      s += '<polygon points="' + pts.join(' ') + '" fill="#90a4ae" stroke="' + O + '"/>';
      var cw = [[rbase - 2, -hb - 7], [rin + 14, -hb - 7], [rin + 14, -hb], [rbase - 2, -hb]], cw2 = [[rbase - 2, hb], [rin + 14, hb], [rin + 14, hb + 7], [rbase - 2, hb + 7]];
      [cw, cw2].forEach(function (c) { s += '<polygon points="' + c.map(function (q) { return (C + q[0] * Math.cos(th) - q[1] * Math.sin(th)).toFixed(1) + ',' + (C - q[0] * Math.sin(th) - q[1] * Math.cos(th)).toFixed(1) }).join(' ') + '" fill="#ef6c00" stroke="#bf360c" stroke-width=".5"/>' }) }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rg + '" fill="#eceff1" stroke="' + O + '"/>';
    for (var j = 0; j < r.Ss; j++) { var a = (j + 0.5) / r.Ss * 2 * Math.PI, hw = r.bs * sc / 2, dd = r.ds * sc, q2 = [[Rg, -hw * .5], [Rg - dd, -hw], [Rg - dd, hw], [Rg, hw * .5]].map(function (q) { return (C + q[0] * Math.cos(a) - q[1] * Math.sin(a)).toFixed(1) + ',' + (C - q[0] * Math.sin(a) - q[1] * Math.cos(a)).toFixed(1) }); s += '<polygon points="' + q2.join(' ') + '" fill="#ffcc80" stroke="#8d6e63" stroke-width=".4"/>' }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rb + '" fill="#b0bec5" stroke="' + O + '"/><circle cx="' + C + '" cy="' + C + '" r="' + (r.Dsh / 2 * sc) + '" fill="#fff" stroke="' + O + '"/>';
  }
  if (k == 'sr') {
    sc = Ro / (r.Do / 2); var Rg2 = r.D / 2 * sc, Rr = r.Dr / 2 * sc;
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="' + O + '"/><circle cx="' + C + '" cy="' + C + '" r="' + Rg2 + '" fill="#fff" stroke="' + O + '"/>';
    for (var i3 = 0; i3 < r.Ss; i3++) { var a3 = (i3 + .5) / r.Ss * 2 * Math.PI, hw3 = (r.im.slotWdgW0 || 0.004) * sc / 2; s += '<polygon points="' + [[Rg2, -hw3], [Rg2 + r.im.dst * sc, -hw3 * 1.6], [Rg2 + r.im.dst * sc, hw3 * 1.6], [Rg2, hw3]].map(function (q) { return (C + q[0] * Math.cos(a3) - q[1] * Math.sin(a3)).toFixed(1) + ',' + (C - q[0] * Math.sin(a3) - q[1] * Math.cos(a3)).toFixed(1) }).join(' ') + '" fill="#fff" stroke="#546e7a" stroke-width=".4"/>' }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rr + '" fill="#90a4ae" stroke="' + O + '"/>';
    var np = r.inp.poles;
    for (var pi = 0; pi < np; pi++) { var th0 = pi * 2 * Math.PI / np; for (var b = 1; b <= r.nb; b++) { var rb = Rr * (1 - 0.17 * b), w0 = Math.PI / np * (0.95 - 0.12 * b); var p1 = [], p2 = [], N = 14; for (var q3 = 0; q3 <= N; q3++) { var aa = th0 - w0 + 2 * w0 * q3 / N; p1.push(xP(C, C, rb, aa)); p2.push(xP(C, C, rb - Rr * 0.06, aa)) } s += '<polygon points="' + p1.join(' ') + ' ' + p2.reverse().join(' ') + '" fill="#fff" stroke="#37474f" stroke-width=".4"/>' } }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + (Rr * 0.18) + '" fill="#fff" stroke="' + O + '"/>';
  }
  if (k == 'sw') {
    sc = Ro / (r.Do / 2); var Rg3 = r.D / 2 * sc, ws = r.ws * sc / 2, hsd = r.hs * sc, Rr3 = (r.D / 2 - r.lg) * sc, wr = r.wr * sc / 2, hrd = Rr3 - (r.Dri / 2) * sc;
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="' + O + '"/><circle cx="' + C + '" cy="' + C + '" r="' + (Rg3 + hsd) + '" fill="#fff" stroke="' + O + '"/>';
    for (var i4 = 0; i4 < r.Ns; i4++) { var a4 = i4 * 2 * Math.PI / r.Ns; var pts4 = [[Rg3 + hsd + 1, -ws], [Rg3, -ws], [Rg3, ws], [Rg3 + hsd + 1, ws]].map(function (q) { return (C + q[0] * Math.cos(a4) - q[1] * Math.sin(a4)).toFixed(1) + ',' + (C - q[0] * Math.sin(a4) - q[1] * Math.cos(a4)).toFixed(1) }); s += '<polygon points="' + pts4.join(' ') + '" fill="#cfd8dc" stroke="' + O + '" stroke-width=".6"/>';
      [[-ws - 6, -ws], [ws, ws + 6]].forEach(function (ww) { s += '<polygon points="' + [[Rg3 + hsd - 2, ww[0]], [Rg3 + 3, ww[0]], [Rg3 + 3, ww[1]], [Rg3 + hsd - 2, ww[1]]].map(function (q) { return (C + q[0] * Math.cos(a4) - q[1] * Math.sin(a4)).toFixed(1) + ',' + (C - q[0] * Math.sin(a4) - q[1] * Math.cos(a4)).toFixed(1) }).join(' ') + '" fill="' + (['#ef6c00', '#2e7d32', '#1565c0', '#8e24aa'][i4 % r.m]) + '" stroke="none" opacity=".85"/>' }) }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + (Rr3 - hrd) + '" fill="#90a4ae" stroke="' + O + '"/>';
    for (var j4 = 0; j4 < r.Nr; j4++) { var a5 = j4 * 2 * Math.PI / r.Nr, pts5 = [[Rr3 - hrd - 1, -wr], [Rr3, -wr * 0.9], [Rr3, wr * 0.9], [Rr3 - hrd - 1, wr]].map(function (q) { return (C + q[0] * Math.cos(a5) - q[1] * Math.sin(a5)).toFixed(1) + ',' + (C - q[0] * Math.sin(a5) - q[1] * Math.cos(a5)).toFixed(1) }); s += '<polygon points="' + pts5.join(' ') + '" fill="#90a4ae" stroke="' + O + '" stroke-width=".6"/>' }
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + (r.Dsh / 2 * sc) + '" fill="#fff" stroke="' + O + '"/>';
  }
  return s + '<text x="180" y="355" font-size="10" text-anchor="middle" fill="#455a64">' + XNAME[k] + (k == 'sw' ? ' ' + r.Ns + '/' + r.Nr : '') + ' · Do ' + mm(r.Do, 0) + ' mm</text></svg>';
}
function xChart(pts, xs, ys, xl, yl, col, W, H) {
  W = W || 340; H = H || 200; var ml = 46, mb = 28, mt = 12, mr = 10;
  var xm = Math.max.apply(null, pts.map(function (p) { return p[xs] })), ym = Math.max.apply(null, pts.map(function (p) { return p[ys] })) * 1.08, x0 = Math.min.apply(null, pts.map(function (p) { return p[xs] }));
  function ax(x) { return ml + (x - x0) / (xm - x0) * (W - ml - mr) } function ay(y) { return H - mb - y / ym * (H - mb - mt) }
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  for (var g = 0; g <= 4; g++) { var yy = ay(ym * g / 4); s += '<line x1="' + ml + '" y1="' + yy + '" x2="' + (W - mr) + '" y2="' + yy + '" stroke="#eceff1"/><text x="' + (ml - 4) + '" y="' + (yy + 3) + '" font-size="8" text-anchor="end" fill="#546e7a">' + nf(ym * g / 4, ym > 100 ? 0 : 1) + '</text>' }
  s += '<polyline fill="none" stroke="' + col + '" stroke-width="2" points="' + pts.map(function (p) { return ax(p[xs]).toFixed(1) + ',' + ay(p[ys]).toFixed(1) }).join(' ') + '"/>' + pts.map(function (p) { return '<circle cx="' + ax(p[xs]).toFixed(1) + '" cy="' + ay(p[ys]).toFixed(1) + '" r="2.2" fill="' + col + '"/>' }).join('');
  s += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/><text x="' + (W / 2) + '" y="' + (H - 6) + '" font-size="9" text-anchor="middle">' + xl + '</text><text x="11" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 11 ' + (H / 2) + ')" text-anchor="middle">' + yl + '</text></svg>';
  return s;
}
function xCurves(r) {
  var h = '';
  if (r.kind == 'dc' || r.kind == 'un') { h += '<p class="cap">Speed vs armature current</p>' + xChart(r.curve, 'Ia', 'n', 'Ia (A)', 'n (rpm)', '#1565c0') + '<p class="cap">Torque vs armature current</p>' + xChart(r.curve, 'Ia', 'T', 'Ia (A)', 'T (N·m)', '#ef6c00') }
  if (r.kind == 'sr') h += '<p class="cap">Torque vs current angle γ (at rated current)</p>' + xChart(r.gammaCurve, 'g', 'T', 'γ (° el)', 'T (N·m)', '#1565c0');
  if (r.kind == 'sw') h += '<p class="cap">Torque vs speed (constant torque, then constant power)</p>' + xChart(r.curve, 'n', 'T', 'n (rpm)', 'T (N·m)', '#1565c0') + '<p class="cap">Output power vs speed</p>' + xChart(r.curve, 'n', 'P', 'n (rpm)', 'P (W)', '#2e7d32');
  return h;
}
function xRepHTML(r) {
  var S = xSections(r), h = '<div class="card rep"><div class="bar"><button class="bk" onclick="back()">' + t('back') + '</button><button onclick="doPrint()">' + t('print') + '</button><button onclick="doShare()">' + t('share') + '</button></div>';
  h += '<h2>' + t('title') + ' · ' + XNAME[r.kind] + '</h2><p class="disc">' + t('disc') + '</p>';
  S.forEach(function (s) { h += sheetSec(s[0], s[1]) });
  h += sec('s_sk', xSketch(r)); h += sec('s_curv', xCurves(r));
  var w = r.warn.filter(function (x, j, a) { return a.indexOf(x) == j }); h += sec('s_chk', w.length ? '<ul class="w">' + w.map(function (k) { return '<li>' + (XW[k] || k) + '</li>' }).join('') + '</ul>' : '<p class="ok">✓ ' + t('w_none') + '</p>');
  return h + '</div>';
}
function xText(r) { var t0 = t('title') + ' - ' + XNAME[r.kind] + '\n' + t('disc') + '\n'; xSections(r).forEach(function (s) { t0 += '\n[' + s[0] + ']\n'; s[1].forEach(function (x) { t0 += x[0] + ': ' + x[1] + ' ' + (x[2] || '') + '\n' }) }); return t0 + '\nEng. Mahamat Alamine Ibrahim · Motor Design Pro' }

/* RMxprt-style input sheet (field names from the Ansys RMxprt help: Universal Motor, Switched Reluctance Motor, General DC Machine rotor winding) */
function xSheet(r) {
  var k = r.kind, I = r.inp, N = nf, M = mm, h = '', A = X('(supposé)', '(varsayım)', '(assumed)');
  var note = '<p class="cap">' + X('Fiche de saisie : noms des champs des fenêtres Ansys RMxprt (aide Ansys). Les valeurs marquées (supposé) ne sont pas calculées : valeur typique.', 'Giriş formu: Ansys RMxprt pencerelerindeki alan adları (Ansys yardımı). (varsayım) işaretli değerler hesaplanmaz, tipik değerdir.', 'Input sheet: field names of the Ansys RMxprt windows (Ansys help). Values marked (assumed) are not computed: typical value.') + '</p>';
  if (k == 'un' || k == 'dc') {
    var u = k == 'un';
    h += sheetSec('Machine', [['Machine Type', u ? 'Universal Motor' : 'General DC Machine (' + ({ shunt: 'shunt', series: 'series', comp: 'compound' }[r.dctype]) + ')', ''], ['Rated Output Power', N(I.kW, 3), 'kW'], ['Rated Voltage', N(I.V, 1), 'V'], ['Rated Speed', N(I.n, 0), 'rpm'], ['Operating Temperature', '115', '°C ' + A], ['Load Type', 'Const Speed', A]].concat(u ? [['Frequency', N(r.f, 1), 'Hz']] : [], [['Frictional Loss', N(r.Pfw, 2), 'W'], ['Wind Loss', '0', 'W'], ['Reference Speed', N(I.n, 0), 'rpm']]));
    h += sheetSec('Stator', [['Outer Diameter', M(r.Do, 2), 'mm'], ['Inner Diameter', M(r.D + 2 * r.lg, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Stacking Factor', '0.93', ''], ['Steel Type', 'M19_24G', '']]);
    h += sheetSec('Stator > Pole', [['Embrace', '0.68', ''], ['Offset', '0', 'mm'], ['PoleWidth', M(r.bp, 2), 'mm'], ['Ty (yoke thickness)', M(r.dy, 2), 'mm'], ['Ts (shoe-tip thickness)', '3', 'mm ' + A], ['R1, R2, R3, R4, R5, R6', '0', A]]);
    var fw = [['Insulation Thickness', '0.5', 'mm ' + A], ['End Adjustment', '0', 'mm'], ['Parallel Branches', '1', '']];
    if (r.Nsh) fw.push(['Turns per Pole (shunt)', r.Nsh, ''], ['Wire Size (shunt)', 'Ø' + N(Math.sqrt(4 * r.Ash / Math.PI) * 1000, 2), 'mm']);
    if (r.Nse) fw.push(['Turns per Pole (series)', r.Nse, ''], ['Wire Size (series)', 'Ø' + N(Math.sqrt(4 * r.Ase / Math.PI) * 1000, 2), 'mm']);
    fw.push(['Number of Strands', '1', ''], ['Wire Wrap', '0 (auto)', 'mm']);
    h += sheetSec('Stator > Winding (field)', fw);
    h += sheetSec('Rotor', [['Outer Diameter', M(r.D, 2), 'mm'], ['Inner Diameter', M(r.Di, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Steel Type', 'M19_24G', ''], ['Stacking Factor', '0.93', ''], ['Number of Slots', r.Ss, '']]);
    h += sheetSec('Rotor > Slot', [['Slot depth', M(r.ds, 2), 'mm'], ['Slot width (mean)', M(r.bs, 2), 'mm'], ['Tooth width', M(r.wt, 2), 'mm'], ['Slot Liner', '0.3', 'mm ' + A]]);
    h += sheetSec('Rotor > Winding', [['Winding Type', r.a == 2 ? 'Wave' : 'Lap', ''], ['Multiplex Number', '1', ''], ['Virtual Slots', r.u, ''], ['Conductors per Slot', N(r.Zs, 0), ''], ['Coil Pitch', Math.max(1, Math.round(r.Ss / r.P)), 'slots'], ['Number of Strands', '1', ''], ['Wire Wrap', '0 (auto)', 'mm'], ['Wire Size', 'Ø' + N(r.da * 1000, 2), 'mm'], ['Input Half-turn Length', 'unchecked', ''], ['End Adjustment', '0', 'mm']]);
  }
  if (k == 'sw') {
    var as = 360 / r.Ns, ar = 360 / r.Nr;
    h += sheetSec('Machine', [['Machine Type', 'Switched Reluctance Motor', ''], ['Frictional Loss', N(r.Pfw, 2), 'W'], ['Wind Loss', '0', 'W'], ['Reference Speed', N(I.n, 0), 'rpm'], ['Control Type', 'DC', A], ['Circuit Type', 'Half-Voltage', A], ['Rated Output Power', N(I.kW, 3), 'kW'], ['Rated Voltage (DC bus)', N(I.V, 1), 'V'], ['Rated Speed', N(I.n, 0), 'rpm']]);
    h += sheetSec('Stator', [['Outer Diameter', M(r.Do, 2), 'mm'], ['Inner Diameter', M(r.D, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Stacking Factor', '0.95', ''], ['Steel Type', 'M19_24G', ''], ['Number of Poles', r.Ns, ''], ['Embrace', N(r.bs_deg / as, 3), '(' + N(r.bs_deg, 1) + '° of ' + N(as, 1) + '°)'], ['Yoke Thickness', M(r.by, 2), 'mm']]);
    h += sheetSec('Rotor', [['Outer Diameter', M(r.D - 2 * r.lg, 2), 'mm'], ['Inner Diameter', M(r.Dri, 2), 'mm'], ['Length', M(r.L, 2), 'mm'], ['Steel Type', 'M19_24G', ''], ['Stacking Factor', '0.95', ''], ['Number of Poles', r.Nr, ''], ['Embrace', N(r.br_deg / ar, 3), '(' + N(r.br_deg, 1) + '° of ' + N(ar, 1) + '°)'], ['Yoke Thickness', M(r.hr, 2), 'mm']]);
    h += sheetSec('Stator > Winding', [['Insulation Thickness', '0.5', 'mm ' + A], ['End Adjustment', '0', 'mm'], ['Parallel Branches', '1', ''], ['Turns per Pole', r.Npole, ''], ['Number of Strands', '1', ''], ['Wire Wrap', '0 (auto)', 'mm'], ['Wire Size', 'Ø' + N(r.wd * 1000, 2), 'mm']]);
  }
  return h ? '<div class="sheet"><h2>RMxprt Input Sheet</h2>' + note + h + '</div><h2 class="dd">' + X('Données détaillées de conception', 'Ayrıntılı tasarım verileri', 'Detailed design data') + '</h2>' : '';
}
var _xRep0 = xRepHTML;
xRepHTML = function (r) { var h = _xRep0(r), s = xSheet(r); if (!s) return h; var i = h.indexOf('</p>', h.indexOf('class="disc"')); return h.slice(0, i + 4) + s + h.slice(i + 4) };
