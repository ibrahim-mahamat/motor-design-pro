/* Motor Design Pro UI */
var LANGS = ['fr', 'tr', 'en'], LI = { fr: 0, tr: 1, en: 2 };
var T = {
  title: ['Motor Design Pro', 'Motor Design Pro', 'Motor Design Pro'],
  sub: ['Dimensionnement analytique préliminaire (pas de FEA)', 'Analitik ön boyutlandırma (FEA değildir)', 'Analytical preliminary sizing (not FEA)'],
  step1: ['1. Type de moteur', '1. Motor tipi', '1. Motor type'],
  step2: ['2. Données d\'entrée', '2. Giriş verileri', '2. Input data'],
  im: ['Asynchrone à cage', 'Asenkron (kafesli)', 'Induction (squirrel cage)'],
  ws: ['Synchrone à rotor bobiné', 'Sargılı rotorlu senkron', 'Wound-field synchronous'], sp: ['Monophasé à cage', 'Tek fazlı asenkron', 'Single-phase induction'], bldc: ['BLDC', 'BLDC', 'BLDC'], pmsm: ['PMSM', 'PMSM', 'PMSM'],
  soon: ['bientôt', 'yakında', 'coming soon'],
  speed: ['Vitesse nominale (tr/min, optionnel)', 'Nominal hız (dev/dk, isteğe bağlı)', 'Rated speed (rpm, optional)'], cur: ['Courant de ligne nominal (A, optionnel)', 'Nominal hat akımı (A, isteğe bağlı)', 'Rated line current (A, optional)'],
  steelL: ['Tôle magnétique', 'Sac malzemesi', 'Lamination steel'], gapO: ['Entrefer imposé (mm)', 'Hava aralığı sabit (mm)', 'Air gap override (mm)'], SsO: ['Encoches stator imposées', 'Stator oluk sayısı (sabit)', 'Stator slots override'], SrO: ['Encoches rotor imposées', 'Rotor oluk sayısı (sabit)', 'Rotor slots override'], kiO: ['Facteur d\'empilage', 'Paketleme faktörü', 'Stacking factor'],
  givenI: ['Courant donné / calculé', 'Verilen / hesaplanan akım', 'Given / computed current'], givenN: ['Vitesse donnée / calculée', 'Verilen / hesaplanan hız', 'Given / computed speed'],
  w_slip_target: ['Le glissement visé (vitesse donnée) n\'a pas pu être atteint avec les limites de densité de barre.', 'Hedef kayma (verilen hız) çubuk yoğunluğu sınırları içinde sağlanamadı.', 'Target slip (given speed) could not be reached within bar-density limits.'],
  power: ['Puissance (kW)', 'Güç (kW)', 'Power (kW)'], poles: ['Nombre de pôles', 'Kutup sayısı', 'Number of poles'],
  volt: ['Tension de ligne (V)', 'Hat gerilimi (V)', 'Line voltage (V)'], freq: ['Fréquence (Hz)', 'Frekans (Hz)', 'Frequency (Hz)'],
  conn: ['Couplage', 'Bağlantı', 'Connection'], auto: ['auto', 'otomatik', 'auto'], star: ['étoile (Y)', 'yıldız (Y)', 'star (Y)'], delta: ['triangle (Δ)', 'üçgen (Δ)', 'delta (Δ)'],
  adv: ['Hypothèses de conception (modifiables)', 'Tasarım varsayımları (düzenlenebilir)', 'Design assumptions (editable)'],
  advhint: ['Laissez vide pour la valeur par défaut calculée.', 'Boş bırakırsanız hesaplanan varsayılan kullanılır.', 'Leave empty to use the computed default.'],
  calc: ['Calculer et générer le rapport', 'Hesapla ve rapor oluştur', 'Calculate and generate report'],
  back: ['← Modifier', '← Düzenle', '← Edit'],
  print: ['PDF / Imprimer', 'PDF / Yazdır', 'PDF / Print'], share: ['Partager (texte)', 'Paylaş (metin)', 'Share (text)'],
  needAll: ['Entrez puissance, pôles, tension et fréquence.', 'Güç, kutup, gerilim ve frekansı girin.', 'Enter power, poles, voltage and frequency.'],
  polesEven: ['Le nombre de pôles doit être pair (2 à 12).', 'Kutup sayısı çift olmalı (2-12).', 'Poles must be even (2 to 12).'],
  disc: ['Résultats analytiques de dimensionnement préliminaire (équations classiques de conception de machines), pas une simulation éléments finis. Les valeurs sont à vérifier et affiner dans Ansys Maxwell / RMxprt. Rien n\'a été validé sur un prototype.',
    'Sonuçlar klasik makine tasarım denklemlerine dayalı analitik ön boyutlandırmadır, sonlu elemanlar (FEA) değildir. Değerler Ansys Maxwell / RMxprt ile doğrulanmalı ve iyileştirilmelidir. Prototiple doğrulanmamıştır.',
    'Results are analytical preliminary sizing (classical machine-design equations), not finite-element simulation. Verify and refine in Ansys Maxwell / RMxprt. Nothing here has been validated on a prototype.'],
  // sections
  s_sum: ['Résumé (point nominal)', 'Özet (nominal çalışma)', 'Summary (rated operation)'],
  s_in: ['Données d\'entrée et hypothèses', 'Giriş verileri ve varsayımlar', 'Inputs and assumptions'],
  s_main: ['Dimensions principales', 'Ana boyutlar', 'Main dimensions'],
  s_ss: ['Géométrie du stator (Maxwell)', 'Stator geometrisi (Maxwell)', 'Stator geometry (Maxwell)'],
  s_rs: ['Géométrie du rotor (Maxwell)', 'Rotor geometrisi (Maxwell)', 'Rotor geometry (Maxwell)'],
  s_wd: ['Bobinage statorique', 'Stator sargısı', 'Stator winding'],
  s_rc: ['Cage rotorique', 'Rotor kafesi', 'Rotor cage'],
  s_mat: ['Matériaux', 'Malzemeler', 'Materials'],
  s_mc: ['Circuit magnétique', 'Manyetik devre', 'Magnetic circuit'],
  s_ckt: ['Circuit équivalent (par phase, ramené au stator)', 'Eşdeğer devre (faz başına, statora indirgenmiş)', 'Equivalent circuit (per phase, referred to stator)'],
  s_lr: ['Rotor bloqué', 'Kilitli rotor çalışma', 'Locked-rotor operation'],
  s_rated: ['Fonctionnement nominal', 'Nominal çalışma', 'Rated operation'],
  s_det: ['Données détaillées au nominal', 'Nominal çalışmada detaylı veri', 'Detailed data at rated operation'],
  s_loss: ['Pertes et rendement', 'Kayıplar ve verim', 'Losses and efficiency'],
  s_curv: ['Courbes', 'Eğriler', 'Curves'],
  rhoBar: ['Résistivité barres/anneaux rotor (vide = 3,3 Al chaud ; 2,1 Cu)', 'Rotor çubuk/halka özdirenci (boş = 3,3 sıcak Al; 2,1 Cu)', 'Rotor bar/ring resistivity (blank = 3.3 hot Al; 2.1 Cu)'],
  s_ws_rot: ['Rotor : pôles', 'Rotor: kutuplar', 'Rotor > Pole'], s_ws_fw: ['Rotor : enroulement d\'excitation', 'Rotor: uyarma sargısı', 'Rotor > Winding (field)'], s_ws_x: ['Réactances synchrones', 'Senkron reaktanslar', 'Synchronous reactances'],
  s_cap: ['Condensateur et enroulement auxiliaire', 'Kondansatör ve yardımcı sargı', 'Capacitor and auxiliary circuit'],
  s_mg: ['Aimants et rotor', 'Mıknatıslar ve rotor', 'Magnets and rotor'],
  s_sk: ['Croquis coté', 'Ölçülü çizim', 'Dimensioned sketch'],
  s_chk: ['Contrôles et alertes', 'Kontroller ve uyarılar', 'Checks and warnings'],
  s_mass: ['Masses actives (estimées)', 'Aktif kütleler (tahmini)', 'Active masses (estimated)'],
  // rows
  Pout: ['Puissance utile', 'Mil gücü', 'Shaft power'], Vl: ['Tension de ligne', 'Hat gerilimi', 'Line voltage'], Vph: ['Tension de phase', 'Faz gerilimi', 'Phase voltage'],
  ns: ['Vitesse synchrone', 'Senkron hız', 'Synchronous speed'], nr: ['Vitesse nominale', 'Nominal hız', 'Rated speed'], slip: ['Glissement nominal', 'Nominal kayma', 'Rated slip'],
  Tn: ['Couple nominal', 'Nominal moment', 'Rated torque'], I1l: ['Courant de ligne', 'Hat akımı', 'Line current'], I1p: ['Courant de phase', 'Faz akımı', 'Phase current'],
  eta: ['Rendement', 'Verim', 'Efficiency'], pf: ['Facteur de puissance', 'Güç faktörü', 'Power factor'], Pin: ['Puissance absorbée', 'Çekilen güç', 'Input power'],
  Tst: ['Couple de démarrage', 'Kalkış momenti', 'Starting torque'], Tmax: ['Couple maximal', 'Devrilme momenti', 'Breakdown torque'], Ist: ['Courant de démarrage (ligne)', 'Kalkış akımı (hat)', 'Starting current (line)'],
  assumed_eta: ['Rendement supposé (départ)', 'Varsayılan verim (başlangıç)', 'Assumed efficiency (start)'], assumed_pf: ['Cos φ supposé (départ)', 'Varsayılan cos φ (başlangıç)', 'Assumed power factor (start)'],
  typ_eta: ['Rendement typique catalogue', 'Katalog tipik verim', 'Typical catalogue efficiency'], typ_pf: ['Cos φ typique catalogue', 'Katalog tipik cos φ', 'Typical catalogue power factor'],
  Bav: ['Induction moyenne entrefer Bav', 'Hava aralığı ort. indüksiyonu Bav', 'Average air-gap flux density Bav'], ac: ['Charge linéique ac (A/m)', 'Özgül elektriksel yükleme ac (A/m)', 'Specific electric loading ac (A/m)'],
  LT: ['Rapport L/τ', 'L/τ oranı', 'Stack/pole-pitch L/τ'], delta: ['Densité de courant stator', 'Stator akım yoğunluğu', 'Stator current density'],
  Kf: ['Coefficient de remplissage encoche', 'Oluk doldurma faktörü', 'Slot fill factor'], Eratio: ['Rapport E/V (chute interne)', 'E/V oranı (iç düşüm)', 'E/V ratio (internal drop)'],
  Bts: ['Induction dent stator (visée)', 'Stator diş indüksiyonu (hedef)', 'Stator tooth flux density (target)'], Bys: ['Induction culasse stator (visée)', 'Stator boyunduruk ind. (hedef)', 'Stator yoke flux density (target)'],
  Btr: ['Induction dent rotor (visée)', 'Rotor diş indüksiyonu (hedef)', 'Rotor tooth flux density (target)'], Bcr: ['Induction culasse rotor (visée)', 'Rotor boyunduruk ind. (hedef)', 'Rotor yoke flux density (target)'],
  rotorMat: ['Matériau barres rotor', 'Rotor çubuk malzemesi', 'Rotor bar material'], pfe15: ['Pertes fer spécifiques 1.5 T / 50 Hz (W/kg)', 'Özgül demir kaybı 1.5 T / 50 Hz (W/kg)', 'Specific core loss 1.5 T / 50 Hz (W/kg)'],
  Tref: ['Température enroulements (°C)', 'Sargı sıcaklığı (°C)', 'Winding temperature (°C)'], b0s: ['Ouverture d\'encoche stator (mm)', 'Stator oluk ağzı (mm)', 'Stator slot opening (mm)'],
  Dout: ['Diamètre extérieur stator Do', 'Stator dış çapı Do', 'Stator outer diameter Do'], Dbore: ['Diamètre d\'alésage stator D', 'Stator iç çapı D', 'Stator bore diameter D'],
  Drot: ['Diamètre extérieur rotor', 'Rotor dış çapı', 'Rotor outer diameter'], Dsh: ['Diamètre d\'arbre (min. estimé)', 'Mil çapı (tahmini min.)', 'Shaft diameter (est. min.)'],
  Lstk: ['Longueur de paquet L', 'Paket boyu L', 'Stack length L'], gap: ['Entrefer lg', 'Hava aralığı lg', 'Air gap lg'], tau: ['Pas polaire τ', 'Kutup adımı τ', 'Pole pitch τ'],
  Lov: ['Longueur totale avec têtes de bobine', 'Alın bağlantılı toplam boy', 'Overall length with end windings'], stack_f: ['Facteur d\'empilage', 'Paketleme faktörü', 'Stacking factor'],
  Ss: ['Nombre d\'encoches stator', 'Stator oluk sayısı', 'Stator slots'], Hs0: ['Hs0 hauteur d\'ouverture', 'Hs0 oluk ağzı yüksekliği', 'Hs0 slot opening height'],
  Hs1: ['Hs1 hauteur de cale/lèvre', 'Hs1 kama/dudak yüksekliği', 'Hs1 wedge/lip height'], Hs2: ['Hs2 profondeur d\'encoche (bobinage)', 'Hs2 oluk derinliği (sargı)', 'Hs2 slot body depth (winding)'],
  Bs0: ['Bs0 ouverture d\'encoche', 'Bs0 oluk ağzı genişliği', 'Bs0 slot opening width'], Bs1: ['Bs1 largeur haute (corps)', 'Bs1 üst genişlik (gövde)', 'Bs1 body top width'], Bs2: ['Bs2 largeur fond d\'encoche', 'Bs2 oluk tabanı genişliği', 'Bs2 slot bottom width'],
  wt: ['Largeur de dent (parallèle)', 'Diş genişliği (paralel)', 'Tooth width (parallel)'], Aslot: ['Surface d\'encoche (bobinage)', 'Oluk alanı (sargı)', 'Slot area (winding)'], ys: ['Pas d\'encoche (alésage)', 'Oluk adımı (iç çap)', 'Slot pitch (bore)'],
  dcs: ['Épaisseur de culasse stator', 'Stator boyunduruk kalınlığı', 'Stator yoke depth'],
  Sr: ['Nombre d\'encoches rotor (barres)', 'Rotor oluk (çubuk) sayısı', 'Rotor slots (bars)'], Hr: ['Hauteur d\'encoche rotor', 'Rotor oluk derinliği', 'Rotor slot depth'], Br1: ['Largeur haute encoche rotor', 'Rotor oluk üst genişliği', 'Rotor slot top width'],
  Br2: ['Largeur basse encoche rotor', 'Rotor oluk alt genişliği', 'Rotor slot bottom width'], wtr: ['Largeur de dent rotor', 'Rotor diş genişliği', 'Rotor tooth width'], bridge: ['Pont fermé de l\'encoche rotor', 'Rotor oluk köprüsü', 'Rotor slot bridge'],
  dcr: ['Épaisseur de culasse rotor', 'Rotor boyunduruk kalınlığı', 'Rotor yoke depth'], skew: ['Inclinaison (vrillage)', 'Eğim (skew)', 'Skew'],
  layers: ['Couches', 'Katman', 'Layers'], q: ['Encoches par pôle et par phase q', 'Kutup başına faz başına oluk q', 'Slots per pole per phase q'], span: ['Pas de bobine (encoches)', 'Bobin adımı (oluk)', 'Coil span (slots)'],
  Kd: ['Facteur de distribution', 'Dağılım faktörü', 'Distribution factor'], Kp: ['Facteur de raccourcissement', 'Kısaltma faktörü', 'Pitch factor'], Kw: ['Facteur de bobinage', 'Sargı faktörü', 'Winding factor'],
  Zs: ['Conducteurs par encoche', 'Oluktaki iletken sayısı', 'Conductors per slot'], tc: ['Spires par bobine', 'Bobin başına sarım', 'Turns per coil'], Tph: ['Spires en série par phase', 'Faz başına seri sarım', 'Series turns per phase'],
  par: ['Voies en parallèle', 'Paralel kol', 'Parallel paths'], wire: ['Fil (émaillé)', 'Tel (emaye)', 'Wire (enamelled)'], wireA: ['Section cuivre par conducteur', 'İletken başına bakır kesiti', 'Copper area per conductor'],
  Fl: ['Flux par pôle', 'Kutup başına akı', 'Flux per pole'], Lmt: ['Longueur moyenne d\'une spire', 'Ortalama sarım boyu', 'Mean length of turn'], seq: ['Séquence de phases (couche 1, 1ère paire de pôles)', 'Faz sırası (katman 1, ilk kutup çifti)', 'Phase sequence (layer 1, first pole pair)'],
  Ib: ['Courant de barre', 'Çubuk akımı', 'Bar current'], Ab: ['Section de barre', 'Çubuk kesiti', 'Bar area'], Ie: ['Courant d\'anneau', 'Halka akımı', 'End-ring current'], Ae: ['Section d\'anneau', 'Halka kesiti', 'End-ring area'],
  ringD: ['Anneau : hauteur radiale × largeur axiale', 'Halka: radyal yükseklik × eksenel genişlik', 'End ring: radial height × axial width'], De: ['Diamètre moyen anneau', 'Halka ortalama çapı', 'Mean end-ring diameter'],
  steel: ['Tôle magnétique (hypothèse)', 'Sac (varsayım)', 'Lamination steel (assumed)'], cond: ['Conducteur stator', 'Stator iletkeni', 'Stator conductor'], barmat: ['Barres et anneaux rotor', 'Rotor çubuk ve halka', 'Rotor bars and rings'],
  Bgm: ['Induction entrefer (crête)', 'Hava aralığı (tepe) indüksiyonu', 'Air-gap flux density (peak)'], Bgav: ['Induction entrefer (moyenne)', 'Hava aralığı (ort.) indüksiyonu', 'Air-gap flux density (average)'],
  Bst: ['Induction dent stator', 'Stator diş indüksiyonu', 'Stator tooth flux density'], Brt: ['Induction dent rotor', 'Rotor diş indüksiyonu', 'Rotor tooth flux density'], Bsy: ['Induction culasse stator', 'Stator boyunduruk ind.', 'Stator yoke flux density'], Bry: ['Induction culasse rotor', 'Rotor boyunduruk ind.', 'Rotor yoke flux density'],
  ATg: ['AT entrefer', 'Hava aralığı AT', 'Air-gap AT'], ATs: ['AT dents stator', 'Stator diş AT', 'Stator teeth AT'], ATr: ['AT dents rotor', 'Rotor diş AT', 'Rotor teeth AT'], ATy: ['AT culasse stator', 'Stator boyunduruk AT', 'Stator yoke AT'], ATc: ['AT culasse rotor', 'Rotor boyunduruk AT', 'Rotor yoke AT'],
  ATt: ['AT totaux par pôle', 'Kutup başına toplam AT', 'Total AT per pole'], Kg: ['Coefficient de Carter', 'Carter katsayısı', 'Carter coefficient'], kys: ['Facteur longueur trajet culasse stator', 'Stator boyunduruk yol uzunluğu düzeltmesi', 'Stator yoke path-length factor'],
  kyr: ['Facteur longueur trajet culasse rotor', 'Rotor boyunduruk yol uzunluğu düzeltmesi', 'Rotor yoke path-length factor'], satT: ['Facteur de saturation des dents', 'Diş doyma faktörü', 'Saturation factor, teeth'], satTY: ['Facteur de saturation dents + culasses', 'Diş + boyunduruk doyma faktörü', 'Saturation factor, teeth + yokes'],
  Im: ['Courant magnétisant (phase)', 'Mıknatıslanma akımı (faz)', 'Magnetising current (phase)'], ke: ['Facteur de tension induite E/V', 'İndüklenen gerilim faktörü E/V', 'Induced-voltage factor E/V'],
  R1: ['R1 résistance stator', 'R1 stator direnci', 'R1 stator resistance'], X1: ['X1 réactance de fuite stator (totale)', 'X1 stator kaçak reaktansı (toplam)', 'X1 stator leakage reactance (total)'], Xm: ['Xm réactance magnétisante', 'Xm mıknatıslanma reaktansı', 'Xm magnetising reactance'],
  Rc: ['Rc résistance de pertes fer', 'Rc demir kaybı direnci', 'Rc core-loss resistance'], R2: ['R2\' résistance rotor ramenée', 'R2\' indirgenmiş rotor direnci', 'R2\' rotor resistance (referred)'], X2: ['X2\' réactance de fuite rotor ramenée (totale)', 'X2\' indirgenmiş rotor kaçak reaktansı (toplam)', 'X2\' rotor leakage reactance (referred, total)'],
  Xs_slot: ['Fuite d\'encoche stator', 'Stator oluk kaçağı', 'Stator slot leakage'], Xs_end: ['Fuite de tête de bobine stator', 'Stator alın kaçağı', 'Stator end-winding leakage'], Xs_dif: ['Fuite différentielle stator', 'Stator diferansiyel kaçak', 'Stator differential leakage'],
  Xr_slot: ['Fuite d\'encoche rotor', 'Rotor oluk kaçağı', 'Rotor slot leakage'], Xr_end: ['Fuite d\'anneau rotor', 'Rotor halka kaçağı', 'Rotor end-ring leakage'], Xr_dif: ['Fuite différentielle rotor', 'Rotor diferansiyel kaçak', 'Rotor differential leakage'], Xr_sk: ['Fuite due au vrillage', 'Skew kaçağı', 'Skewing leakage'],
  lrT: ['Couple rotor bloqué', 'Kilitli rotor momenti', 'Locked-rotor torque'], lrI: ['Courant de phase rotor bloqué', 'Kilitli rotor faz akımı', 'Locked-rotor phase current'], lrTr: ['Rapport de couple rotor bloqué', 'Kilitli rotor moment oranı', 'Locked-rotor torque ratio'], lrIr: ['Rapport de courant rotor bloqué', 'Kilitli rotor akım oranı', 'Locked-rotor current ratio'],
  Pcu1: ['Pertes cuivre stator', 'Stator bakır kaybı', 'Stator copper loss'], Pcu2: ['Pertes cage rotor', 'Rotor kafes kaybı', 'Rotor cage loss'], Pfe: ['Pertes fer', 'Demir kaybı', 'Core loss'], Pfw: ['Pertes mécaniques (frottement + ventilation)', 'Sürtünme + vantilasyon kaybı', 'Friction + windage'], Pst: ['Pertes supplémentaires', 'Ek (kaçak) kayıplar', 'Stray load loss'], Ptot: ['Pertes totales', 'Toplam kayıp', 'Total losses'],
  Jcur: ['Densité de courant stator', 'Stator akım yoğunluğu', 'Stator current density'], Jbar: ['Densité de courant barre', 'Çubuk akım yoğunluğu', 'Bar current density'], acA: ['Charge linéique (calculée)', 'Özgül elektriksel yükleme (hesaplanan)', 'Specific electric loading (computed)'], AJ: ['Charge thermique A·J', 'Termal yük A·J', 'Thermal load A·J'],
  mCu: ['Cuivre stator', 'Stator bakırı', 'Stator copper'], mFe: ['Tôle (stator + rotor)', 'Sac (stator + rotor)', 'Laminations (stator + rotor)'], mRot: ['Cage rotor', 'Rotor kafesi', 'Rotor cage'],
  curveT: ['Couple en fonction de la vitesse', 'Moment - hız eğrisi', 'Torque vs speed'], curveL: ['Rendement et cos φ en fonction de la charge', 'Yüke göre verim ve cos φ', 'Efficiency and power factor vs load'],
  w_slot_deep: ['Encoche profonde et étroite (profondeur/largeur > 6) : revoir q, Kf ou induction dent.', 'Oluk derin ve dar (derinlik/genişlik > 6): q, Kf veya diş indüksiyonunu gözden geçirin.', 'Slot is deep and narrow (depth/width > 6): review q, fill factor or tooth flux density.'],
  w_shaft_tight: ['Culasse rotor + barres laissent peu de place pour l\'arbre : augmenter D ou réduire Bcr.', 'Rotor boyunduruğu mil için dar: D\'yi artırın veya Bcr\'yi düşürün.', 'Rotor yoke leaves little room for the shaft: increase D or lower Bcr.'],
  w_cannot_deliver: ['Le moteur ne peut pas fournir la puissance demandée (couple maximal insuffisant).', 'Motor istenen gücü veremiyor (devrilme momenti yetersiz).', 'Motor cannot deliver the requested power (breakdown torque too low).'],
  w_tooth_sat: ['Dents stator très saturées.', 'Stator dişleri çok doymuş.', 'Stator teeth heavily saturated.'], w_yoke_sat: ['Culasse stator saturée.', 'Stator boyunduruğu doymuş.', 'Stator yoke saturated.'],
  w_sat_high: ['Saturation élevée (AT fer / AT entrefer > 0.6).', 'Yüksek doyma (demir AT / hava aralığı AT > 0.6).', 'High saturation (iron AT / air-gap AT > 0.6).'], w_im_high: ['Courant magnétisant élevé (> 65 % du courant nominal).', 'Mıknatıslanma akımı yüksek (nominalin > %65).', 'High magnetising current (> 65 % of rated).'],
  w_tmax_low: ['Couple maximal < 1.6 × nominal.', 'Devrilme momenti < 1.6 × nominal.', 'Breakdown torque < 1.6 × rated.'], w_slip_high: ['Glissement nominal élevé (> 8 %).', 'Nominal kayma yüksek (> %8).', 'High rated slip (> 8 %).'],
  w_eta_diff: ['Le rendement calculé diffère de plus de 3 points du rendement supposé.', 'Hesaplanan verim varsayımdan 3 puandan fazla farklı.', 'Computed efficiency differs by more than 3 points from the assumption.'],
  w_tst_low: ['Couple de démarrage calculé < 1.2 × nominal. Le calcul ignore l\'effet de peau ; une cage à barres profondes/double cage l\'augmente. Estimation prudente.', 'Hesaplanan kalkış momenti < 1.2 × nominal. Hesap deri etkisini ihmal eder; derin çubuk/çift kafes artırır. Temkinli tahmin.', 'Computed starting torque < 1.2 × rated. Skin effect is ignored; deep-bar or double-cage rotors raise it. Conservative estimate.'],
  w_thermal_high: ['Charge thermique A·J élevée (> 250 A²/mm³).', 'Termal yük A·J yüksek (> 250 A²/mm³).', 'High thermal load A·J (> 250 A²/mm³).'], w_lv_big: ['Puissance élevée en basse tension : courants très forts, envisager la moyenne tension.', 'Alçak gerilimde yüksek güç: çok yüksek akım, orta gerilim düşünün.', 'High power at low voltage: very high currents, consider medium voltage.'],
  w_rotor_root_tooth: ['Dent rotor très étroit à la base (induction > 2 T) : réduire la section de barre ou changer Sr.', 'Rotor diş tabanı çok dar (> 2 T): çubuk kesitini azaltın veya Sr değiştirin.', 'Rotor tooth very narrow at the root (> 2 T): reduce bar area or change Sr.'],
  w_rotor_slot_narrow: ['Fond d\'encoche rotor très étroit.', 'Rotor oluk tabanı çok dar.', 'Rotor slot bottom very narrow.'],
  w_none: ['Aucune alerte.', 'Uyarı yok.', 'No warnings.'],
  iter: ['Itérations de convergence (η, cos φ, E/V)', 'Yakınsama iterasyonu (η, cos φ, E/V)', 'Convergence iterations (η, cos φ, E/V)'],
  maxwellNote: ['Les cotes ci-dessus sont données pour une encoche trapézoïdale à dents parallèles (type RMxprt) ; entrez-les telles quelles.', 'Yukarıdaki ölçüler paralel dişli trapez oluk içindir (RMxprt tipi); aynen girin.', 'Dimensions above are for a trapezoidal slot with parallel teeth (RMxprt style); enter them as shown.'],
  fan: ['Refroidissement', 'Soğutma', 'Cooling'], tefc: ['TEFC (supposé)', 'TEFC (varsayım)', 'TEFC (assumed)']
};
function t(k) { var v = T[k]; if (!v) return k; return v[LI[LANG]]; }
var LANG = localStorage.getItem('mdp_lang') || 'fr', TYPE = 'im', LAST = null;
var $ = function (id) { return document.getElementById(id) };
function nf(x, d) { if (x === undefined || x === null || isNaN(x)) return '-'; return Number(x).toFixed(d === undefined ? 2 : d); }
function mm(x, d) { return nf(x * 1000, d === undefined ? 2 : d) }
var ADV = [['eff', '%', null], ['pf', '', null], ['Bav', 'T', null], ['ac', 'A/m', null], ['LT', '', null], ['delta', 'A/mm²', null], ['Bts', 'T', 'Bts'], ['Bys', 'T', 'Bys'], ['Btr', 'T', 'Btr'], ['Bcr', 'T', 'Bcr'], ['Kf', '', null], ['pfe15', 'W/kg', null], ['Tref', '°C', null], ['b0s', 'mm', null], ['rhoBar', '10⁻⁸ Ω·m', null]];
var ADVL = { eff: 'assumed_eta', pf: 'assumed_pf' };
function setLang(l) { LANG = l; localStorage.setItem('mdp_lang', l); drawForm(); if (LAST) renderReport(LAST); }
function drawForm() {
  document.documentElement.lang = LANG;
  var h = '<div class="top"><div><h1>' + t('title') + '</h1></div><div class="lg">' + LANGS.map(function (l) { return '<button class="' + (l == LANG ? 'on' : '') + '" onclick="setLang(\'' + l + '\')">' + l.toUpperCase() + '</button>' }).join('') + '</div></div>';
  h += '<div class="card" id="formcard"><h2>' + t('step1') + '</h2><div class="types">' + ['im', 'sp', 'ws', 'bldc', 'pmsm'].map(function (k) { return '<button class="ty' + (TYPE == k ? ' on' : '') + '" onclick="setType(\'' + k + '\')">' + t(k) + '</button>' }).join('') + '</div>';
  var v = function (id) { return (window.FV && FV[id] !== undefined) ? FV[id] : '' };
  h += '<h2>' + t('step2') + '</h2>';
  if (XK.indexOf(TYPE) >= 0) h += xFormHTML(v); else if (TYPE == 'sp') h += spFormHTML(v); else if (TYPE == 'ws') h += wsFormHTML(v); else if (TYPE != 'im') h += pmFormHTML(v); else {
  h += '<div class="grid">';
  h += fld('kW', t('power'), 'ex. 1.5', v('kW')) + fld('poles', t('poles'), 'ex. 4', v('poles')) + fld('V', t('volt'), 'ex. 400', v('V')) + fld('f', t('freq'), 'ex. 50', v('f')) + fld('speed', t('speed'), 'ex. 1450', v('speed')) + fld('current', t('cur'), 'ex. 3.25', v('current'));
  h += '<label class="fl"><span>' + t('conn') + '</span><select id="conn"><option value="auto">' + t('auto') + '</option><option value="star"' + (v('conn') == 'star' ? ' selected' : '') + '>' + t('star') + '</option><option value="delta"' + (v('conn') == 'delta' ? ' selected' : '') + '>' + t('delta') + '</option></select></label></div>';
  h += '<details><summary>' + t('adv') + '</summary><p class="hint">' + t('advhint') + '</p><div class="grid">';
  ADV.forEach(function (a) { var lab = t(ADVL[a[0]] || a[0]); h += fld('a_' + a[0], lab + (a[1] ? ' (' + a[1] + ')' : ''), '', v('a_' + a[0])) });
  h += '<label class="fl"><span>' + t('rotorMat') + '</span><select id="a_rotorMat"><option value="Al">Aluminium</option><option value="Cu"' + (v('a_rotorMat') == 'Cu' ? ' selected' : '') + '>Cuivre / Copper</option></select></label>' + '<label class="fl"><span>' + t('steelL') + '</span><select id="a_steel">' + Eng.steelList().map(function (k) { return '<option' + (((v('a_steel') || 'M19_24G') == k) ? ' selected' : '') + '>' + k + '</option>' }).join('') + '</select></label>' + fld('a_gap', t('gapO'), '', v('a_gap')) + fld('a_Ss', t('SsO'), '', v('a_Ss')) + fld('a_Sr', t('SrO'), '', v('a_Sr')) + fld('a_ki', t('kiO'), '', v('a_ki')) + '<label class="fl"><span>Stator Slot Type (RMxprt)</span><select id="slotType">' + ['auto', 1, 2, 3, 4].map(function (n) { return '<option' + ((v('slotType') || 'auto') == n ? ' selected' : '') + '>' + n + '</option>' }).join('') + '</select></label></div></details>';
  }
  h += '<p id="err" class="err"></p><button class="go" onclick="go()">' + t('calc') + '</button><p class="foot">' + X('À propos : Motor Design Pro, conçu et développé par', 'Hakkında: Motor Design Pro, geliştirici', 'About: Motor Design Pro, designed and developed by') + ' <b>Eng. Mahamat Alamine Ibrahim</b></p></div><div id="rep"></div>';
  $('app').innerHTML = h;
  $('formcard').style.display = LAST && window.SHOWREP ? 'none' : '';
}
function fld(id, lab, ph, val) { return '<label class="fl"><span>' + lab + '</span><input id="' + id + '" inputmode="decimal" placeholder="' + ph + '" value="' + (val || '') + '"></label>' }
function num(id) { var x = $(id); if (!x) return null; var s = x.value.replace(',', '.').trim(); if (s === '') return null; var n = parseFloat(s); return isNaN(n) ? null : n }
function go() {
  if (XK.indexOf(TYPE) >= 0) return goX();
  if (TYPE == 'sp') return goSP();
  if (TYPE == 'ws') return goWS();
  if (TYPE != 'im') return goPM();
  var kW = num('kW'), poles = num('poles'), V = num('V'), f = num('f');
  window.FV = { slotType: $('slotType') ? $('slotType').value : 'auto', kW: $('kW').value, poles: $('poles').value, V: $('V').value, f: $('f').value, conn: $('conn').value, a_rotorMat: $('a_rotorMat').value, speed: $('speed').value, current: $('current').value, a_steel: $('a_steel').value, a_gap: $('a_gap').value, a_Ss: $('a_Ss').value, a_Sr: $('a_Sr').value, a_ki: $('a_ki').value };
  ADV.forEach(function (a) { FV['a_' + a[0]] = $('a_' + a[0]).value });
  var err = $('err');
  if (!(kW > 0) || !(poles > 0) || !(V > 0) || !(f > 0)) { err.textContent = t('needAll'); return }
  if (poles % 2 || poles < 2 || poles > 12) { err.textContent = t('polesEven'); return }
  var inp = { kW: kW, poles: poles, V: V, f: f, conn: $('conn').value, rotorMat: $('a_rotorMat').value, steel: $('a_steel').value };
  var sp = num('speed'), cu = num('current'); if (sp) inp.speed = sp; if (cu) inp.current = cu;
  var g = num('a_gap'); if (g) inp.gap = g; var ssx = num('a_Ss'); if (ssx) inp.Ss = ssx; var srx = num('a_Sr'); if (srx) inp.Sr = srx; var kix = num('a_ki'); if (kix) inp.ki = kix;
  var map = { eff: function (x) { return x > 1 ? x / 100 : x }, b0s: function (x) { return x } };
  ADV.forEach(function (a) { var x = num('a_' + a[0]); if (x === null) return; if (a[0] == 'eff') x = x > 1 ? x / 100 : x; inp[a[0]] = x });
  err.textContent = '';
  var r;
  try { var au = Eng.autoIM(inp); if (au) { r = au.best.r; r.auto = au } else r = Eng.designIM(inp) } catch (e) { err.textContent = 'Error: ' + e.message; return }
  LAST = r; window.SHOWREP = true; renderReport(r); drawForm(); $('rep').innerHTML = repHTML(r); window.scrollTo(0, 0);
}
function renderReport(r) { drawForm(); $('rep').innerHTML = repHTML(r) }
function back() { window.SHOWREP = false; $('formcard').style.display = ''; $('rep').innerHTML = ''; }
function tbl(rows) {
  return '<table>' + rows.map(function (x) { return '<tr><td>' + (T[x[0]] ? t(x[0]) : x[0]) + '</td><td class="v">' + x[1] + '</td><td class="u">' + (x[2] || '') + '</td></tr>' }).join('') + '</table>';
}
function sec(k, rows) { return '<section><h3>' + t(k) + '</h3>' + (typeof rows === 'string' ? rows : tbl(rows)) + '</section>' }
function phaseSeq(q) {
  var pat = ['A+', 'C-', 'B+', 'A-', 'C+', 'B-'], s = [];
  pat.forEach(function (p) { for (var i = 0; i < q; i++) s.push(p) });
  return s.join(' ');
}
function sections(r) {
  var I = r.inp, S = [];
  var star = r.conn == 'star';
  S.push(['s_sum', [['Pout', nf(I.kW, 3), 'kW'], ['Vl', nf(I.V, 1), 'V'], ['ns', nf(r.ns, 0), 'rpm'], ['nr', nf(r.nr, 1), 'rpm'], ['slip', nf(r.s * 100, 2), '%'], ['Tn', nf(r.Tn, 2), 'N·m'], ['I1l', nf(r.IlineC, 2), 'A'], ['eta', nf(r.etaC * 100, 1), '%'], ['pf', nf(r.pfC, 3), ''], ['Pin', nf(r.Pin / 1000, 3), 'kW'], ['Tst', nf(r.TstPu, 2) + ' × (' + nf(r.Tst, 1) + ' N·m)', ''], ['Tmax', nf(r.TmaxPu, 2) + ' × (' + nf(r.Tmax, 1) + ' N·m)', ''], ['Ist', nf(r.IstPu, 2) + ' × (' + nf(r.Ist, 1) + ' A)', '']]]);
  S.push(['s_in', [['Pout', nf(I.kW, 3), 'kW'], ['poles', I.poles, ''], ['Vl', nf(I.V, 1), 'V'], ['freq', nf(I.f, 1), 'Hz'], ['conn', r.conn == 'star' ? 'Y' : 'Δ', ''], ['Vph', nf(r.Vph, 1), 'V'], ['fan', t('tefc'), ''],
    ['givenN', r.givenSpeed ? r.givenSpeed + ' / ' + nf(r.nr, 1) + ' rpm' : '-', ''], ['givenI', r.givenCurrent ? nf(r.givenCurrent, 2) + ' / ' + nf(r.IlineC, 2) + ' A' : '-', ''], ['assumed_eta', nf(r.etaA * 100, 1) + (r.fixed.eta ? (r.inp.currentUsed ? ' (I)' : ' (user)') : ''), '%'], ['assumed_pf', nf(r.pfA, 3) + (r.fixed.pf ? (r.inp.currentUsed ? ' (I)' : ' (user)') : ''), ''], ['typ_eta', nf(r.typEta * 100, 1), '%'], ['typ_pf', nf(r.typPf, 3), ''],
    ['Bav', nf(I.Bav, 3), 'T'], ['ac', nf(I.ac, 0), 'A/m'], ['LT', nf(I.LT, 2), ''], ['delta', nf(I.delta, 2), 'A/mm²'], ['Kf', nf(I.Kf, 2), ''], ['Eratio', nf(I.Eratio, 3), ''],
    ['Bts', nf(I.Bts, 2), 'T'], ['Bys', nf(I.Bys, 2), 'T'], ['Btr', nf(I.Btr, 2), 'T'], ['Bcr', nf(I.Bcr, 2), 'T'], ['pfe15', nf(I.pfe15, 2), 'W/kg'], ['Tref', nf(I.Tref, 0), '°C'], ['b0s', nf(I.b0s, 1), 'mm'], [X('Résistivité barres rotor','Rotor çubuk özdirenci','Rotor bar resistivity'), nf(r.rhoB * 1e8, 2), '10⁻⁸ Ω·m'], ['iter', r.iter, '']]]);
  S.push(['s_main', [['Dout', mm(r.Do, 1), 'mm'], ['Dbore', mm(r.D, 1), 'mm'], ['gap', mm(r.lg, 2), 'mm'], ['Drot', mm(r.Dr, 2), 'mm'], ['Dsh', mm(r.Dsh, 0), 'mm'], ['Lstk', mm(r.L, 1), 'mm'], ['Lov', mm(r.Lover, 0), 'mm'], ['tau', mm(r.tau, 1), 'mm'], ['stack_f', nf(I.ki, 2), '']]]);
  S.push(['s_ss', [['Ss', r.Ss, ''], ['Bs0', nf(I.b0s, 2), 'mm'], ['Hs0', mm(r.hOpen, 2), 'mm'], ['Hs1', mm(r.hWedge, 2), 'mm'], ['Bs1', mm(r.slotWdgW0, 2), 'mm'], ['Hs2', mm(r.dsw, 2), 'mm'], ['Bs2', mm(r.slotRootW, 2), 'mm'], ['wt', mm(r.wt, 2), 'mm'], ['Aslot', nf(r.Aslot * 1e6, 1), 'mm²'], ['ys', mm(r.ys, 2), 'mm'], ['dcs', mm(r.dcs, 1), 'mm'], ['maxwellNote', '', '']]]);
  S.push(['s_rs', [['Sr', r.Sr, ''], ['Bs0', mm(r.rB0, 2), 'mm'], ['Hs0', mm(r.rH0, 2), 'mm'], ['Hs1', mm(r.rH1, 2), 'mm'], ['Br1', mm(r.rSlotTop, 2), 'mm'], ['Hr', mm(r.dr, 2), 'mm'], ['Br2', mm(r.rSlotBot, 2), 'mm'], ['wtr', mm(r.wtr, 2), 'mm'], ['dcr', mm(r.dcr, 1), 'mm'], ['skew', '1 × ' + (LANG == 'en' ? 'stator slot pitch' : LANG == 'tr' ? 'stator oluk adımı' : 'pas d\'encoche stator'), '']]]);
  S.push(['s_wd', [['layers', 2, ''], ['q', r.q, ''], ['span', '1-' + (1 + r.chord) + ' (' + r.chord + '/' + (3 * r.q) + ')', ''], ['Kd', nf(r.Kd, 4), ''], ['Kp', nf(r.Kp, 4), ''], ['Kw', nf(r.Kw, 4), ''], ['Fl', nf(r.Phi * 1000, 3), 'mWb'], ['Zs', r.Zs, ''], ['tc', r.Zs / 2, ''], ['Tph', nf(r.Tph, 0), ''], ['par', 1, ''], ['wire', (r.wire.n > 1 ? r.wire.n + ' × ' : '') + 'Ø' + nf(r.wire.d, 2), 'mm'], ['wireA', nf(r.wire.area, 3), 'mm²'], ['Lmt', mm(r.Lmt, 0), 'mm'], ['seq', phaseSeq(r.q), '']]]);
  S.push(['s_rc', [['Ib', nf(r.Ib, 1), 'A'], ['Ab', nf(r.Ab * 1e6, 1), 'mm²'], ['Ie', nf(r.Ie, 1), 'A'], ['Ae', nf(r.Ae * 1e6, 1), 'mm²'], ['ringD', mm(r.ringA, 1) + ' × ' + mm(r.ringB, 1), 'mm'], ['De', mm(r.De, 1), 'mm']]]);
  S.push(['s_mat', [['steel', I.steel + ' (' + nf(Eng.STEELS[I.steel] ? Eng.STEELS[I.steel].t : 0.5, 3) + ' mm)', ''], ['cond', 'Cu, class F', ''], ['barmat', I.rotorMat == 'Cu' ? 'Cu' : 'Al (die cast)', ''], ['stack_f', nf(I.ki, 2), '']]]);
  S.push(['s_mc', [['Bgm', nf(r.Bgmax, 3), 'T'], ['Bgav', nf(r.Bav, 3), 'T'], ['Bst', nf(r.Bt, 3), 'T'], ['Brt', nf(r.Btr, 3), 'T'], ['Bsy', nf(r.ByAct, 3), 'T'], ['Bry', nf(r.BcrAct, 3), 'T'], ['ATg', nf(r.ATg, 1), 'A·t'], ['ATs', nf(r.ATs, 1), 'A·t'], ['ATr', nf(r.ATr, 1), 'A·t'], ['ATy', nf(r.ATy, 1), 'A·t'], ['ATc', nf(r.ATcr, 1), 'A·t'], ['ATt', nf(r.ATp, 1), 'A·t'], ['Kg', nf(r.Kg, 3), ''], ['Im', nf(r.Im, 3), 'A']]]);
  S.push(['s_ckt', [['R1', nf(r.R1, 3), 'Ω'], ['X1', nf(r.X1, 3), 'Ω'], ['Xm', nf(r.Xm, 2), 'Ω'], ['Rc', nf(r.Rc, 0), 'Ω'], ['R2', nf(r.R2, 3), 'Ω'], ['X2', nf(r.X2, 3), 'Ω']]]);
  S.push(['s_lr', [['lrT', nf(r.Tst, 2), 'N·m'], ['lrI', nf(r.IstPh, 2), 'A'], ['lrTr', nf(r.TstPu, 3), ''], ['lrIr', nf(r.IstPu, 3), ''], ['R1', nf(r.R1, 4), 'Ω'], ['X1', nf(r.X1, 4), 'Ω'], ['R2', nf(r.R2, 4), 'Ω'], ['X2', nf(r.X2, 4), 'Ω']]]);
  S.push(['s_rated', [['nr', nf(r.nr, 1), 'rpm'], ['slip', nf(r.s * 100, 3), '%'], ['Tn', nf(r.Tn, 3), 'N·m'], ['I1p', nf(r.I1, 3), 'A'], ['I1l', nf(r.IlineC, 3), 'A'], ['eta', nf(r.etaC * 100, 2), '%'], ['pf', nf(r.pfC, 4), '']]]);
  S.push(['s_loss', [['Pcu1', nf(r.Pcu1, 1), 'W'], ['Pcu2', nf(r.Pcu2, 1), 'W'], ['Pfe', nf(r.Pfe, 1), 'W'], ['Pfw', nf(r.Pfw, 1), 'W'], ['Pst', nf(r.Pst, 1), 'W'], ['Ptot', nf(r.Ploss, 1), 'W'], ['Pin', nf(r.Pin, 1), 'W'], ['eta', nf(r.etaC * 100, 2), '%']]]);
  S.push(['s_det', [['Xs_slot', nf(r.Xslot, 4), 'Ω'], ['Xs_end', nf(r.Xend, 4), 'Ω'], ['Xs_dif', nf(r.Xdiff, 4), 'Ω'], ['Xr_slot', nf(r.X2slot, 4), 'Ω'], ['Xr_end', nf(r.X2end, 4), 'Ω'], ['Xr_dif', nf(r.X2diff, 4), 'Ω'], ['Xr_sk', nf(r.X2skew, 4), 'Ω'], ['Kw', nf(r.Kw, 5), ''], ['Bst', nf(r.Bt, 5), 'T'], ['Brt', nf(r.Btr, 5), 'T'], ['Bsy', nf(r.ByAct, 5), 'T'], ['Bry', nf(r.BcrAct, 5), 'T'], ['Bgm', nf(r.Bgmax, 5), 'T'], ['ATs', nf(r.ATs, 3), 'A·t'], ['ATr', nf(r.ATr, 3), 'A·t'], ['ATy', nf(r.ATy, 3), 'A·t'], ['ATc', nf(r.ATcr, 3), 'A·t'], ['ATg', nf(r.ATg, 3), 'A·t'], ['kys', nf(r.kys, 4), ''], ['kyr', nf(r.kyr, 4), ''], ['satT', nf(1 + (r.ATs + r.ATr) / r.ATg, 4), ''], ['satTY', nf(r.ATp / r.ATg, 4), ''], ['ke', nf(r.keC, 5), ''], ['Jcur', nf(r.Jrate, 4), 'A/mm²'], ['acA', nf(r.acAct / 1000, 4), 'A/mm'], ['AJ', nf(r.AJ, 4), 'A²/mm³'], ['Jbar', nf(r.Jr, 3), 'A/mm²']]]);
  S.push(['s_mass', [['mCu', nf(r.massCuS, 2), 'kg'], ['mFe', nf(r.massFe, 2), 'kg'], ['mRot', nf(r.massRot, 2), 'kg']]]);
  return S;
}
function warnHTML(r) {
  var w = r.warn.filter(function (x, i, a) { return a.indexOf(x) == i });
  if (!w.length) return '<p class="ok">✓ ' + t('w_none') + '</p>';
  return '<ul class="w">' + w.map(function (k) { return '<li>' + t('w_' + k) + '</li>' }).join('') + '</ul>';
}
function repHTML0(r) {
  if (XK.indexOf(r.kind) >= 0) return xRepHTML(r);
  if (r.kind == 'sp') return spRepHTML(r);
  if (r.kind == 'ws') return wsRepHTML(r);
  if (r.kind == 'pmsm' || r.kind == 'bldc') return pmRepHTML(r);
  if (r.fail) return '<div class="card"><button class="bk" onclick="back()">' + t('back') + '</button><p class="err">' + t('w_cannot_deliver') + '</p></div>';
  var S = sections(r), h = '<div class="card rep"><div class="bar"><button class="bk" onclick="back()">' + t('back') + '</button><button onclick="doPrint()">' + t('print') + '</button><button onclick="doShare()">' + t('share') + '</button><button onclick="doJSON()">JSON</button></div>';
  h += '<h2>' + t('title') + ' · ' + t('im') + ' · ' + r.inp.kW + ' kW · ' + r.inp.poles + 'p · ' + r.inp.V + ' V · ' + r.inp.f + ' Hz</h2><p class="disc">' + t('disc') + '</p>';
  S.forEach(function (s, i) { h += sec(s[0], s[1]); if (s[0] == 's_mass') { h += sec('s_sk', sketchHTML(r)); h += sec('s_curv', curvesHTML(r)); h += sec('s_chk', warnHTML(r)) } });
  return h + '</div>';
}
function doShare() { var txt = LAST.kind == 'ws' ? wsText(LAST) : LAST.kind == 'sp' ? spText(LAST) : (LAST.kind == 'pmsm' || LAST.kind == 'bldc') ? pmText(LAST) : textReport(LAST); if (window.AND && AND.shareText) AND.shareText(t('title'), txt); else { try { navigator.clipboard.writeText(txt) } catch (e) { } alert('OK') } }
function doJSON() { if (!LAST) return; var c = Object.assign({}, LAST); delete c.auto; var o = { app: 'MotorDesignPro', kind: LAST.kind, inp: LAST.inp, result: c }; var txt = JSON.stringify(o); if (window.AND && AND.shareText) AND.shareText('Motor Design Pro JSON', txt); else { try { var b = new Blob([txt], { type: 'application/json' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mdp-report.json'; a.click() } catch (e) { try { navigator.clipboard.writeText(txt) } catch (e2) { } } } }
function doPrint() { if (window.AND && AND.printPage) AND.printPage(t('title')); else window.print() }
function textReport(r) {
  var out = [t('title') + ' - ' + t('im'), t('disc'), ''];
  sections(r).forEach(function (s) { out.push('== ' + t(s[0]) + ' =='); s[1].forEach(function (x) { out.push((T[x[0]] ? t(x[0]) : x[0]) + ': ' + x[1] + ' ' + (x[2] || '')) }); out.push('') });
  out.push('== ' + t('s_chk') + ' =='); r.warn.forEach(function (k) { out.push('- ' + t('w_' + k)) });
  return out.join('\n');
}
/* ---------- SVG ---------- */
function polar(cx, cy, rad, ang) { return [cx + rad * Math.cos(ang), cy - rad * Math.sin(ang)] }
function sketchHTML(r) {
  var W = 360, C = 180, sc = 160 / (r.Do / 2);
  var Ro = r.Do / 2 * sc, Rb = r.D / 2 * sc, Rr = r.Dr / 2 * sc, Rsh = r.Dsh / 2 * sc;
  var s = '<svg viewBox="0 0 360 385" class="sk"><rect width="360" height="385" fill="#fff"/>';
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="#37474f"/>';
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rb + '" fill="#fff" stroke="#37474f"/>';
  var dsT = (r.dst) * sc;
  for (var i = 0; i < r.Ss; i++) {
    var a = (i + 0.5) / r.Ss * 2 * Math.PI, hw0 = r.slotWdgW0 * sc / 2, hw1 = r.slotRootW * sc / 2;
    var p = [[Rb, -hw0 * 0.9], [Rb + dsT, -hw1], [Rb + dsT, hw1], [Rb, hw0 * 0.9]].map(function (q) { var rr = q[0], off = q[1]; var x = C + rr * Math.cos(a) - off * Math.sin(a), y = C - rr * Math.sin(a) - off * Math.cos(a); return x.toFixed(1) + ',' + y.toFixed(1) });
    s += '<polygon points="' + p.join(' ') + '" fill="#fff" stroke="#546e7a" stroke-width=".5"/>';
  }
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rr + '" fill="#b0bec5" stroke="#37474f"/>';
  for (var j = 0; j < r.Sr; j++) {
    var b = (j + 0.5) / r.Sr * 2 * Math.PI, rh = r.dr * sc, wt1 = Math.max(r.rSlotTop * sc / 2, .3), wb = Math.max(r.rSlotBot * sc / 2, .2);
    var pp = [[Rr, -wt1], [Rr - rh, -wb], [Rr - rh, wb], [Rr, wt1]].map(function (q) { var rr = q[0], off = q[1]; var x = C + rr * Math.cos(b) - off * Math.sin(b), y = C - rr * Math.sin(b) - off * Math.cos(b); return x.toFixed(1) + ',' + y.toFixed(1) });
    s += '<polygon points="' + pp.join(' ') + '" fill="#ffb74d" stroke="#e65100" stroke-width=".5"/>';
  }
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rsh + '" fill="#78909c" stroke="#263238"/>';
  // dimension lines
  function dim(x1, y1, x2, y2, label, dy) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#c62828" stroke-width="1" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="' + ((x1 + x2) / 2) + '" y="' + ((y1 + y2) / 2 + (dy || -3)) + '" font-size="9" fill="#c62828" text-anchor="middle" style="paint-order:stroke;stroke:#fff;stroke-width:3px">' + label + '</text>' }
  s += '<defs><marker id="ar" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6z" fill="#c62828"/></marker></defs>';
  s += dim(C - Ro, C + Ro + 12, C + Ro, C + Ro + 12, 'Do = ' + mm(r.Do, 1), -3);
  s += dim(C - Rb, C + 10, C + Rb, C + 10, 'D = ' + mm(r.D, 1), 10);
  s += dim(C - Rsh, C + 24, C + Rsh, C + 24, 'Dsh = ' + mm(r.Dsh, 0), 10);
  s += '<text x="180" y="380" font-size="10" text-anchor="middle" fill="#37474f">Ss = ' + r.Ss + ' · Sr = ' + r.Sr + ' · lg = ' + mm(r.lg, 2) + ' mm · L = ' + mm(r.L, 1) + ' mm</text></svg>';
  // slot detail
  s += slotSVG(r) + rotorSlotSVG(r) + sideSVG(r);
  return s;
}
function lbl(x, y, txt, a) { return '<text x="' + x + '" y="' + y + '" font-size="9" fill="#c62828" text-anchor="' + (a || 'middle') + '" style="paint-order:stroke;stroke:#fff;stroke-width:3px">' + txt + '</text>' }
function slotSVG(r) {
  // stator slot (2 teeth + slot), drawn in a local x (tangential), y (radial down = into iron)
  var wd = r.wt * 2 + r.slotRootW, scl = 300 / Math.max(wd, r.dst + r.dcs), x0 = 30, y0 = 55;
  var wt = r.wt * scl, b0 = r.inp.b0s / 1000 * scl, h0 = r.hOpen * scl, h1 = r.hWedge * scl, h2 = r.dsw * scl, bs1 = r.slotWdgW0 * scl, bs2 = r.slotRootW * scl, yk = r.dcs * scl;
  var cxm = x0 + wt + bs2 / 2 + 10;
  var pts = [[cxm - b0 / 2, y0], [cxm - b0 / 2, y0 + h0], [cxm - bs1 / 2, y0 + h0 + h1 * 0.6], [cxm - bs1 / 2, y0 + h0 + h1], [cxm - bs2 / 2, y0 + h0 + h1 + h2], [cxm + bs2 / 2, y0 + h0 + h1 + h2], [cxm + bs1 / 2, y0 + h0 + h1], [cxm + bs1 / 2, y0 + h0 + h1 * 0.6], [cxm + b0 / 2, y0 + h0], [cxm + b0 / 2, y0]];
  var s = '<svg viewBox="0 0 360 330" class="sk"><rect width="360" height="330" fill="#fff"/><text x="180" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#263238">' + t('s_ss') + '</text>';
  var ybot = y0 + h0 + h1 + h2 + yk * 0.55;
  s += '<rect x="' + (cxm - wt - bs1 / 2 - 8) + '" y="' + y0 + '" width="' + (wt * 2 + bs2 + 16) + '" height="' + (ybot - y0) + '" fill="#cfd8dc" stroke="#37474f"/>';
  s += '<polygon points="' + pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1) }).join(' ') + '" fill="#fff" stroke="#37474f"/>';
  var cuH = h2 * 0.92; s += '<polygon points="' + [[cxm - bs2 / 2 * 0.92, y0 + h0 + h1 + h2 * 0.98], [cxm + bs2 / 2 * 0.92, y0 + h0 + h1 + h2 * 0.98], [cxm + bs1 / 2 * 0.92, y0 + h0 + h1 + h2 * 0.08], [cxm - bs1 / 2 * 0.92, y0 + h0 + h1 + h2 * 0.08]].map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1) }).join(' ') + '" fill="#ffb74d" stroke="#e65100" stroke-width=".6"/>';
  s += lbl(cxm, y0 - 6, 'Bs0 = ' + nf(r.inp.b0s, 2));
  s += lbl(cxm + bs1 / 2 + 6, y0 + h0 / 2 + 3, 'Hs0 ' + mm(r.hOpen, 2), 'start');
  s += lbl(cxm + bs1 / 2 + 6, y0 + h0 + h1 / 2 + 3, 'Hs1 ' + mm(r.hWedge, 2), 'start');
  s += lbl(cxm + bs2 / 2 + 6, y0 + h0 + h1 + h2 / 2, 'Hs2 ' + mm(r.dsw, 2), 'start');
  s += lbl(cxm, y0 + h0 + h1 + 12, 'Bs1 ' + mm(r.slotWdgW0, 2));
  s += lbl(cxm, y0 + h0 + h1 + h2 + 12, 'Bs2 ' + mm(r.slotRootW, 2));
  s += lbl(cxm - bs1 / 2 - wt / 2 - 4, y0 + 30, 'wt ' + mm(r.wt, 2));
  s += lbl(cxm, ybot - 4, 'yoke dcs = ' + mm(r.dcs, 1) + ' (mm)');
  s += lbl(180, 322, 'Aslot = ' + nf(r.Aslot * 1e6, 1) + ' mm²', 'middle');
  return s + '</svg>';
}
function rotorSlotSVG(r) {
  var wd = r.wtr * 2 + r.rSlotTop, hh = r.dr + r.bridge + r.dcr * 0.6, scl = Math.min(300 / wd, 220 / hh), y0 = 55, cxm = 180;
  var w1 = r.rSlotTop * scl, w2 = Math.max(r.rSlotBot * scl, 1), h = r.dr * scl, br = r.bridge * scl, wt = r.wtr * scl, yk = r.dcr * 0.6 * scl;
  var s = '<svg viewBox="0 0 360 330" class="sk"><rect width="360" height="330" fill="#fff"/><text x="180" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#263238">' + t('s_rs') + '</text>';
  s += '<rect x="' + (cxm - w1 / 2 - wt) + '" y="' + y0 + '" width="' + (w1 + 2 * wt) + '" height="' + (br + h + yk) + '" fill="#cfd8dc" stroke="#37474f"/>';
  s += '<polygon points="' + [[cxm - w1 / 2, y0 + br], [cxm + w1 / 2, y0 + br], [cxm + w2 / 2, y0 + br + h], [cxm - w2 / 2, y0 + br + h]].map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1) }).join(' ') + '" fill="#ffb74d" stroke="#e65100"/>';
  s += lbl(cxm, y0 + br + 12, 'Br1 ' + mm(r.rSlotTop, 2)) + lbl(cxm, y0 + br + h - 4, 'Br2 ' + mm(r.rSlotBot, 2)) + lbl(cxm + w1 / 2 + 8, y0 + br + h / 2, 'Hr ' + mm(r.dr, 2), 'start') + lbl(cxm - w1 / 2 - 6, y0 + br / 2 + 3, 'bridge ' + mm(r.bridge, 2), 'end') + lbl(cxm - w1 / 2 - wt / 2, y0 + br + 20, 'wtr ' + mm(r.wtr, 2));
  s += lbl(cxm, y0 + br + h + yk + 14, 'dcr = ' + mm(r.dcr, 1) + ' (mm)');
  return s + '<text x="180" y="318" text-anchor="middle" font-size="9" fill="#37474f">Ab = ' + nf(r.Ab * 1e6, 1) + ' mm²</text></svg>';
}
function sideSVG(r) {
  var sc = 300 / r.Lover, Ls = r.L * sc, Lo = r.Lover * sc, Ro = r.Do * sc * 0.0 + 90, x0 = 30, cy = 120, Hs = Math.min(70, 70);
  var oh = (Lo - Ls) / 2, s = '<svg viewBox="0 0 360 240" class="sk"><rect width="360" height="240" fill="#fff"/><text x="180" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#263238">' + t('Lstk') + ' / ' + t('Lov') + '</text>';
  s += '<rect x="' + (x0 + oh) + '" y="' + (cy - 60) + '" width="' + Ls + '" height="120" fill="#cfd8dc" stroke="#37474f"/>';
  s += '<rect x="' + x0 + '" y="' + (cy - 45) + '" width="' + oh + '" height="90" rx="10" fill="#ffb74d" stroke="#e65100"/><rect x="' + (x0 + oh + Ls) + '" y="' + (cy - 45) + '" width="' + oh + '" height="90" rx="10" fill="#ffb74d" stroke="#e65100"/>';
  s += '<rect x="' + (x0 - 14) + '" y="' + (cy - 12) + '" width="' + (Lo + 28) + '" height="24" fill="#78909c" stroke="#263238" opacity=".85"/>';
  s += '<line x1="' + (x0 + oh) + '" y1="' + (cy + 78) + '" x2="' + (x0 + oh + Ls) + '" y2="' + (cy + 78) + '" stroke="#c62828" marker-start="url(#ar)" marker-end="url(#ar)"/>' + lbl(180, cy + 92, 'L = ' + mm(r.L, 1) + ' mm');
  s += '<line x1="' + x0 + '" y1="' + (cy + 100) + '" x2="' + (x0 + Lo) + '" y2="' + (cy + 100) + '" stroke="#c62828" marker-start="url(#ar)" marker-end="url(#ar)"/>' + lbl(180, cy + 114, mm(r.Lover, 0) + ' mm');
  return s + '<defs><marker id="ar" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6z" fill="#c62828"/></marker></defs></svg>';
}
function curvesHTML(r) {
  var W = 340, H = 220, ml = 40, mb = 26, mt = 14, mr = 10;
  function ax(x, xmax) { return ml + x / xmax * (W - ml - mr) } function ay(y, ymax) { return H - mb - y / ymax * (H - mb - mt) }
  var c = r.curve, tmax = 0; c.forEach(function (p) { if (p.T > tmax) tmax = p.T }); tmax *= 1.1;
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  s += '<polyline fill="none" stroke="#1565c0" stroke-width="2" points="' + c.map(function (p) { return ax(p.n, r.ns).toFixed(1) + ',' + ay(p.T, tmax).toFixed(1) }).join(' ') + '"/>';
  s += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/>';
  s += '<circle cx="' + ax(r.nr, r.ns) + '" cy="' + ay(r.Tn, tmax) + '" r="4" fill="#c62828"/>';
  s += '<text x="' + (W / 2) + '" y="' + (H - 6) + '" font-size="9" text-anchor="middle">n (rpm) 0 → ' + nf(r.ns, 0) + '</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">T (N·m) max ' + nf(tmax, 1) + '</text></svg>';
  var L = r.load; var s2 = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  var ymin = 0.3; function ay2(y) { return H - mb - (y - ymin) / (1 - ymin) * (H - mb - mt) } function ax2(k) { return ml + (k - 0.2) / 1.1 * (W - ml - mr) }
  s2 += '<polyline fill="none" stroke="#2e7d32" stroke-width="2" points="' + L.map(function (p) { return ax2(p.k).toFixed(1) + ',' + ay2(p.eta).toFixed(1) }).join(' ') + '"/><polyline fill="none" stroke="#ef6c00" stroke-width="2" points="' + L.map(function (p) { return ax2(p.k).toFixed(1) + ',' + ay2(p.pf).toFixed(1) }).join(' ') + '"/>';
  s2 += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/>';
  L.forEach(function (p) { s2 += '<text x="' + ax2(p.k) + '" y="' + (H - 14) + '" font-size="8" text-anchor="middle">' + (p.k * 100) + '%</text>' });
  s2 += '<text x="' + (ml + 6) + '" y="' + (mt + 8) + '" font-size="9" fill="#2e7d32">η</text><text x="' + (ml + 24) + '" y="' + (mt + 8) + '" font-size="9" fill="#ef6c00">cos φ</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">0.3 → 1.0</text></svg>';
  return '<p class="cap">' + t('curveT') + '</p>' + s + '<p class="cap">' + t('curveL') + '</p>' + s2;
}
/* ---- PM machines UI (PMSM / BLDC) ---- */
function X(a, b, c) { return [a, b, c][LI[LANG]] }
var PMW = {
  bg_limited: ['Bg limité à 80 % de Br.', 'Bg, Br\'nin %80\'i ile sınırlandı.', 'Bg limited to 80 % of Br.'],
  slot_deep: ['Encoche très profonde.', 'Oluk çok derin.', 'Very deep slot.'],
  tooth_sat: ['Dent saturée (> 1,85 T).', 'Diş doygun (> 1,85 T).', 'Tooth saturated (> 1.85 T).'],
  yoke_sat: ['Culasse saturée (> 1,7 T).', 'Boyunduruk doygun (> 1,7 T).', 'Yoke saturated (> 1.7 T).'],
  v_mismatch: ['La tension requise s\'écarte de plus de 8 % de la tension donnée : changer la vitesse, les pôles ou la tension.', 'Gereken gerilim verilenden %8\'den fazla sapıyor: hızı, kutup sayısını veya gerilimi değiştirin.', 'Required voltage differs by more than 8 % from the given one: change speed, poles or voltage.'],
  v_over: ['Tension au-dessus de la tension disponible.', 'Gerilim mevcut gerilimin üstünde.', 'Voltage above the available voltage.'],
  mag_thin: ['Aimant très mince (< 1,2 mm) : risque de démagnétisation, vérifier.', 'Mıknatıs çok ince (< 1,2 mm): demanyetizasyon riski.', 'Very thin magnet (< 1.2 mm): demagnetization risk, check.'],
  thermal_high: ['Charge thermique A·J élevée.', 'Termal yük A·J yüksek.', 'High thermal load A·J.'],
  eta_diff: ['Rendement calculé différent de l\'hypothèse de plus de 4 points.', 'Hesaplanan verim varsayımdan 4 puandan fazla farklı.', 'Computed efficiency differs from the assumption by more than 4 points.']
};
function pmFormHTML(v) {
  var h = '<div class="grid">';
  h += fld('kW', t('power'), 'ex. 1.5', v('kW')) + fld('poles', t('poles'), 'ex. 8', v('poles'));
  h += fld('V', TYPE == 'bldc' ? X('Tension du bus DC (V)', 'DC bara gerilimi (V)', 'DC bus voltage (V)') : t('volt'), TYPE == 'bldc' ? 'ex. 48' : 'ex. 380', v('V'));
  h += fld('n', X('Vitesse nominale (tr/min)', 'Nominal hız (dev/dk)', 'Rated speed (rpm)'), 'ex. 3000', v('n'));
  h += fld('fder', X('Fréquence électrique (Hz) - calculée', 'Elektriksel frekans (Hz) - hesaplanır', 'Electrical frequency (Hz) - derived'), '', '').replace('<input ', '<input disabled ');
  h += '<label class="fl"><span>' + X('Aimant', 'Mıknatıs', 'Magnet') + '</span><select id="a_magnet">' + Eng.magList().map(function (k) { return '<option' + ((v('a_magnet') || 'NdFeB N38SH') == k ? ' selected' : '') + '>' + k + '</option>' }).join('') + '</select></label></div>';
  h += '<details><summary>' + t('adv') + '</summary><p class="hint">' + t('advhint') + '</p><div class="grid">';
  PMADV.forEach(function (a) { h += fld('p_' + a[0], X(a[2], a[3], a[4]) + (a[1] ? ' (' + a[1] + ')' : ''), '', v('p_' + a[0])) });
  h += '<label class="fl"><span>' + t('steelL') + '</span><select id="p_steel">' + Eng.steelList().map(function (k) { return '<option' + ((v('p_steel') || 'M470-50A') == k ? ' selected' : '') + '>' + k + '</option>' }).join('') + '</select></label></div></details>';
  return h;
}
var PMADV = [
  ['eff', '%', 'Rendement supposé', 'Varsayılan verim', 'Assumed efficiency'], ['Bg', 'T', 'Induction d\'entrefer Bg', 'Hava aralığı indüksiyonu Bg', 'Air-gap flux density Bg'],
  ['alphaP', '', 'Rapport d\'arc d\'aimant', 'Mıknatıs ark oranı', 'Magnet arc ratio'], ['ac', 'A/m', 'Charge linéique', 'Akım yükü', 'Specific electric loading'],
  ['LT', '', 'Rapport L/τ', 'L/τ oranı', 'L/τ ratio'], ['delta', 'A/mm²', 'Densité de courant', 'Akım yoğunluğu', 'Current density'],
  ['Bts', 'T', 'Induction dent stator', 'Stator diş indüksiyonu', 'Stator tooth flux density'], ['Bys', 'T', 'Induction culasse stator', 'Stator boyunduruk indüksiyonu', 'Stator yoke flux density'],
  ['Kf', '', 'Facteur de remplissage', 'Doluluk faktörü', 'Slot fill factor'], ['Tmag', '°C', 'Température aimant', 'Mıknatıs sıcaklığı', 'Magnet temperature'], ['Tref', '°C', 'Température bobinage', 'Sargı sıcaklığı', 'Winding temperature'],
  ['b0s', 'mm', 'Ouverture d\'encoche', 'Oluk ağzı', 'Slot opening'], ['gap', 'mm', 'Entrefer (imposé)', 'Hava aralığı (zorla)', 'Air gap (override)'], ['Ss', '', 'Nombre d\'encoches (imposé)', 'Oluk sayısı (zorla)', 'Slots (override)']
];
function goPM() {
  var kW = num('kW'), poles = num('poles'), V = num('V'), n = num('n'), err = $('err');
  window.FV = { kW: $('kW').value, poles: $('poles').value, V: $('V').value, n: $('n').value, a_magnet: $('a_magnet').value, p_steel: $('p_steel').value };
  PMADV.forEach(function (a) { FV['p_' + a[0]] = $('p_' + a[0]).value });
  if (!(kW > 0) || !(poles > 0) || !(V > 0) || !(n > 0)) { err.textContent = X('Entrez puissance, pôles, tension et vitesse.', 'Güç, kutup, gerilim ve hızı girin.', 'Enter power, poles, voltage and speed.'); return }
  if (poles % 2 || poles < 2 || poles > 60) { err.textContent = t('polesEven'); return }
  var inp = { kind: TYPE, kW: kW, poles: poles, V: V, n: n, magnet: $('a_magnet').value, steel: $('p_steel').value };
  PMADV.forEach(function (a) { var x = num('p_' + a[0]); if (x === null) return; if (a[0] == 'eff' && x > 1) x /= 100; inp[a[0]] = x });
  err.textContent = '';
  var r; try { r = Eng.designPM(inp) } catch (e) { err.textContent = 'Error: ' + e.message; return }
  LAST = r; window.SHOWREP = true; renderReport(r); drawForm(); $('rep').innerHTML = repHTML(r); window.scrollTo(0, 0);
}
function pmSections(r) {
  var I = r.inp, S = [], bl = r.kind == 'bldc', u = function (a, b, c) { return X(a, b, c) };
  S.push(['s_sum', [[u('Puissance utile', 'Çıkış gücü', 'Output power'), nf(I.kW, 3), 'kW'], [u('Vitesse', 'Hız', 'Speed'), nf(I.n, 0), 'rpm'], [u('Couple nominal', 'Nominal moment', 'Rated torque'), nf(r.Tn, 3), 'N·m'],
    [bl ? u('Courant DC', 'DC akım', 'DC current') : u('Courant de ligne', 'Hat akımı', 'Line current'), nf(bl ? r.IdcRated : r.I1, 2), 'A'], [u('Rendement', 'Verim', 'Efficiency'), nf(r.etaC * 100, 1), '%'], bl ? [u('Puissance d\'entrée', 'Giriş gücü', 'Input power'), nf(r.Pin / 1000, 3), 'kW'] : [u('cos φ', 'cos φ', 'Power factor'), nf(r.pfC, 3), ''],
    [u('Fréquence électrique', 'Elektriksel frekans', 'Electrical frequency'), nf(r.f, 1), 'Hz']]]);
  S.push(['s_in', [[u('Type', 'Tip', 'Type'), bl ? 'BLDC (120° trapez / trapezoidal)' : 'PMSM (sinus, id = 0)', ''], [u('Pôles', 'Kutup', 'Poles'), I.poles, ''], [bl ? u('Tension bus DC', 'DC bara', 'DC bus voltage') : t('volt'), nf(I.V, 1), 'V'], [u('Rendement supposé', 'Varsayılan verim', 'Assumed efficiency'), nf(r.etaA * 100, 1), '%'],
    ['Bg', nf(r.Bg, 3), 'T'], ['α_p', nf(I.alphaP, 2), ''], [t('ac'), nf(I.ac, 0), 'A/m'], ['L/τ', nf(I.LT, 2), ''], [t('delta'), nf(I.delta, 2), 'A/mm²'], ['Bts', nf(I.Bts, 2), 'T'], ['Bys', nf(I.Bys, 2), 'T'], ['Kf', nf(I.Kf, 2), ''],
    [u('Aimant', 'Mıknatıs', 'Magnet'), I.magnet + ' (Br ' + nf(r.Br, 3) + ' T @ ' + I.Tmag + ' °C)', ''], [t('Tref'), nf(I.Tref, 0), '°C'], [t('b0s'), nf(I.b0s, 1), 'mm'], [u('Chute de tension (commutation/semi-cond.)', 'Gerilim düşümü (anahtar)', 'Switch/diode drop'), nf(I.Vsw, 1), 'V']]]);
  S.push(['s_main', [[t('Dout'), mm(r.Do, 1), 'mm'], [t('Dbore'), mm(r.D, 1), 'mm'], [t('gap'), mm(r.lg, 2), 'mm'], [u('Diamètre extérieur aimants', 'Mıknatıs dış çapı', 'Magnet outer diameter'), mm(r.Dm, 2), 'mm'], [t('Drot'), mm(r.Dr, 2), 'mm'], [u('Diamètre rotor fer', 'Rotor demir çapı', 'Rotor core diameter'), mm(r.Dcore, 2), 'mm'], [t('Dsh'), mm(r.Dsh, 1), 'mm'], [t('Lstk'), mm(r.L, 1), 'mm'], [t('Lov'), mm(r.Lover, 0), 'mm'], [t('tau'), mm(r.tau, 1), 'mm'], [t('stack_f'), nf(I.ki, 2), '']]]);
  S.push(['s_mg', [[u('Épaisseur d\'aimant (radiale)', 'Mıknatıs kalınlığı (radyal)', 'Magnet thickness (radial)'), mm(r.hm, 2), 'mm'], [u('Arc d\'aimant', 'Mıknatıs yayı', 'Magnet arc'), nf(r.magArcMech, 1) + ' ° mech', ''], [u('Longueur d\'arc', 'Yay uzunluğu', 'Arc length'), mm(r.magArcLen, 2), 'mm'], [u('Volume d\'aimants', 'Mıknatıs hacmi', 'Magnet volume'), nf(r.Vmag * 1e6, 2), 'cm³'], [u('Masse d\'aimants', 'Mıknatıs kütlesi', 'Magnet mass'), nf(r.massMag * 1000, 1), 'g'], [u('Coefficient de Carter', 'Carter katsayısı', 'Carter coefficient'), nf(r.Kc, 4), ''], [u('Entrefer équivalent', 'Eşdeğer hava aralığı', 'Effective gap'), mm(r.ge, 3), 'mm'], [u('Flux par pôle', 'Kutup başına akı', 'Flux per pole'), nf(r.Phip * 1000, 4), 'mWb'], [u('Cycles de cogging par tour', 'Tur başına kogging periyodu', 'Cogging cycles / rev'), r.cogCycles, '']]]);
  S.push(['s_ss', [[t('Ss'), r.Ss, ''], ['Bs0', nf(I.b0s, 2), 'mm'], ['Hs0', mm(r.hOpen, 2), 'mm'], ['Hs1', mm(r.hWedge, 2), 'mm'], ['Bs1', mm(r.slotWdgW0, 2), 'mm'], ['Hs2', mm(r.dsw, 2), 'mm'], ['Bs2', mm(r.slotRootW, 2), 'mm'], ['wt', mm(r.wt, 2), 'mm'], [t('Aslot'), nf(r.Aslot * 1e6, 1), 'mm²'], [t('ys'), mm(r.ys, 2), 'mm'], [t('dcs'), mm(r.dcs, 1), 'mm'], ['maxwellNote', '', '']]]);
  S.push(['s_wd', [[t('layers'), 2, ''], ['q', r.q, ''], [t('span'), '1-' + (1 + r.chord), ''], ['Kd', nf(r.Kd, 4), ''], ['Kp', nf(r.Kp, 4), ''], ['Kw', nf(r.Kw, 4), ''], ['Zs', r.Zs, ''], [t('Tph'), nf(r.Tph, 0), ''], [t('wire'), (r.wire.n > 1 ? r.wire.n + ' × ' : '') + 'Ø' + nf(r.wire.d, 2), 'mm'], [t('wireA'), nf(r.wire.area, 3), 'mm²'], [t('Lmt'), mm(r.Lmt, 0), 'mm'], [u('Résistance de phase (' + I.Tref + ' °C)', 'Faz direnci (' + I.Tref + ' °C)', 'Phase resistance (' + I.Tref + ' °C)'), nf(r.R1, 4), 'Ω'], [t('seq'), phaseSeq(r.q), '']]]);
  S.push(['s_ckt', [['Lm (' + u('entrefer', 'hava aralığı', 'air-gap') + ')', nf(r.Lm * 1000, 4), 'mH'], [u('Fuite d\'encoche', 'Oluk kaçağı', 'Slot leakage'), nf(r.Lslot * 1000, 4), 'mH'], [u('Fuite de tête de bobine', 'Alın kaçağı', 'End-winding leakage'), nf(r.Lend * 1000, 4), 'mH'], [u('Fuite différentielle', 'Diferansiyel kaçak', 'Differential leakage'), nf(r.Ldif * 1000, 4), 'mH'], [u('Fuite totale', 'Toplam kaçak', 'Total leakage'), nf(r.Ll * 1000, 4), 'mH'], [u('Inductance synchrone Ls = Ld = Lq', 'Senkron endüktans Ls = Ld = Lq', 'Synchronous inductance Ls = Ld = Lq'), nf(r.Ls * 1000, 4), 'mH'], [u('Réactance synchrone Xs', 'Senkron reaktans Xs', 'Synchronous reactance Xs'), nf(r.Xs, 3), 'Ω'], [u('Flux des aimants ψ_pm (phase, crête)', 'Mıknatıs akısı ψ_pm (faz, tepe)', 'PM flux linkage ψ_pm (phase, peak)'), nf(r.psi, 5), 'Wb']]]);
  S.push(['s_rated', [[u('Courant de phase (rms)', 'Faz akımı (rms)', 'Phase current (rms)'), nf(r.I1, 3), 'A'], [u('Courant de crête', 'Tepe akım', 'Peak current'), nf(r.Ipk, 3), 'A'], [u('F.é.m. de phase (rms)', 'Faz EMK (rms)', 'Phase back-EMF (rms)'), nf(r.Eph, 2), 'V'], [u('Tension de phase (rms)', 'Faz gerilimi (rms)', 'Phase voltage (rms)'), nf(r.Vph, 2), 'V'], [u('Tension de ligne requise', 'Gereken hat gerilimi', 'Required line voltage'), nf(r.Vl, 2), 'V'], [u('Ke (ligne-ligne)', 'Ke (hat-hat)', 'Ke (line-line)'), bl ? nf(r.KeLL, 5) + ' V·s/rad' : nf(r.KeLL, 3) + ' V/krpm', ''], [u('Kt', 'Kt', 'Kt'), nf(r.Kt, 4), 'N·m/A'], [u('Couple', 'Moment', 'Torque'), nf(r.Tn, 3), 'N·m'], [u('Rendement', 'Verim', 'Efficiency'), nf(r.etaC * 100, 2), '%'], [bl ? 'cos φ' : u('Facteur de puissance', 'Güç faktörü', 'Power factor'), nf(r.pfC, 4), '']]]);
  S.push(['s_loss', [[t('Pcu1'), nf(r.Pcu, 1), 'W'], [t('Pfe'), nf(r.Pfe, 1), 'W'], [u('Pertes aimants (négligées)', 'Mıknatıs kayıpları (ihmal)', 'Magnet loss (neglected)'), nf(r.Pmag, 1), 'W'], [t('Pfw'), nf(r.Pfw, 1), 'W'], [t('Pst'), nf(r.Pst, 1), 'W'], [t('Ptot'), nf(r.Pin - I.kW * 1000, 1), 'W'], [t('Pin'), nf(r.Pin, 1), 'W'], [t('eta'), nf(r.etaC * 100, 2), '%']]]);
  S.push(['s_mc', [['Bst', nf(r.Bt, 3), 'T'], ['Bsy', nf(r.By, 3), 'T'], [t('Jcur'), nf(r.Jrate, 3), 'A/mm²'], [t('acA'), nf(r.acAct / 1000, 3), 'A/mm'], [t('AJ'), nf(r.AJ, 2), 'A²/mm³']]]);
  S.push(['s_mass', [[t('mCu'), nf(r.massCu, 2), 'kg'], [t('mFe'), nf(r.massFe, 2), 'kg'], [u('Masse aimants', 'Mıknatıs kütlesi', 'Magnet mass'), nf(r.massMag, 3), 'kg']]]);
  return S;
}
function pmSketch(r) {
  var C = 180, sc = 160 / (r.Do / 2), Ro = r.Do / 2 * sc, Rb = r.D / 2 * sc, Rm = r.Dm / 2 * sc, Rc = r.Dcore / 2 * sc, Rsh = r.Dsh / 2 * sc;
  var s = '<svg viewBox="0 0 360 385" class="sk"><rect width="360" height="385" fill="#fff"/><circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="#37474f"/><circle cx="' + C + '" cy="' + C + '" r="' + Rb + '" fill="#fff" stroke="#37474f"/>';
  var dsT = r.dst * sc;
  for (var i = 0; i < r.Ss; i++) {
    var a = (i + 0.5) / r.Ss * 2 * Math.PI, hw0 = r.slotWdgW0 * sc / 2, hw1 = r.slotRootW * sc / 2;
    var p = [[Rb, -hw0 * .9], [Rb + dsT, -hw1], [Rb + dsT, hw1], [Rb, hw0 * .9]].map(function (q) { var x = C + q[0] * Math.cos(a) - q[1] * Math.sin(a), y = C - q[0] * Math.sin(a) - q[1] * Math.cos(a); return x.toFixed(1) + ',' + y.toFixed(1) });
    s += '<polygon points="' + p.join(' ') + '" fill="#fff" stroke="#546e7a" stroke-width=".5"/>';
  }
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rc + '" fill="#b0bec5" stroke="#37474f"/>';
  var np = r.inp.poles, arc = r.inp.alphaP * 2 * Math.PI / np;
  for (var k = 0; k < np; k++) {
    var c0 = k * 2 * Math.PI / np + Math.PI / np, a1 = c0 - arc / 2, a2 = c0 + arc / 2, N = Math.max(4, Math.round(arc * 12));
    var pts = [], j; for (j = 0; j <= N; j++) { var an = a1 + (a2 - a1) * j / N; pts.push((C + Rm * Math.cos(an)).toFixed(1) + ',' + (C - Rm * Math.sin(an)).toFixed(1)) }
    for (j = N; j >= 0; j--) { var an2 = a1 + (a2 - a1) * j / N; pts.push((C + Rc * Math.cos(an2)).toFixed(1) + ',' + (C - Rc * Math.sin(an2)).toFixed(1)) }
    s += '<polygon points="' + pts.join(' ') + '" fill="' + (k % 2 ? '#1565c0' : '#c62828') + '" stroke="#222" stroke-width=".6"/><text x="' + (C + (Rm + Rc) / 2 * Math.cos(c0)).toFixed(1) + '" y="' + (C - (Rm + Rc) / 2 * Math.sin(c0) + 3).toFixed(1) + '" font-size="8" fill="#fff" text-anchor="middle">' + (k % 2 ? 'S' : 'N') + '</text>';
  }
  s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rsh + '" fill="#78909c" stroke="#263238"/>';
  s += '<defs><marker id="ar" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6z" fill="#c62828"/></marker></defs>';
  function dim(x1, y1, x2, y2, label, dy) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#c62828" stroke-width="1" marker-start="url(#ar)" marker-end="url(#ar)"/>' + lbl((x1 + x2) / 2, (y1 + y2) / 2 + (dy || -3), label) }
  s += dim(C - Ro, 372, C + Ro, 372, 'Do = ' + mm(r.Do, 1) + ' mm', -3);
  s += dim(C - Rb, C + Rb * 0.3 + 6, C + Rb, C + Rb * 0.3 + 6, 'D = ' + mm(r.D, 1), -3);
  s += lbl(C, 14, 'g = ' + mm(r.lg, 2) + ' mm · hm = ' + mm(r.hm, 2) + ' mm · Dm = ' + mm(r.Dm, 1) + ' mm');
  s += lbl(C, 26, 'Ss = ' + r.Ss + ' · 2p = ' + np);
  return s + '</svg>' + '<p class="cap">' + X('Stator avec encoches (' + r.Ss + '), rotor à aimants de surface (' + np + ' pôles). Voir les cotes d\'encoche dans le tableau.', 'Statorda ' + r.Ss + ' oluk, rotorda yüzey mıknatısları (' + np + ' kutup). Oluk ölçüleri tabloda.', 'Stator with ' + r.Ss + ' slots, surface-magnet rotor (' + np + ' poles). Slot dimensions are in the table.') + '</p>' + slotSVG(r);
}
function pmCurves(r) {
  var W = 340, H = 220, ml = 40, mb = 26, mt = 14, mr = 10, c = r.curveTn, nmax = 0, tmax = 0;
  c.forEach(function (p) { if (p.n > nmax) nmax = p.n; if (p.T > tmax) tmax = p.T }); tmax *= 1.1;
  function ax(x) { return ml + x / nmax * (W - ml - mr) } function ay(y) { return H - mb - y / tmax * (H - mb - mt) }
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/><polyline fill="none" stroke="#1565c0" stroke-width="2" points="' + c.map(function (p) { return ax(p.n).toFixed(1) + ',' + ay(p.T).toFixed(1) }).join(' ') + '"/>';
  s += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/><circle cx="' + ax(r.inp.n) + '" cy="' + ay(r.Tn) + '" r="4" fill="#c62828"/>';
  s += '<text x="' + (W / 2) + '" y="' + (H - 6) + '" font-size="9" text-anchor="middle">n (rpm) 0 → ' + nf(nmax, 0) + '</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">T (N·m) max ' + nf(tmax, 1) + '</text></svg>';
  var L = r.load, s2 = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  var lo = 0.5, hi = 1; L.forEach(function (p) { if (p.eta < lo) lo = Math.floor(p.eta * 10) / 10 });
  function ay2(y) { return H - mb - (y - lo) / (hi - lo) * (H - mb - mt) } function ax2(k) { return ml + (k - 0.2) / 1.1 * (W - ml - mr) }
  s2 += '<polyline fill="none" stroke="#2e7d32" stroke-width="2" points="' + L.map(function (p) { return ax2(p.k).toFixed(1) + ',' + ay2(p.eta).toFixed(1) }).join(' ') + '"/><line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/>';
  L.forEach(function (p) { s2 += '<text x="' + ax2(p.k) + '" y="' + (H - 14) + '" font-size="8" text-anchor="middle">' + (p.k * 100) + '%</text>' });
  s2 += '<text x="' + (ml + 6) + '" y="' + (mt + 8) + '" font-size="9" fill="#2e7d32">η</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">' + nf(lo, 1) + ' → 1.0</text></svg>';
  return '<p class="cap">' + X('Enveloppe couple-vitesse (limite de courant et de tension)', 'Moment-hız zarfı (akım ve gerilim sınırı)', 'Torque-speed envelope (current and voltage limit)') + '</p>' + s + '<p class="cap">' + X('Rendement en fonction de la charge (à vitesse nominale)', 'Yüke göre verim (nominal hızda)', 'Efficiency vs load (at rated speed)') + '</p>' + s2;
}
function pmRepHTML(r) {
  var S = pmSections(r), h = '<div class="card rep"><div class="bar"><button class="bk" onclick="back()">' + t('back') + '</button><button onclick="doPrint()">' + t('print') + '</button><button onclick="doShare()">' + t('share') + '</button><button onclick="doJSON()">JSON</button></div>';
  h += '<h2>' + t('title') + ' · ' + t(r.kind) + ' · ' + r.inp.kW + ' kW · ' + r.inp.poles + 'p · ' + r.inp.V + ' V · ' + r.inp.n + ' rpm</h2><p class="disc">' + t('disc') + '</p>';
  h += '<p class="disc">' + X('Limite : rotor à aimants de surface uniquement (pas d\'aimants enterrés IPM). Pas de pertes dans les aimants ni de saturation croisée.', 'Sınır: yalnızca yüzey mıknatıslı rotor (gömülü IPM yok). Mıknatıs kayıpları ve çapraz doygunluk yok.', 'Limit: surface-mount magnet rotor only (no interior/IPM magnets). No magnet eddy-current loss or cross-saturation.') + '</p>';
  S.forEach(function (s) { h += sec(s[0], s[1]); if (s[0] == 's_mass') { h += sec('s_sk', pmSketch(r)); h += sec('s_curv', pmCurves(r)); var w = r.warn.filter(function (x, i, a) { return a.indexOf(x) == i }); h += sec('s_chk', w.length ? '<ul class="w">' + w.map(function (k) { return '<li>' + (PMW[k] ? PMW[k][LI[LANG]] : k) + '</li>' }).join('') + '</ul>' : '<p class="ok">✓ ' + t('w_none') + '</p>') } });
  return h + '</div>';
}
function pmText(r) {
  var t0 = t('title') + ' - ' + t(r.kind) + '\n' + t('disc') + '\n';
  pmSections(r).forEach(function (s) { t0 += '\n[' + t(s[0]) + ']\n'; s[1].forEach(function (x) { t0 += (T[x[0]] ? t(x[0]) : x[0]) + ': ' + x[1] + ' ' + (x[2] || '') + '\n' }) });
  return t0;
}

function setType(k) { TYPE = k; LAST = null; window.SHOWREP = false; drawForm(); }
drawForm();

/* ---- single-phase induction UI ---- */
function spFormHTML(v) {
  var h = '<div class="grid">' + fld('kW', t('power'), 'ex. 0.37', v('kW')) + fld('poles', t('poles'), 'ex. 4', v('poles')) + fld('V', t('volt').replace(/line|ligne|hat/i, '').replace('Tension de  ', 'Tension ').replace(/\s+\(/, ' (') , 'ex. 230', v('V')) + fld('f', t('freq'), 'ex. 50', v('f'));
  h += '<label class="fl"><span>Motor Type</span><select id="sptype"><option value="psc"' + (v('sptype') == 'psc' || !v('sptype') ? ' selected' : '') + '>Capacitor-Run (PSC)</option><option value="cs"' + (v('sptype') == 'cs' ? ' selected' : '') + '>Capacitor-Start</option><option value="rs"' + (v('sptype') == 'rs' ? ' selected' : '') + '>Resistance-Start (Split-Phase)</option></select></label></div>';
  h += '<details><summary>' + t('adv') + '</summary><p class="hint">' + t('advhint') + '</p><div class="grid">';
  ADV.forEach(function (a) { if (['eff', 'pf'].indexOf(a[0]) >= 0) return; h += fld('a_' + a[0], t(ADVL[a[0]] || a[0]) + (a[1] ? ' (' + a[1] + ')' : ''), '', v('a_' + a[0])) });
  h += '<label class="fl"><span>' + t('steelL') + '</span><select id="a_steel">' + Eng.steelList().map(function (k) { return '<option' + (((v('a_steel') || 'M19_24G') == k) ? ' selected' : '') + '>' + k + '</option>' }).join('') + '</select></label></div></details>';
  return h;
}
function goSP() {
  var kW = num('kW'), poles = num('poles'), V = num('V'), f = num('f'), err = $('err');
  window.FV = { kW: $('kW').value, poles: $('poles').value, V: $('V').value, f: $('f').value, sptype: $('sptype').value, a_steel: $('a_steel').value };
  ADV.forEach(function (a) { if ($('a_' + a[0])) FV['a_' + a[0]] = $('a_' + a[0]).value });
  if (!(kW > 0) || !(poles > 0) || !(V > 0) || !(f > 0)) { err.textContent = t('needAll'); return }
  if (poles % 2 || poles < 2 || poles > 8) { err.textContent = t('polesEven'); return }
  var inp = { kW: kW, poles: poles, V: V, f: f, sptype: $('sptype').value, steel: $('a_steel').value, rotorMat: 'Al' };
  ADV.forEach(function (a) { if (!$('a_' + a[0])) return; var x = num('a_' + a[0]); if (x !== null) inp[a[0]] = x });
  err.textContent = '';
  var r; try { r = Eng.designSP(inp) } catch (e) { err.textContent = 'Error: ' + e.message; return }
  LAST = r; window.SHOWREP = true; renderReport(r); drawForm(); $('rep').innerHTML = repHTML(r); window.scrollTo(0, 0);
}
function spSections(r) {
  var I = r.inp, S = [], u = X, ty = { psc: 'Capacitor-Run (PSC)', cs: 'Capacitor-Start', rs: 'Resistance-Start (Split-Phase)' }[r.sptype];
  var base = sections(r).filter(function (s) { return ['s_main', 's_ss', 's_rs', 's_rc', 's_mat'].indexOf(s[0]) >= 0 });
  S.push(['s_sum', [['Motor Type', 'Single-Phase Induction, ' + ty, ''], ['Rated Output Power', nf(I.kW * (r.sptype == 'psc' ? 1 / 1.5 : 1 / 1.7), 3), 'kW'], ['Rated Voltage', nf(r.m.V, 1), 'V'], ['Frequency', nf(r.f, 1), 'Hz'], ['Number of Poles', I.poles, ''], ['Rated Speed', nf(r.nr, 1), 'rpm'], ['Rated Slip', nf(r.s * 100, 2), '%'], ['Rated Torque', nf(r.Tn, 3), 'N·m'], ['Line Current', nf(r.I, 3), 'A'], ['Efficiency', nf(r.eta * 100, 2), '%'], ['Power Factor', nf(r.pf, 3), ''], ['Locked-Rotor Torque Ratio', nf(r.TstPu, 2), ''], ['Locked-Rotor Current Ratio', nf(r.IstPu, 2), ''], ['Breakdown Torque Ratio', nf(r.TmaxPu, 2), '']]]);
  S[0][1][1][1] = nf(r.m.Pn || r.Pin * r.eta / 1000, 0) == 'x' ? '' : nf(r.Pin * r.eta / 1000, 3);
  S.push(['s_wd', [['Winding Type (Main)', 'Single-layer concentric, ' + Math.round(r.Ss * 2 / 3) + ' slots (about 62 % of slot area)', ''], ['Winding Type (Auxiliary)', 'Concentric, ' + Math.round(r.Ss / 3) + ' slots (about 38 % of slot area)', ''], ['Number of Turns, Main', r.Tm, ''], ['Number of Turns, Auxiliary', r.Ta, ''], ['Turns Ratio a = Ta/Tm', nf(r.a, 2), ''], ['Turns per Pole, Main', nf(r.Tpole, 1), ''], ['Turns per Pole, Auxiliary', nf(r.Taux_pole, 1), ''], ['Winding Factor (Main, assumed)', nf(r.kw1, 2), ''], ['Parallel Branches', 1, ''], ['Wire Size, Main', (r.wm.n > 1 ? r.wm.n + ' × ' : '') + 'Ø' + nf(r.wm.d, 2), 'mm'], ['Wire Size, Auxiliary', (r.wa.n > 1 ? r.wa.n + ' × ' : '') + 'Ø' + nf(r.wa.d, 2), 'mm'], ['Mean Length of a Turn', mm(r.Lmt, 0), 'mm'], ['Main Winding Resistance', nf(r.R1m, 3), 'Ω'], ['Auxiliary Winding Resistance', nf(r.Ra, 3), 'Ω']]]);
  var cap = [];
  if (r.sptype == 'psc') cap.push(['Run Capacitor', nf(r.Cr, 0), 'µF'], ['Capacitor Voltage (≈ with 20 % margin)', nf(r.VcRate, 0), 'V']);
  if (r.sptype == 'cs') cap.push(['Start Capacitor', nf(r.Cs, 0), 'µF'], ['Centrifugal switch opens at', '75 % ns = ' + nf(0.75 * r.ns, 0), 'rpm']);
  if (r.sptype == 'rs') cap.push(['Starting resistance in aux. winding', 'included in aux. resistance', ''], ['Centrifugal switch opens at', '75 % ns = ' + nf(0.75 * r.ns, 0), 'rpm']);
  S.push(['s_cap', cap.concat([['Main current (rated)', nf(r.Im, 3), 'A'], ['Auxiliary current (rated)', nf(r.Ia, 3), 'A']])]);
  S.push(['s_ckt', [['Stator Resistance R1 (main)', nf(r.m.R1, 3), 'Ω'], ['Stator Leakage Reactance X1 (main)', nf(r.m.X1, 3), 'Ω'], ['Magnetizing Reactance Xm', nf(r.m.Xm, 2), 'Ω'], ['Rotor Resistance R2 (referred)', nf(r.m.R2, 3), 'Ω'], ['Rotor Leakage Reactance X2 (referred)', nf(r.m.X2, 3), 'Ω'], ['Model', 'double revolving field, forward/backward ½-fields', '']]]);
  S.push(['s_rated', [['Stator Copper Loss', nf(r.Pcu1, 1), 'W'], ['Rotor Copper Loss', nf(r.Pcu2, 1), 'W'], ['Iron-Core Loss', nf(r.Pfe, 1), 'W'], ['Frictional and Windage Loss', nf(r.Pfw, 1), 'W'], ['Stray Loss', nf(r.Pst, 1), 'W'], ['Total Loss', nf(r.Ploss, 1), 'W'], ['Input Power', nf(r.Pin, 1), 'W'], ['Forward / backward air-gap power', nf(r.Pgf, 1) + ' / ' + nf(r.Pgb, 1), 'W']]]);
  S.push(['s_lr', [['Locked-Rotor Torque', nf(r.Tst, 3), 'N·m'], ['Locked-Rotor Current', nf(r.Ist, 3), 'A'], ['Locked-Rotor Torque Ratio', nf(r.TstPu, 3), ''], ['Locked-Rotor Current Ratio', nf(r.IstPu, 3), ''], ['Break-Down Torque', nf(r.Tmax, 3), 'N·m'], ['Break-Down Torque Ratio', nf(r.TmaxPu, 3), '']]]);
  return S.slice(0, 1).concat(base.slice(0, 1), base.slice(1), S.slice(1));
}
function spRepHTML(r) {
  var S = spSections(r), h = '<div class="card rep"><div class="bar"><button class="bk" onclick="back()">' + t('back') + '</button><button onclick="doPrint()">' + t('print') + '</button><button onclick="doShare()">' + t('share') + '</button></div>';
  h += '<h2>' + t('title') + ' · Single-Phase Induction · ' + r.m.V + ' V · ' + r.f + ' Hz · ' + r.inp.poles + ' poles</h2><p class="disc">' + t('disc') + '</p>';
  S.forEach(function (s, i) { h += sec(s[0], s[1]); if (i == S.length - 1) { h += sec('s_sk', sketchHTML(r)); h += sec('s_curv', curvesHTML(r)); h += sec('s_chk', warnHTML2(r)) } });
  return h + '</div>';
}
var SPW = { sp_tst_low: 'Low starting torque (< 0.5 pu): normal for a permanent-capacitor motor; use Capacitor-Start if the load needs more.', sp_eta_low: 'Efficiency below 50 %.', sp_cap_vhigh: 'Run-capacitor voltage above 450 V: pick a smaller turns ratio or change the voltage.' };
function warnHTML2(r) {
  var w = r.warn.filter(function (x, i, a) { return a.indexOf(x) == i });
  if (!w.length) return '<p class="ok">✓ ' + t('w_none') + '</p>';
  return '<ul class="w">' + w.map(function (k) { return '<li>' + (SPW[k] || (T['w_' + k] ? t('w_' + k) : k)) + '</li>' }).join('') + '</ul>';
}

function spText(r) { var t0 = t('title') + ' - Single-Phase Induction\n' + t('disc') + '\n'; spSections(r).forEach(function (s) { t0 += '\n[' + t(s[0]) + ']\n'; s[1].forEach(function (x) { t0 += (T[x[0]] ? t(x[0]) : x[0]) + ': ' + x[1] + ' ' + (x[2] || '') + '\n' }) }); return t0 }

var DEV = 'Eng. Mahamat Alamine Ibrahim';
function repHTML(r) {
  var h = repHTML0(r), foot = '<p class="foot">' + X('Conçu et développé par', 'Geliştirici', 'Designed and developed by') + ' <b>' + DEV + '</b> · Motor Design Pro<br>' + X('Dimensionnement analytique préliminaire, pas de simulation FEA.', 'Analitik ön boyutlandırma, FEA değildir.', 'Analytical preliminary sizing, not FEA.') + '</p>';
  var i = h.lastIndexOf('</div>'); return i < 0 ? h + foot : h.slice(0, i) + foot + h.slice(i);
}

/* ---- RMxprt-style input sheet (field names as in the Ansys RMxprt property windows) ---- */
function tblRaw(rows) {
  return '<table>' + rows.map(function (x) { var sub = (T[x[0]] && /^[HB]s/.test(x[0])) ? '<br><small style="color:#78909c;font-weight:400">' + t(x[0]).replace(/^\S+\s*/, '') + '</small>' : ''; return '<tr><td>' + x[0] + sub + '</td><td class="v">' + x[1] + '</td><td class="u">' + (x[2] || '') + '</td></tr>' }).join('') + '</table>';
}
function sheetSec(title, rows) { return '<section><h3>' + title + '</h3>' + tblRaw(rows) + '</section>' }
function slotRows(pref, hs0, hs1, hs2, bs0, bs1, bs2, rs, extra) {
  var rr = [['Hs0', mm(hs0, 2), 'mm'], ['Hs1', mm(hs1, 2), 'mm'], ['Hs2', mm(hs2, 2), 'mm'], ['Bs0', mm(bs0, 2), 'mm'], ['Bs1', mm(bs1, 2), 'mm'], ['Bs2', mm(bs2, 2), 'mm']];
  if (rs) rr.push(['Rs', mm(rs, 2), 'mm']);
  return rr.concat(extra || []);
}
function stSlotType(r) { var x = window.FV && FV.slotType; if (x && x != 'auto') return parseInt(x); return (r && r.auto && r.auto.roundBottom) ? 3 : 2 }
function inputSheet(r) {
  var I = r.inp, h = '', k = r.kind, st = stSlotType(r);
  var hdr = '<p class="cap">' + X('Fiche de saisie : mêmes champs et mêmes noms que les fenêtres de propriétés Ansys RMxprt (Machine, Stator, Rotor). Recopiez-les tels quels.', 'Giriş formu: Ansys RMxprt özellik pencerelerindeki alan adlarıyla aynıdır (Machine, Stator, Rotor). Aynen girin.', 'Input sheet: same field names as the Ansys RMxprt property windows (Machine, Stator, Rotor). Enter them as shown.') + '</p>';
  var pm = (k == 'pmsm' || k == 'bldc'), sp = k == 'sp';
  var Dsl = pm ? r.D : r.D;
  // Machine
  var mach;
  if (pm) mach = [['Machine Type', k == 'bldc' ? 'Brushless Permanent Magnet DC Motor' : 'Adjust-Speed Synchronous Machine (PMSM)', ''], ['Number of Poles', I.poles, ''], ['Rotor Position', 'Inner Rotor', ''], ['Frictional Loss', nf(r.Pfw, 2), 'W'], ['Windage Loss', '0', 'W'], ['Reference Speed', nf(I.n, 0), 'rpm']];
  else mach = [['Machine Type', sp ? 'Single-Phase Induction Motor' : 'Three Phase Induction Motor', ''], ['Number of Poles', I.poles, ''], ['Rated Output Power', nf(sp ? r.Pin * r.eta / 1000 : I.kW, 3), 'kW'], ['Rated Voltage', nf(sp ? r.m.V : I.V, 1), 'V'], ['Rated Speed', nf(r.nr, 1), 'rpm'], ['Operating Temperature', nf(I.Tref, 0), '°C'], ['Frictional Loss', nf(r.Pfw, 2), 'W'], ['Windage Loss', '0', 'W'], ['Reference Speed', nf(r.nr, 0), 'rpm'], ['Stray Loss Factor', '0.01 (' + X('défaut RMxprt', 'RMxprt varsayılanı', 'RMxprt default') + ')', ''], ['Winding Connection', sp ? '-' : (r.conn == 'star' ? 'Wye' : 'Delta'), '']];
  h += sheetSec('Machine', mach);
  if (k == 'bldc') h += sheetSec('Circuit', [['Lead Angle of Trigger', '0', 'deg'], ['Trigger Pulse Width', '120', 'deg'], ['Transistor Drop', nf(I.Vsw, 1), 'V'], ['Diode Drop', nf(I.Vsw, 1), 'V']]);
  // Stator
  var sRows = [['Outer Diameter', mm(r.Do, 2), 'mm'], ['Inner Diameter', mm(r.D, 2), 'mm'], ['Length', mm(r.L, 2), 'mm'], ['Stacking Factor', nf(I.ki, 2), ''], ['Steel Type', I.steel, ''], ['Number of Slots', r.Ss, ''], ['Slot Type', String(st), ''], ['Skew Width', pm ? '0' : '0', '']];
  h += sheetSec('Stator', sRows);
  var rs = st >= 3 ? r.slotRootW / 2 : 0;
  h += sheetSec('Stator > Slot', [['Auto Design', X('décoché', 'işaretsiz', 'unchecked'), ''], ['Parallel Tooth', X('décoché', 'işaretsiz', 'unchecked'), '']].concat(slotRows('s', r.hOpen, r.hWedge, r.dsw, I.b0s / 1000, r.slotWdgW0, r.slotRootW, rs, [['Tooth Width (' + X('information', 'bilgi', 'info') + ')', mm(r.wt, 2), 'mm']])));
  // Winding
  var w = r.wire || r.wm;
  if (sp) {
    h += sheetSec('Stator > Winding (Main)', [['Winding Layers', 1, ''], ['Winding Type', 'Concentric', ''], ['Parallel Branches', 1, ''], ['Conductors per Slot', nf(2 * r.Tm / Math.round(r.Ss * 2 / 3), 1) + ' (' + X('moyenne', 'ortalama', 'average') + ')', ''], ['Number of Strands', r.wm.n, ''], ['Wire Wrap', '0', 'mm'], ['Wire Size', 'Ø' + nf(r.wm.d, 2), 'mm'], ['Limited Fill Factor', nf(I.Kf, 2), '']]);
    h += sheetSec('Stator > Winding (Auxiliary)', [['Conductors per Slot', nf(2 * r.Ta / Math.round(r.Ss / 3), 1) + ' (' + X('moyenne', 'ortalama', 'average') + ')', ''], ['Number of Strands', r.wa.n, ''], ['Wire Size', 'Ø' + nf(r.wa.d, 2), 'mm'], ['Auxiliary / Main turns', nf(r.a, 2), '']].concat(r.sptype == 'rs' ? [] : [[r.sptype == 'psc' ? 'Run Capacitor' : 'Start Capacitor', nf(r.sptype == 'psc' ? r.Cr : r.Cs, 0), 'µF']]));
  } else {
    var zs = pm ? r.Zs : r.Zs;
    h += sheetSec('Stator > Winding', [['Winding Layers', 2, ''], ['Winding Type', 'Whole-Coiled', ''], ['Parallel Branches', 1, ''], ['Conductors per Slot', zs, ''], ['Coil Pitch', r.chord, ''], ['Number of Strands', w.n, ''], ['Wire Wrap', '0 (' + X('auto', 'otomatik', 'auto') + ')', 'mm'], ['Wire Size', 'Ø' + nf(w.d, 2) + ' (' + X('ou AUTO', 'veya AUTO', 'or AUTO') + ')', 'mm'], ['Slot Liner', '0.3 (' + X('hypothèse', 'varsayım', 'assumed') + ')', 'mm'], ['Limited Fill Factor', nf(I.Kf, 2), '']]);
  }
  // Rotor
  if (pm) {
    h += sheetSec('Rotor', [['Outer Diameter', mm(r.Dr, 2), 'mm'], ['Inner Diameter', mm(r.Dsh, 2), 'mm'], ['Length', mm(r.L, 2), 'mm'], ['Steel Type', I.steel, ''], ['Stacking Factor', nf(I.ki, 2), ''], ['Pole Type', '1', '']]);
    h += sheetSec('Rotor > Pole', [['Embrace', nf(I.alphaP, 2), ''], ['Offset', '0', 'mm'], ['Magnet Type', I.magnet, ''], ['Magnet Thickness', mm(r.hm, 2), 'mm']]);
  } else {
    h += sheetSec('Rotor', [['Number of Slots', r.Sr, ''], ['Outer Diameter', mm(r.Dr, 2), 'mm'], ['Inner Diameter', mm(r.Dsh, 2), 'mm'], ['Length', mm(r.L, 2), 'mm'], ['Steel Type', I.steel, ''], ['Stacking Factor', nf(I.ki, 2), ''], ['Skew Width', '1 ' + X('pas d\'encoche', 'oluk adımı', 'slot pitch'), ''], ['Slot Type', '1', '']]);
    h += sheetSec('Rotor > Slot', [['Hs0', mm(r.rH0, 2), 'mm'], ['Hs01', mm(r.rH1, 2), 'mm'], ['Hs2', mm(r.dr, 2), 'mm'], ['Bs0', mm(r.rB0, 2), 'mm'], ['Bs1', mm(r.rSlotTop, 2), 'mm'], ['Bs2', mm(r.rSlotBot, 2), 'mm']]);
    h += sheetSec('Rotor > Winding', [['Rotor Winding Type', 'Cast ' + (I.rotorMat == 'Cu' ? 'Copper' : 'Aluminium'), ''], ['End Ring Width', mm(r.ringB, 1), 'mm'], ['End Ring Height', mm(r.ringA, 1), 'mm'], ['Bar Conductor Resistivity (' + I.Tref + ' °C)', nf(r.rhoB * 1e8, 2), '10⁻⁸ Ω·m']]);
  }
  return '<div class="card rep" style="margin-top:0">' + '<h2>RMxprt Input Sheet</h2>' + hdr + h + '</div>';
}
var _repHTML = repHTML;
repHTML = function (r) {
  var h = _repHTML(r);
  if (r.fail || XK.indexOf(r.kind) >= 0) return h;
  var sheet = inputSheet(r), i = h.indexOf('<h2>'), j = h.indexOf('</h2>', i), k2 = h.indexOf('</p>', j);
  // insert after the disclaimer paragraph(s) of the report header
  return h.slice(0, k2 + 4) + sheet.replace('class="card rep" style="margin-top:0"', 'class="sheet"') + '<h2 class="dd">' + X('Données détaillées de conception', 'Ayrıntılı tasarım verileri', 'Detailed design data') + '</h2>' + h.slice(k2 + 4);
};

/* ---- wound-field synchronous (WS) ---- */
function wsFormHTML(v) {
  var h = '<div class="grid"><label class="fl"><span>' + X('Mode', 'Mod', 'Mode') + '</span><select id="wsmode"><option value="mot"' + (v('wsmode') != 'gen' ? ' selected' : '') + '>' + X('Moteur synchrone', 'Senkron motor', 'Synchronous motor') + '</option><option value="gen"' + (v('wsmode') == 'gen' ? ' selected' : '') + '>' + X('Alternateur (générateur)', 'Alternatör (jeneratör)', 'Synchronous generator') + '</option></select></label>';
  h += fld('kW', X('Puissance (kW) : arbre (moteur) / électrique (alternateur)', 'Güç (kW): mil (motor) / elektriksel (alternatör)', 'Power (kW): shaft (motor) / electrical (generator)'), 'ex. 10', v('kW')) + fld('poles', t('poles'), 'ex. 4', v('poles')) + fld('V', t('volt'), 'ex. 400', v('V')) + fld('f', t('freq'), 'ex. 50', v('f')) + fld('pf', X('Facteur de puissance', 'Güç faktörü', 'Power factor'), 'ex. 0.8', v('pf'));
  h += '<label class="fl"><span>' + X('Type de courant (moteur)', 'Akım tipi (motor)', 'Current type (motor)') + '</span><select id="wslead"><option value="lag">' + X('Inductif (retard)', 'Endüktif (geri)', 'Lagging') + '</option><option value="lead"' + (v('wslead') == 'lead' ? ' selected' : '') + '>' + X('Capacitif (avance)', 'Kapasitif (ileri)', 'Leading') + '</option></select></label>';
  h += '<label class="fl"><span>' + X('Type de rotor', 'Rotor tipi', 'Rotor type') + '</span><select id="wsrot"><option value="">Auto</option><option value="sal"' + (v('wsrot') == 'sal' ? ' selected' : '') + '>Salient pole</option><option value="cyl"' + (v('wsrot') == 'cyl' ? ' selected' : '') + '>Cylindrical (round rotor)</option></select></label>';
  h += '<label class="fl"><span>' + X('Connexion', 'Bağlantı', 'Connection') + '</span><select id="conn"><option value="star">' + t('star') + '</option><option value="delta"' + (v('conn') == 'delta' ? ' selected' : '') + '>' + t('delta') + '</option></select></label></div>';
  h += '<details><summary>' + t('adv') + '</summary><p class="hint">' + t('advhint') + '</p><div class="grid">' + fld('wsVf', X('Tension d\'excitation DC (V)', 'Uyarma DC gerilimi (V)', 'Field DC voltage (V)'), '48', v('wsVf')) + fld('wsEmb', 'Embrace (0.6-0.8)', '0.70', v('wsEmb')) + fld('wsGap', X('Entrefer (mm, imposé)', 'Hava aralığı (mm)', 'Air gap (mm)'), '', v('wsGap'));
  ADV.forEach(function (a) { if (['eff', 'pf'].indexOf(a[0]) >= 0) return; h += fld('a_' + a[0], t(ADVL[a[0]] || a[0]) + (a[1] ? ' (' + a[1] + ')' : ''), '', v('a_' + a[0])) });
  h += '</div></details>';
  return h;
}
function goWS() {
  var kW = num('kW'), poles = num('poles'), V = num('V'), f = num('f'), err = $('err');
  window.FV = { kW: $('kW').value, poles: $('poles').value, V: $('V').value, f: $('f').value, pf: $('pf').value, wsmode: $('wsmode').value, wslead: $('wslead').value, wsrot: $('wsrot').value, conn: $('conn').value, wsVf: $('wsVf').value, wsEmb: $('wsEmb').value, wsGap: $('wsGap').value };
  ADV.forEach(function (a) { if ($('a_' + a[0])) FV['a_' + a[0]] = $('a_' + a[0]).value });
  if (!(kW > 0) || !(poles > 0) || !(V > 0) || !(f > 0)) { err.textContent = t('needAll'); return }
  if (poles % 2 || poles < 2 || poles > 24) { err.textContent = t('polesEven'); return }
  var inp = { kW: kW, poles: poles, V: V, f: f, mode: $('wsmode').value, pfType: $('wslead').value, conn: $('conn').value, steel: 'M19_24G', rotorMat: 'Al' };
  var pf = num('pf'); if (pf) inp.pf = Math.min(pf, 1); if ($('wsrot').value) inp.rotorType = $('wsrot').value;
  var vf = num('wsVf'); if (vf) inp.Vfield = vf; var em = num('wsEmb'); if (em) inp.embrace = em; var gp = num('wsGap'); if (gp) inp.gap = gp;
  ADV.forEach(function (a) { if (!$('a_' + a[0])) return; var x = num('a_' + a[0]); if (x !== null) inp[a[0]] = x });
  err.textContent = '';
  var r; try { r = Eng.designWS(inp) } catch (e) { err.textContent = 'Error: ' + e.message; return }
  LAST = r; window.SHOWREP = true; renderReport(r); drawForm(); $('rep').innerHTML = repHTML(r); window.scrollTo(0, 0);
}
function wsSections(r) {
  var I = r.inp, S = [], g = r.gen;
  var base = sections(r).filter(function (s) { return ['s_main', 's_ss'].indexOf(s[0]) >= 0 });
  S.push(['s_sum', [['Machine Type', g ? 'Three Phase Synchronous Generator' : 'Three Phase Synchronous Motor', ''], ['Rated Output Power', nf(r.Pout / 1000, 3), 'kW'], ['Rated Voltage (line)', nf(I.V, 1), 'V'], ['Frequency', nf(r.f, 1), 'Hz'], ['Number of Poles', I.poles, ''], ['Rated Speed (synchronous)', nf(r.ns, 1), 'rpm'], ['Rated Torque', nf(r.Tn, 2), 'N·m'], ['Rated Power Factor', nf(r.pf, 3) + (r.lead ? ' leading' : ' lagging'), ''], ['Armature Phase Current', nf(r.Iph, 3), 'A'], ['Efficiency (incl. excitation)', nf(r.eta * 100, 2), '%'], ['Load Angle δ', nf(Math.abs(r.delta), 1), '° el'], ['Pull-out Power Ratio', nf(r.Pull, 2), ''], ['Rotor Type', r.salient ? 'Salient pole' : 'Cylindrical', '']]]);
  S.push(['s_ws_rot', [['Rotor Outer Diameter', mm(r.Dr, 2), 'mm'], ['Air Gap Length', mm(r.lg, 2), 'mm'], ['Embrace', nf(r.alpha, 2), ''], ['Pole Body Width', mm(r.bp, 1), 'mm'], ['Pole Body Height', mm(r.hpole, 1), 'mm'], ['Pole Shoe Height', mm(r.hshoe, 1), 'mm'], ['Rotor Core Diameter (under poles)', mm(r.DcoreRotor, 1), 'mm'], ['Shaft Diameter (min.)', mm(r.Dsh, 1), 'mm'], ['Field Coil Side Width', mm(r.cw, 1), 'mm']]]);
  S.push(['s_ws_fw', [['Field Turns per Pole', r.Nf, ''], ['Field Wire Size', (r.wireF.n > 1 ? r.wireF.n + ' × ' : '') + 'Ø' + nf(r.wireF.d, 2), 'mm'], ['Field Current (rated)', nf(r.If, 3), 'A'], ['Field Voltage (incl. 2 V brushes)', nf(r.Vf, 1), 'V'], ['Field Resistance (115 °C)', nf(r.Rf, 3), 'Ω'], ['Field Current Density', nf(r.Jf, 2), 'A/mm²'], ['Field Ampere-Turns per Pole', nf(r.ATf, 0), 'A·t'], ['Air-gap Ampere-Turns', nf(r.ATg, 0), 'A·t'], ['Mean Length of Field Turn', mm(r.Lmtf, 0), 'mm'], ['Excitation EMF Ef (phase)', nf(r.Ef, 1), 'V']]]);
  S.push(['s_ws_x', [['d-axis synchronous reactance Xd', nf(r.Xd, 3) + ' Ω = ' + nf(r.Xd_pu, 3) + ' pu', ''], ['q-axis synchronous reactance Xq', nf(r.Xq, 3) + ' Ω = ' + nf(r.Xq_pu, 3) + ' pu', ''], ['Armature leakage reactance X1', nf(r.X1, 3), 'Ω'], ['d-axis magnetizing Xad', nf(r.Xad, 3), 'Ω'], ['q-axis magnetizing Xaq', nf(r.Xaq, 3), 'Ω'], ['Armature resistance R1', nf(r.R1, 3), 'Ω'], ['Id / Iq', nf(r.Id, 2) + ' / ' + nf(r.Iq, 2), 'A'], ['Short-circuit ratio (1/Xd pu)', nf(r.SCR, 2), ''], ['Armature short-circuit current Ef/Xd', nf(r.Isc, 1), 'A']]]);
  S.push(['s_rated', [['Armature Copper Loss', nf(r.Pcu1, 1), 'W'], ['Iron-Core Loss', nf(r.Pfe, 1), 'W'], ['Frictional and Windage Loss', nf(r.Pfw, 1), 'W'], ['Stray Loss', nf(r.Pst, 1), 'W'], ['Field Winding Loss (incl. brushes)', nf(r.Pf, 1), 'W'], ['Total Loss', nf(r.Ploss, 1), 'W'], [g ? 'Input (shaft) Power' : 'Input (electrical) Power', nf(r.Pin, 1), 'W'], ['Pull-out Torque', nf(r.Tmax, 1), 'N·m'], ['Pull-out Angle', nf(r.dmax, 0), '° el']]]);
  return S.slice(0, 1).concat(base, S.slice(1));
}
function wsSketch(r) {
  var C = 180, sc = 160 / (r.Do / 2), Ro = r.Do / 2 * sc, Rb = r.D / 2 * sc, Rr = r.Dr / 2 * sc, np = r.inp.poles;
  var s = '<svg viewBox="0 0 360 385" class="sk"><rect width="360" height="385" fill="#fff"/><circle cx="' + C + '" cy="' + C + '" r="' + Ro + '" fill="#cfd8dc" stroke="#37474f"/><circle cx="' + C + '" cy="' + C + '" r="' + Rb + '" fill="#fff" stroke="#37474f"/>';
  var dsT = r.dst * sc;
  for (var i = 0; i < r.Ss; i++) {
    var a = (i + 0.5) / r.Ss * 2 * Math.PI, hw0 = r.slotWdgW0 * sc / 2, hw1 = r.slotRootW * sc / 2;
    var p = [[Rb, -hw0 * .9], [Rb + dsT, -hw1], [Rb + dsT, hw1], [Rb, hw0 * .9]].map(function (q) { var x = C + q[0] * Math.cos(a) - q[1] * Math.sin(a), y = C - q[0] * Math.sin(a) - q[1] * Math.cos(a); return x.toFixed(1) + ',' + y.toFixed(1) });
    s += '<polygon points="' + p.join(' ') + '" fill="#fff" stroke="#546e7a" stroke-width=".5"/>';
  }
  if (!r.salient) { s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rr + '" fill="#b0bec5" stroke="#37474f"/><text x="' + C + '" y="' + (C + 4) + '" font-size="10" text-anchor="middle">' + X('rotor cylindrique, bobiné en encoches', 'silindirik rotor, oluklu sargı', 'round rotor, slotted field winding') + '</text>' }
  else {
    var Rc = r.Rcore * sc, Rbase = Rr - r.hshoe * sc, bw = r.bp * sc, sw = r.alpha * 2 * Math.PI / np;
    s += '<circle cx="' + C + '" cy="' + C + '" r="' + Rc + '" fill="#90a4ae" stroke="#37474f"/>';
    for (var k = 0; k < np; k++) {
      var th = k * 2 * Math.PI / np + Math.PI / np, ux = Math.cos(th), uy = -Math.sin(th), nx = -uy, ny = ux;
      function pt(rad, off) { return (C + rad * ux + off * nx).toFixed(1) + ',' + (C + rad * uy + off * ny).toFixed(1) }
      s += '<polygon points="' + pt(Rc, -bw / 2) + ' ' + pt(Rbase, -bw / 2) + ' ' + pt(Rbase, bw / 2) + ' ' + pt(Rc, bw / 2) + '" fill="#b0bec5" stroke="#263238" stroke-width=".7"/>';
      var N = 10, pts = [], j; for (j = 0; j <= N; j++) { var an = th - sw / 2 + sw * j / N; pts.push((C + Rr * Math.cos(an)).toFixed(1) + ',' + (C - Rr * Math.sin(an)).toFixed(1)) }
      for (j = N; j >= 0; j--) { var an2 = th - sw / 2 + sw * j / N; pts.push((C + Rbase * Math.cos(an2)).toFixed(1) + ',' + (C - Rbase * Math.sin(an2)).toFixed(1)) }
      s += '<polygon points="' + pts.join(' ') + '" fill="#b0bec5" stroke="#263238" stroke-width=".7"/>';
      var cwid = Math.max(2, (Rbase * 2 * Math.PI / np - bw) / 2 * 0.85 * 0.0 + r.cw * sc);
      [-1, 1].forEach(function (sd) { s += '<polygon points="' + pt(Rc + 2, sd * (bw / 2 + 1)) + ' ' + pt(Rbase - 1, sd * (bw / 2 + 1)) + ' ' + pt(Rbase - 1, sd * (bw / 2 + cwid)) + ' ' + pt(Rc + 2, sd * (bw / 2 + cwid)) + '" fill="#ffb74d" stroke="#e65100" stroke-width=".5"/>' });
    }
  }
  s += '<defs><marker id="ar" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6z" fill="#c62828"/></marker></defs>';
  s += '<line x1="' + (C - Ro) + '" y1="372" x2="' + (C + Ro) + '" y2="372" stroke="#c62828" marker-start="url(#ar)" marker-end="url(#ar)"/>' + lbl(C, 369, 'Do = ' + mm(r.Do, 1) + ' mm');
  s += lbl(C, 14, 'g = ' + mm(r.lg, 2) + ' mm · Dr = ' + mm(r.Dr, 1) + ' mm') + lbl(C, 26, 'Ss = ' + r.Ss + ' · 2p = ' + np);
  return s + '</svg>' + slotSVG(r);
}
function wsCurves(r) {
  var W = 340, H = 220, ml = 44, mb = 26, mt = 14, mr = 10, c = r.curveP, pm = 0; c.forEach(function (p) { if (p.P > pm) pm = p.P });
  var ymin = 0; c.forEach(function (p) { if (p.P < ymin) ymin = p.P }); var rng = pm - ymin;
  function ax(d) { return ml + d / 180 * (W - ml - mr) } function ay(y) { return H - mb - (y - ymin) / rng * (H - mb - mt) }
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/><polyline fill="none" stroke="#1565c0" stroke-width="2" points="' + c.map(function (p) { return ax(p.d).toFixed(1) + ',' + ay(p.P).toFixed(1) }).join(' ') + '"/>';
  s += '<line x1="' + ml + '" y1="' + ay(0) + '" x2="' + (W - mr) + '" y2="' + ay(0) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/>';
  s += '<circle cx="' + ax(Math.abs(r.delta)) + '" cy="' + ay(r.Pout) + '" r="4" fill="#c62828"/><text x="' + (W / 2) + '" y="' + (H - 6) + '" font-size="9" text-anchor="middle">δ (° el) 0 → 180</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">P (kW) max ' + nf(pm / 1000, 1) + '</text></svg>';
  // V curves
  var vc = r.vcurves, imax = 0, fmax = 0; vc.forEach(function (v) { v.pts.forEach(function (p) { if (p.I > imax) imax = p.I; if (p.If > fmax) fmax = p.If }) });
  var s2 = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sk"><rect width="' + W + '" height="' + H + '" fill="#fff"/>';
  function bx(x) { return ml + x / fmax * (W - ml - mr) } function by(y) { return H - mb - y / imax * (H - mb - mt) }
  vc.forEach(function (v, i) { s2 += '<polyline fill="none" stroke="' + (i ? '#2e7d32' : '#ef6c00') + '" stroke-width="2" points="' + v.pts.map(function (p) { return bx(p.If).toFixed(1) + ',' + by(p.I).toFixed(1) }).join(' ') + '"/>' });
  s2 += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" stroke="#555"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#555"/><text x="' + (W / 2) + '" y="' + (H - 6) + '" font-size="9" text-anchor="middle">If (A) 0 → ' + nf(fmax, 1) + '</text><text x="12" y="' + (H / 2) + '" font-size="9" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">I (A) max ' + nf(imax, 1) + '</text><text x="' + (ml + 8) + '" y="' + (mt + 8) + '" font-size="9" fill="#ef6c00">50 %</text><text x="' + (ml + 40) + '" y="' + (mt + 8) + '" font-size="9" fill="#2e7d32">100 % P</text></svg>';
  return '<p class="cap">' + X('Courbe puissance-angle (à Ef et V constants)', 'Güç-açı eğrisi (sabit Ef ve V)', 'Power-angle curve (constant Ef and V)') + '</p>' + s + '<p class="cap">' + X('Courbes en V (courant d\'induit en fonction du courant d\'excitation, indicatif)', 'V eğrileri (endüvi akımı - uyarma akımı, yaklaşık)', 'V-curves (armature current vs field current, indicative)') + '</p>' + s2;
}
var WSW = { ws_jf_high: 'Field current density above 6 A/mm2.', ws_vf_high: 'Field voltage above 250 V: reduce the field DC voltage input.', ws_pull_low: 'Pull-out power ratio below 1.5: low stability margin.', ws_bg_high: 'Peak air-gap flux density above 1.2 T: heavy saturation expected.', ws_pole_tall: 'Salient pole very tall (> 35 % of rotor diameter): check the geometry in Maxwell.', ws_bp_high: 'Pole body flux density above 1.9 T: the pole is too narrow for the required flux.', ws_underexc: 'Underexcited operating point.' };
function wsRepHTML(r) {
  var S = wsSections(r), h = '<div class="card rep"><div class="bar"><button class="bk" onclick="back()">' + t('back') + '</button><button onclick="doPrint()">' + t('print') + '</button><button onclick="doShare()">' + t('share') + '</button></div>';
  h += '<h2>' + t('title') + ' · ' + (r.gen ? 'Synchronous generator' : 'Synchronous motor') + ' · ' + r.inp.poles + 'p · ' + r.inp.V + ' V · ' + r.f + ' Hz</h2><p class="disc">' + t('disc') + '</p>';
  S.forEach(function (s, i) { h += sec(s[0], s[1]); if (i == S.length - 1) { h += sec('s_sk', wsSketch(r)); h += sec('s_curv', wsCurves(r)); var w = r.warn.filter(function (x, j, a) { return a.indexOf(x) == j }); h += sec('s_chk', w.length ? '<ul class="w">' + w.map(function (k) { return '<li>' + (WSW[k] || (T['w_' + k] ? t('w_' + k) : k)) + '</li>' }).join('') + '</ul>' : '<p class="ok">✓ ' + t('w_none') + '</p>') } });
  return h + '</div>';
}
function wsText(r) { var t0 = t('title') + ' - Synchronous machine\n' + t('disc') + '\n'; wsSections(r).forEach(function (s) { t0 += '\n[' + t(s[0]) + ']\n'; s[1].forEach(function (x) { t0 += (T[x[0]] ? t(x[0]) : x[0]) + ': ' + x[1] + ' ' + (x[2] || '') + '\n' }) }); return t0 }

function autoHTML(r) {
  var A = r.auto; if (!A) return '';
  var h = '<section><h3>Auto Design ' + X('(forme et dimensions des encoches)', '(oluk şekli ve ölçüleri)', '(slot shape and size)') + '</h3><ul class="rat">' + A.rationale.map(function (x) { return '<li>' + x.v + '</li>' }).join('') + '</ul>';
  h += '<table><tr><td><b>Ss / Sr</b></td><td class="v">η %</td><td class="u">score</td></tr>' + A.table.map(function (c, i) { return '<tr' + (i == 0 ? ' style="background:#e8f5e9"' : '') + '><td>' + c.Ss + ' / ' + c.Sr + ' · q=' + c.q + ' · Bt ' + nf(c.Bt, 2) + ' T · Tst ' + nf(c.Tst, 2) + '× · Ist ' + nf(c.Ist, 1) + '×</td><td class="v">' + nf(c.eta * 100, 1) + '</td><td class="u">' + nf(c.sc, 0) + '</td></tr>' }).join('') + '</table>';
  return h + '<p class="cap">' + X('Rangée verte = choix. Pour imposer vos propres valeurs, remplissez Ss/Sr et le type de fente dans les options avancées.', 'Yeşil satır seçilen tasarım. Kendi değerlerinizi gelişmiş seçeneklerden girin.', 'Green row = chosen. To force your own values, set Ss / Sr and the slot type in the advanced options.') + '</p></section>';
}
var _repHTML2 = repHTML;
repHTML = function (r) { var h = _repHTML2(r); if (r.fail || !r.auto) return h; var i = h.indexOf('<h2 class="dd">'); return i < 0 ? h : h.slice(0, i) + autoHTML(r) + h.slice(i) };

function wsSheet(r) {
  var I = r.inp, g = r.gen, st = stSlotType(r), h = '';
  var hdr = '<p class="cap">' + X('Fiche de saisie : mêmes noms que les fenêtres Ansys RMxprt. Les champs du pôle rotor (Embrace, Pole Body…) suivent la fenêtre RMxprt « Rotor Pole » ; vérifiez les noms exacts dans votre version.', 'Giriş formu: Ansys RMxprt pencerelerindeki adlar. Rotor kutbu alanları (Embrace, Pole Body…) RMxprt "Rotor Pole" penceresine göredir; sürümünüzde adları kontrol edin.', 'Input sheet: Ansys RMxprt window field names. Rotor-pole fields (Embrace, Pole Body…) follow the RMxprt "Rotor Pole" window; confirm exact names in your version.') + '</p>';
  h += '<div class="sheet"><h2>RMxprt Input Sheet</h2>' + hdr;
  h += sheetSec('Machine', [['Machine Type', g ? 'Three Phase Synchronous Generator' : 'Three Phase Synchronous Motor', ''], ['Number of Poles', I.poles, ''], ['Rated Output Power', nf(r.Pout / 1000, 3), 'kW'], ['Rated Voltage', nf(I.V, 1), 'V'], ['Rated Speed', nf(r.nr || (120 * r.f / I.poles), 0), 'rpm'], ['Rated Power Factor', nf(r.pf, 2), g ? '(lagging)' : ''], ['Frequency', nf(r.f, 1), 'Hz'], ['Frictional Loss', nf(r.Pfw, 2), 'W'], ['Windage Loss', '0', 'W'], ['Rotor Position', 'Inner Rotor', '']]);
  h += sheetSec('Stator', [['Outer Diameter', mm(r.Do, 2), 'mm'], ['Inner Diameter', mm(r.D, 2), 'mm'], ['Length', mm(r.L, 2), 'mm'], ['Stacking Factor', nf(I.ki, 2), ''], ['Steel Type', I.steel, ''], ['Number of Slots', r.Ss, ''], ['Slot Type', String(st), '']]);
  h += sheetSec('Stator > Slot', [['Auto Design', X('décoché', 'işaretsiz', 'unchecked'), ''], ['Hs0', mm(r.hOpen, 2), 'mm'], ['Hs1', mm(r.hWedge, 2), 'mm'], ['Hs2', mm(r.dsw, 2), 'mm'], ['Bs0', nf(I.b0s || 3, 2), 'mm'], ['Bs1', mm(r.slotWdgW0, 2), 'mm'], ['Bs2', mm(r.slotRootW, 2), 'mm']]);
  h += sheetSec('Stator > Winding', [['Winding Layers', 2, ''], ['Winding Type', 'Whole-Coiled', ''], ['Parallel Branches', Math.round(r.as), ''], ['Conductors per Slot', r.Zs, ''], ['Coil Pitch', r.chord, ''], ['Number of Strands', r.wire.n, ''], ['Wire Size', 'Ø' + nf(r.wire.d, 2), 'mm']]);
  h += sheetSec('Rotor', [['Outer Diameter', mm(r.Dr, 2), 'mm'], ['Length', mm(r.L, 2), 'mm'], ['Air Gap', mm(r.lg, 2), 'mm'], ['Steel Type', I.steel, ''], ['Stacking Factor', nf(I.ki, 2), '']]);
  if (r.salient) h += sheetSec('Rotor > Pole', [['Embrace', nf(r.alpha, 2), ''], ['Pole Body Width', mm(r.bp, 1), 'mm'], ['Pole Body Height', mm(r.hpole, 1), 'mm'], ['Pole Shoe Height', mm(r.hshoe, 1), 'mm'], ['Yoke (core) Diameter', mm(2 * r.Rcore, 1), 'mm']]);
  h += sheetSec('Rotor > Field Winding', [['Turns per Pole', r.Nf, ''], ['Number of Strands', r.wireF.n, ''], ['Wire Size', 'Ø' + nf(r.wireF.d, 2), 'mm'], ['Rated Field Current', nf(r.If, 3), 'A'], ['Field Resistance (115 °C)', nf(r.Rf, 3), 'Ω']]);
  return h + '</div>';
}
var _repHTML3 = repHTML;
repHTML = function (r) { return r && r.kind == 'ws' && !r.fail ? wsRepHTMLWithSheet(r) : _repHTML3(r) };
function wsRepHTMLWithSheet(r) { var h = wsRepHTML(r), i = h.indexOf('<h2>'), j = h.indexOf('</h2>', i), k2 = h.indexOf('</p>', j); return h.slice(0, k2 + 4) + wsSheet(r) + h.slice(k2 + 4) }

/* ---- wizard navigation (home > family > subtype > input > report) ---- */
var SCR = 'home', FAM = null, _drawOld = drawForm;
var FAMS = [
  { id: 'im', ic: '⚙', n: ['Asynchrone triphasé', 'Üç fazlı asenkron', 'Three-phase induction'], d: ['Moteur à cage d\'écureuil', 'Sincap kafesli motor', 'Squirrel-cage motor'] },
  { id: 'sp', ic: '◐', n: ['Asynchrone monophasé', 'Tek fazlı asenkron', 'Single-phase induction'], d: ['PSC, démarrage condensateur, split-phase', 'PSC, kondansatörlü yol verme, split-phase', 'PSC, capacitor-start, split-phase'] },
  { id: 'ws', ic: '◎', n: ['Synchrone à rotor bobiné', 'Sargılı rotorlu senkron', 'Wound-field synchronous'], d: ['Moteur ou alternateur, pôles saillants ou lisse', 'Motor veya alternatör, çıkık veya yuvarlak kutup', 'Motor or generator, salient or round rotor'] },
  { id: 'pm', ic: '◈', n: ['À aimants permanents', 'Sabit mıknatıslı', 'Permanent magnet'], d: ['BLDC et PMSM', 'BLDC ve PMSM', 'BLDC and PMSM'] },
  { id: 'dc', ic: '▣', n: ['Courant continu', 'Doğru akım', 'DC machine'], d: ['shunt, série, compound', 'şönt, seri, kompunt', 'shunt, series, compound'] },
  { id: 'un', ic: '▥', n: ['Moteur universel', 'Üniversal motor', 'Universal motor'], d: ['Série, AC/DC (outils, électroménager)', 'Seri, AC/DC (el aletleri, ev cihazları)', 'Series, AC/DC (tools, appliances)'] },
  { id: 'rl', ic: '▤', n: ['À réluctance', 'Relüktans', 'Reluctance'], d: ['Synchrone (SynRM) et à commutation (SRM)', 'Senkron (SynRM) ve anahtarlamalı (SRM)', 'Synchronous (SynRM) and switched (SRM)'] }
];
var SUBS = {
  im: null,
  sp: [{ n: ['Condensateur permanent (PSC)', 'Sürekli kondansatörlü (PSC)', 'Capacitor-Run (PSC)'], d: ['Ventilateurs, pompes, faible couple de démarrage', 'Fan, pompa, düşük kalkış momenti', 'Fans, pumps, low starting torque'], v: { sptype: 'psc' } },
    { n: ['Démarrage par condensateur', 'Kondansatörlü yol verme', 'Capacitor-Start'], d: ['Compresseurs, fort couple de démarrage', 'Kompresör, yüksek kalkış momenti', 'Compressors, high starting torque'], v: { sptype: 'cs' } },
    { n: ['Démarrage par résistance (split-phase)', 'Dirençli yol verme (split-phase)', 'Resistance-Start (Split-Phase)'], d: ['Petits moteurs, couple de démarrage moyen', 'Küçük motorlar, orta kalkış momenti', 'Small motors, moderate starting torque'], v: { sptype: 'rs' } }],
  ws: [{ n: ['Moteur, pôles saillants', 'Motor, çıkık kutup', 'Motor, salient pole'], d: ['Basse vitesse, nombreux pôles', 'Düşük hız, çok kutup', 'Low speed, many poles'], v: { wsmode: 'mot', wsrot: 'sal' } },
    { n: ['Moteur, rotor lisse', 'Motor, yuvarlak rotor', 'Motor, round rotor'], d: ['Grande vitesse, 2 à 4 pôles', 'Yüksek hız, 2-4 kutup', 'High speed, 2 to 4 poles'], v: { wsmode: 'mot', wsrot: 'cyl' } },
    { n: ['Alternateur, pôles saillants', 'Alternatör, çıkık kutup', 'Generator, salient pole'], d: ['Hydraulique, groupes électrogènes', 'Hidrolik, jeneratör setleri', 'Hydro, diesel gensets'], v: { wsmode: 'gen', wsrot: 'sal' } },
    { n: ['Alternateur, rotor lisse', 'Alternatör, yuvarlak rotor', 'Generator, round rotor'], d: ['Turbo-alternateurs', 'Türbo alternatör', 'Turbo-generators'], v: { wsmode: 'gen', wsrot: 'cyl' } }],
  dc: [{ n: ['Excitation shunt (dérivation)', 'Şönt uyarmalı', 'Shunt-excited'], d: ['Vitesse presque constante', 'Hemen hemen sabit hız', 'Nearly constant speed'], t: 'dc', v: { dctype: 'shunt' } },
    { n: ['Excitation série', 'Seri uyarmalı', 'Series-excited'], d: ['Fort couple de démarrage, traction', 'Yüksek kalkış momenti, çekiş', 'High starting torque, traction'], t: 'dc', v: { dctype: 'series' } },
    { n: ['Excitation compound', 'Kompunt uyarmalı', 'Compound-excited'], d: ['Shunt + série cumulatif', 'Şönt + seri (kümülatif)', 'Shunt + series (cumulative)'], t: 'dc', v: { dctype: 'comp' } }],
  rl: [{ n: ['Synchrone à réluctance (SynRM)', 'Senkron relüktans (SynRM)', 'Synchronous reluctance (SynRM)'], d: ['Stator triphasé, rotor à barrières de flux', 'Üç fazlı stator, akı bariyerli rotor', 'Three-phase stator, flux-barrier rotor'], t: 'sr' },
    { n: ['À réluctance commutée (SRM)', 'Anahtarlamalı relüktans (SRM)', 'Switched reluctance (SRM)'], d: ['Pôles saillants, convertisseur à demi-pont', 'Çıkık kutuplu, yarım köprü sürücü', 'Salient poles, half-bridge converter'], t: 'sw' }],
  un: null,
  pm: [{ n: ['BLDC (moteur sans balais)', 'BLDC (fırçasız DC)', 'BLDC (brushless DC)'], d: ['Alimenté par onduleur, trapézoïdal', 'Sürücülü, trapezoidal', 'Inverter-fed, trapezoidal'], t: 'bldc' },
    { n: ['PMSM (synchrone à aimants)', 'PMSM (sabit mıknatıslı senkron)', 'PMSM (PM synchronous)'], d: ['Alimenté par onduleur, sinusoïdal', 'Sürücülü, sinüzoidal', 'Inverter-fed, sinusoidal'], t: 'pmsm' }]
};
var LOGO = '<svg viewBox="0 0 64 64" width="84" height="84"><defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a30"/><stop offset="1" stop-color="#16243f"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#lg1)" stroke="#2a3a5a"/><circle cx="32" cy="32" r="24" fill="#2979ff"/>' + (function(){var s='';for(var i=0;i<24;i++){var a=i*Math.PI/12;s+='<circle cx="'+(32+Math.cos(a)*20.6).toFixed(1)+'" cy="'+(32+Math.sin(a)*20.6).toFixed(1)+'" r="1.75" fill="#101a30"/>'}return s})() + '<circle cx="32" cy="32" r="18" fill="#101a30"/><circle cx="32" cy="32" r="15.6" fill="#1e3054" stroke="#ffc400" stroke-width=".9"/><polygon points="35,15.6 23.8,35 31.3,35 28.1,48.6 40.6,28.1 32.8,28.1" fill="#ffc400"/></svg>';
function hdr(back) {
  return '<div class="top">' + (back ? '<button class="bkb" onclick="navBack()">←</button>' : '') + '<div style="flex:1"><h1>' + t('title') + '</h1></div><div class="lg">' + LANGS.map(function (l) { return '<button class="' + (l == LANG ? 'on' : '') + '" onclick="setLang(\'' + l + '\')">' + l.toUpperCase() + '</button>' }).join('') + '</div></div>';
}
function crumbs() {
  var steps = [X('Accueil', 'Ana sayfa', 'Home'), X('Famille', 'Aile', 'Family'), X('Type', 'Tür', 'Type'), X('Données', 'Veri', 'Inputs'), X('Rapport', 'Rapor', 'Report')];
  var idx = { home: 0, family: 1, sub: 2, input: 3, report: 4 }[SCR];
  return '<div class="crumbs">' + steps.map(function (s, i) { return '<span class="' + (i == idx ? 'on' : i < idx ? 'done' : '') + '">' + (i + 1) + '. ' + s + '</span>' }).join('') + '</div>';
}
function navBack() {
  if (SCR == 'input') { SCR = SUBS[FAM] ? 'sub' : 'family'; window.SHOWREP = false; LAST = null }
  else if (SCR == 'sub') SCR = 'family'; else if (SCR == 'family') SCR = 'home';
  drawForm();
}
function pickFam(id) {
  var f = FAMS.filter(function (x) { return x.id == id })[0]; if (f.soon) return;
  FAM = id; window.FV = {}; LAST = null; window.SHOWREP = false;
  if (SUBS[id]) SCR = 'sub'; else { TYPE = id; SCR = 'input' }
  drawForm();
}
function pickSub(i) {
  var s = SUBS[FAM][i]; window.FV = {}; LAST = null; window.SHOWREP = false;
  if (s.t) { TYPE = s.t; if (s.v) for (var k0 in s.v) FV[k0] = s.v[k0]; } else { TYPE = FAM; for (var k in s.v) FV[k] = s.v[k]; }
  SCR = 'input'; drawForm();
}
function cardBtn(ic, n, d, on, dis) { return '<button class="fam' + (dis ? ' dis' : '') + '" ' + (dis ? '' : 'onclick="' + on + '"') + '><span class="ic">' + ic + '</span><span class="tx"><b>' + n + '</b><small>' + d + (dis ? ' · ' + t('soon') : '') + '</small></span></button>' }
drawForm = function () {
  window.scrollTo(0, 0);
  if (SCR == 'home') {
    $('app').innerHTML = hdr(false) + '<div class="card hero"><div class="logo">' + LOGO + '</div><h2>' + X('Concevez un moteur électrique à partir de quelques données', 'Birkaç veriyle elektrik motoru tasarlayın', 'Design an electric motor from a few inputs') + '</h2><p>' + X('Entrez la puissance, la tension, la fréquence et le nombre de pôles. L\'application calcule le reste : stator, rotor, enroulements, encoches, pertes, rendement, courbes et une fiche de saisie au format Ansys RMxprt / Maxwell.', 'Güç, gerilim, frekans ve kutup sayısını girin. Uygulama gerisini hesaplar: stator, rotor, sargılar, oluklar, kayıplar, verim, eğriler ve Ansys RMxprt / Maxwell formatında giriş formu.', 'Enter power, voltage, frequency and poles. The app computes the rest: stator, rotor, windings, slots, losses, efficiency, curves, and an input sheet in Ansys RMxprt / Maxwell format.') + '</p><ul class="feat"><li>' + X('Induction, monophasé, synchrone, aimants permanents, courant continu, Universal, réluctance', 'Asenkron, tek faz, senkron, sabit mıknatıslı, doğru akım, Universal, relüktans', 'Induction, single-phase, synchronous, permanent magnet, DC, Universal, reluctance') + '</li><li>' + X('Choix automatique des encoches', 'Otomatik oluk seçimi', 'Automatic slot selection') + '</li><li>' + X('Rapport PDF à partager', 'Paylaşılabilir PDF rapor', 'Shareable PDF report') + '</li><li>FR · TR · EN</li></ul><button class="go" onclick="SCR=\'family\';drawForm()">' + X('Commencer', 'Başla', 'Start') + ' →</button><p class="foot">' + X('Conçu et développé par', 'Geliştirici', 'Designed and developed by') + ' <b>Eng. Mahamat Alamine Ibrahim</b></p></div>';
  } else if (SCR == 'family') {
    $('app').innerHTML = hdr(true) + crumbs() + '<div class="card"><h2>' + X('Quel type de machine ?', 'Hangi tip makine?', 'Which type of machine?') + '</h2>' + FAMS.filter(function (f) { return !f.soon }).map(function (f) { return cardBtn(f.ic, f.n[LI[LANG]], f.d[LI[LANG]], "pickFam('" + f.id + "')", f.soon) }).join('') + '</div>';
  } else if (SCR == 'sub') {
    var f = FAMS.filter(function (x) { return x.id == FAM })[0];
    $('app').innerHTML = hdr(true) + crumbs() + '<div class="card"><h2>' + f.n[LI[LANG]] + '</h2><p class="hint">' + X('Choisissez la variante', 'Varyantı seçin', 'Choose the variant') + '</p>' + SUBS[FAM].map(function (s, i) { return cardBtn('›', s.n[LI[LANG]], s.d[LI[LANG]], 'pickSub(' + i + ')') }).join('') + '</div>';
  } else {
    var keep = window.FV; _drawOld(); window.FV = keep;
    var app = $('app'), top = app.querySelector('.top'); if (top) top.remove();
    var ty = app.querySelector('.types'); if (ty) { var h2 = ty.previousElementSibling; if (h2 && h2.tagName == 'H2') h2.remove(); ty.remove() }
    ['sptype', 'wsrot', 'wsmode'].forEach(function (id) { var e = $(id); if (e && FV[id]) { e.value = FV[id]; e.closest('label').style.display = 'none' } });
    var fam = FAMS.filter(function (x) { return x.id == FAM })[0], sub = '';
    if (SUBS[FAM]) { SUBS[FAM].forEach(function (s) { var m = s.t ? (s.t == TYPE && (!s.v || Object.keys(s.v).every(function (k) { return s.v[k] == (window.FV || {})[k] }))) : Object.keys(s.v).every(function (k) { return s.v[k] == (window.FV || {})[k] }); if (m) sub = ' › ' + s.n[LI[LANG]] }) }
    var fc = $('formcard'); if (fc) { var hh = document.createElement('div'); hh.className = 'ctx'; hh.textContent = (fam ? fam.n[LI[LANG]] : '') + sub; fc.insertBefore(hh, fc.firstChild) }
    app.insertAdjacentHTML('afterbegin', hdr(true) + crumbs());
  }
};
var _goOld = go;
go = function () { window.FV = window.FV || {}; var s = {}; ['sptype', 'wsrot', 'wsmode'].forEach(function (id) { if ($(id)) s[id] = $(id).value }); _goOld(); if (window.FV) for (var k in s) FV[k] = s[k]; };
var _setLang0 = setLang; setLang = function (l) { LANG = l; localStorage.setItem('mdp_lang', l); drawForm(); if (LAST && window.SHOWREP) renderReport(LAST) };
var _rr = renderReport; renderReport = function (r) { SCR = 'report'; _rr(r) };
var _bk = back; back = function () { SCR = 'input'; _bk() };
SCR = 'home'; drawForm();

var _doShare0 = doShare;
doShare = function () { if (XK.indexOf(LAST.kind) >= 0) { var txt = xText(LAST); if (window.AND && AND.shareText) AND.shareText(t('title'), txt); else { try { navigator.clipboard.writeText(txt) } catch (e) { } alert('OK') } } else _doShare0() };
/* ---- professional report cover (all machines) ---- */
function covSpecs(r) {
  var I = r.inp || {}, o = [];
  if (I.kW) o.push([nf(I.kW, I.kW < 1 ? 3 : 2) + ' kW', 'Power']);
  if (I.V) o.push([nf(I.V, 0) + ' V', 'Voltage']);
  if (I.f) o.push([nf(I.f, 0) + ' Hz', 'Frequency']);
  var spd = I.n || r.n || (r.ns) || (I.f && I.poles ? 120 * I.f / I.poles : 0) || (r.nr); if (spd) o.push([nf(spd, 0) + ' rpm', 'Speed']);
  if (I.poles) o.push([I.poles + ' poles', 'Poles']);
  if (r.eta) o.push([nf(r.eta * 100, 1) + ' %', 'Efficiency']);
  return o.slice(0, 6);
}
var KNAME = { im: 'Three Phase Induction Motor', sp: 'Single-Phase Induction Motor', ws: 'Synchronous Machine (wound field)', bldc: 'Brushless PM DC Motor', pmsm: 'Permanent Magnet Synchronous Motor', dc: 'Brushed DC Machine', un: 'Universal Motor', sr: 'Synchronous Reluctance Motor', sw: 'Switched Reluctance Motor' };
function coverHTML(r) {
  var nm = KNAME[r.kind] || '', sub = r.kind == 'dc' ? ' · ' + ({ shunt: 'Shunt', series: 'Series', comp: 'Compound' }[r.dctype]) : r.kind == 'sp' ? ' · ' + (r.m && r.m.type ? '' : '') : '';
  return '<div class="cover"><div class="cvband">' + LOGO.replace('width="84" height="84"', 'width="54" height="54"') + '<div><div class="cvk">MOTOR DESIGN REPORT</div><div class="cvt">' + nm + sub + '</div></div></div><div class="cvspec">' + covSpecs(r).map(function (s) { return '<div><b>' + s[0] + '</b><small>' + s[1] + '</small></div>' }).join('') + '</div><div class="cvf">' + X('Conçu et développé par', 'Geliştirici', 'Designed and developed by') + ' <b>' + DEV + '</b> · Motor Design Pro</div></div>';
}
var _repHTMLc = repHTML;
repHTML = function (r) {
  var h = _repHTMLc(r); if (!r || r.fail) return h;
  var i = h.indexOf('</div>', h.indexOf('<div class="card rep">')); if (i < 0) return h;
  return h.slice(0, i + 6) + coverHTML(r) + h.slice(i + 6);
};
