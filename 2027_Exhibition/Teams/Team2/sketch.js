

// Reactive Signs 2026 — write your poster here.
// Gil Kaufmann, Natalie Rachoi, Sarah Müller
// Available from the poster library:
//   poster.position.x / .y   tracked position (mouse fallback), in pixels
//   poster.posNormal.x / .y  same, normalised 0..1
//   poster.vw / poster.vh    1% of viewport width / height
//
// =============================================================
//  Reactive Signs – «I contain multitudes»
//  Prototyp «Void» – Läuft mit der Poster-Library und p5.js 2.0
//
//  Konzept: When a screen gets too loud, we instinctively step back …
//
//  Weniger Hintergrund-Objekte, dafür dichtere und längere Verbindungen beim Wachsen.
//  nah dran       → sie tanzen unruhig und flackern (Überforderung), ohne zu wachsen
//  zurückgehen    → sie werden ruhig, wachsen und verbinden sich miteinander
//                   (die Gedanken stabilisieren sich gegenseitig)
//  Void           → ein leerer Raum, dem die Objekte weich nach oben und seitlich ausweichen.
//                   zur Mitte; nah etwas breiter, weit weg etwas schmaler und kleiner
//
//  Tasten:  d → Debug-Ansicht (fps, Void)   s → Bild speichern
//  strokes.png muss im gleichen Ordner liegen (für BLACK_BG = false: strokes_schwarz.png).
// =============================================================

// ---------- Einstellungen zum Herumspielen ----------
// Dandelions
const COUNT = 36;              // wie viele kleine Dandelions auf dem Screen
const BIG = 6;                 // wie viele grosse dazu
const BIG_SIZE = [1.9, 2.8];   // Grösse der grossen (im Vergleich zu den kleinen)
const STRANDS_BIG = 92;        // Striche pro grossem Dandelion
const LAYOUT_SEED = 3;         // andere Zahl = andere Verteilung
const STRANDS = 36;            // Striche pro Dandelion (mehr = dichter, aber langsamer)
const DANDELION_SIZE = 0.32;   // Grösse (1 = so gross wie im ersten Prototyp)
const SIZE_RANGE = [0.6, 1.15];// die Dandelions sind unterschiedlich gross
const STROKE_SIZE = 0.36;      // Länge eines langen Strichs (wie im ersten Prototyp)
const CORE_SIZE = 0.13;        // Grösse vom dichten Kern

// Nähe → Unruhe
const CALM_UNTIL = 0.3;        // bis hier ist alles ruhig (0 = ganz weit weg, 1 = ganz nah)
const WILD_FROM = 0.8;         // ab hier ist es ganz unruhig
const DANCE = 0.3;             // wie stark die Striche hin und her zittern (Winkel) – klein, aber nervös
const DANCE_SPEED = 5.5;       // wie schnell (klein = weich und organisch, gross = nervös)
const TWITCH = 0.55;           // plötzliche kurze Zuckungen einzelner Striche (das «Nervige»)
const DANCE_LEN = 0.5;         // wie stark die Striche länger/kürzer flackern
const FLICKER = 1.0;           // wie stark die Helligkeit flackert
const JITTER = 0.009;          // wie stark das ganze Dandelion zittert (Anteil der Breite)
const CALM_GROW = 0.2;         // wie viel grösser sie in der Ruhe werden (Unruhe = keine Grössenänderung)
const SPROUT = 5;              // zusätzliche Striche pro Strahl beim Wachsen in der Ruhe (max)
const SPROUT_SHARE = 0.34;     // Anteil der Strahlen, die beim Wachsen weitere Striche ansetzen

// Nah: zusätzliche kleine, zittrige Dandelions tauchen auf (der Screen wird voller)
const CROWD = 18;              // Anzahl (0 = aus)
const STRANDS_CROWD = 14;      // Striche pro zusätzlichem Dandelion
const CROWD_SIZE = [0.4, 1.1]; // Grösse

// Ruhe → Verbinden
const CONNECT_START = 0.5;     // ab hier (beim Zurückgehen) beginnen sie sich zu verbinden
const CONNECT_FULL = 0.12;     // hier sind die Verbindungen ganz da
const NEIGHBOURS = 4;          // mit wie vielen Nachbarn sich jedes verbindet
const REACHERS = 0.78;         // Anteil der Striche, die zu Nachbarn hinüberwachsen können
const REACH_WIDTH = 0.9;       // wie breit der «Arm» zum Nachbarn ist (Winkel)
const BEND = 0.3;              // wie stark jeder angesetzte Strich die Richtung ändert
const FORK = 0.2;              // wie oft sich ein Arm gabelt
const CONNECT_SEG = 0.17;      // Länge der Striche in den Verbindungen (Anteil der Breite) – gleich für alle,
                               // so kommen auch kleine Dandelions bis zum Nachbarn
const CONNECT_GLOW = 1.0;      // Verbindungen heller als der Rest (1 = gleich hell)
const CALM_DIM = 0.6;          // in Ruhe werden die Dandelions selbst etwas dunkler, damit das Netz auffällt
const CALM_LEVEL = 0.8;        // Gesamthelligkeit in der Ruhe (die Unruhe soll heller/lauter wirken)

// Void
const VOID = true;             // false = kein Void
const VOID_HEIGHT_NEAR = 0.55; // Höhe vom unteren Rand (Anteil der Screen-Höhe), wenn man nah ist
const VOID_HEIGHT_FAR = 0.5;   // … wenn man weit weg ist
const VOID_WIDTH_NEAR = 0.26;  // Breite (Anteil der Screen-Breite), wenn man nah ist
const VOID_WIDTH_FAR = 0.2;    // … wenn man weit weg ist
const VOID_MARGIN = 0.02;      // Abstand, den die Dandelions zum Void halten (Anteil der Breite)
const VOID_GLIDE = 0.045;      // wie schnell sie ausweichen (klein = gemächlich, gross = schreckhaft)
const VOID_SMOOTH = 0.05;      // wie schnell der Void der Person folgt

// Glühwürmchen
const FIREFLIES = 70;          // Anzahl (0 = aus)
const FF_SPEED = 0.006;        // Tempo weit weg (Anteil der Breite pro Sekunde) – gaaanz langsam
const FF_SPEED_NEAR = 0.16;    // Tempo nah – schnell und hektisch
const FF_TRAIL = 4;            // nah: kurze Leuchtspur hinter den schnellen (0 = keine)
const FF_SIZE = 2.4;           // Grösse in Pixeln (bei 1000 px Breite)
const FF_BRIGHT = 0.8;         // Helligkeit
const FF_BLINK = [0.25, 0.7];  // Tempo des Aufleuchtens (min, max) – klein = langsames Atmen

// Tiefe (3D)
const DEPTH = true;            // die Striche zeigen auch nach vorne/hinten, jedes dreht sich wie eine Kugel
const ROT_SPEED = 0.025;       // Drehung in Ruhe (ganz langsam – Ruhe soll ruhig sein)
const ROT_WILD = 0.5;          // Drehung in der Unruhe
const TILT = 0.35;             // wie stark sie nach vorne/hinten kippen
const PERSPECTIVE = 0.3;       // vordere Striche grösser, hintere kleiner
const DEPTH_DIM = 0.3;         // Helligkeit ganz hinten (1 = gleich hell wie vorne)

// Raum (3D): die Dandelions liegen verschieden tief im Raum
const SPACE = true;            // false = alle auf einer Ebene
const DEEP_COUNT = 8;          // zusätzliche kleine, dunkle Dandelions ganz hinten
const STRANDS_DEEP = 10;       // Striche pro hinterem Dandelion
const DEPTH_SCALE = [1.15, 0.4];  // Grösse vorne → hinten
const DEPTH_BRIGHT = [1.1, 0.28]; // Helligkeit vorne → hinten
const PARALLAX = 0.12;         // wenn man seitwärts geht, verschieben sich vordere mehr als hintere
const ZOOM_NEAR = 0.12;        // beim Näherkommen rücken die vorderen näher (werden auseinandergezogen)

// Aussehen
const BLACK_BG = true;         // true = weiss auf Schwarz, false = schwarz auf Weiss
const WILD_BRIGHT = 1.0;       // in der Unruhe wird alles heller («lauter»)
const ECHO = 0.6;              // in der Unruhe: flackernde Doppel-Striche daneben (Lärm, Unschärfe); 0 = aus
const BRIGHTNESS = 200;        // Deckkraft eines Strichs (0–255) – Überlagerungen addieren sich zu Weiss
const ATLAS_SCALE = 0.5;       // Striche-Bild verkleinern (schneller); 1 = volle Auflösung
const ATLAS_COLS = 4, CELL_W = 256, CELL_H = 48, STROKE_COUNT = 73;
const STROKE_END = [1.0,0.91,0.97,0.85,0.75,0.7,0.69,0.67,0.6,0.59,0.59,0.52,0.5,0.48,0.48,0.48,0.46,0.45,0.41,0.4,0.38,0.38,0.34,0.35,0.34,0.33,0.33,0.33,0.33,0.33,0.33,0.3,0.29,0.29,0.3,0.29,0.29,0.29,0.28,0.28,0.27,0.26,0.26,0.24,0.24,0.24,0.23,0.23,0.22,0.22,0.22,0.21,0.22,0.21,0.21,0.2,0.2,0.2,0.2,0.2,0.19,0.19,0.2,0.19,0.2,0.18,0.18,0.18,0.18,0.18,0.18,0.18,0.18]; // wo jeder Strich im Bild aufhört
const STROKE_Y = [[7,40],[0,48],[10,38],[13,34],[14,33],[8,40],[6,42],[12,36],[4,43],[15,32],[5,42],[2,46],[15,33],[6,42],[8,40],[13,34],[13,35],[16,32],[7,41],[14,33],[13,34],[16,32],[14,34],[15,33],[13,35],[17,30],[19,29],[16,32],[16,32],[16,31],[14,33],[16,31],[16,31],[17,30],[15,32],[16,31],[17,31],[16,31],[18,29],[16,32],[15,32],[18,30],[18,30],[17,31],[18,30],[16,32],[13,34],[15,33],[17,30],[17,31],[17,30],[16,31],[15,33],[13,34],[16,32],[17,31],[18,30],[16,31],[15,32],[15,33],[18,30],[18,30],[16,31],[15,32],[18,29],[17,30],[18,29],[17,31],[17,31],[17,30],[19,29],[19,29],[16,32]]; // oberer/unterer Rand jedes Strichs im Bild

// Person
const SMOOTHING = 0.03;        // wie träge alles der Person folgt (kleiner = ruhiger)
const MIRROR_X = true;         // true = links/rechts umdrehen (bei euch war die Achse vertauscht)
                               // beim Testen mit der Maus evtl. auf false stellen
const PIXEL_DENSITY = 1;       // 1 = schneller (Retina-MacBook)

// ---------- intern ----------
let dands = [];
let edges = [];
let person = { x: 0.5, near: 0 };
let wild = 0;                  // 0 = ruhig, 1 = ganz unruhig
let calm = 0;                  // 0 = keine Verbindungen, 1 = ganz verbunden
let lastMove = 0, stillFor = 0;
let prevX = 0, prevY = 0;
let showDebug = false;
let T = 0, DT = 0;
let atlas = null;
let drawCount = 0;
let flies = [];
let glow = null;

async function setup() {
  createPosterCanvas();
  pixelDensity(PIXEL_DENSITY);
  prevX = poster.position.x;
  prevY = poster.position.y;
  atlas = await loadImage(BLACK_BG ? 'strokes.png' : 'strokes_schwarz.png');
  shrinkAtlas();
  makeFireflies();
  layout();
  buildEdges();
}

// Verteilt die Dandelions locker über den ganzen Screen:
// für jedes ein paar zufällige Kandidaten, davon der mit am meisten Platz.
function layout() {
  randomSeed(LAYOUT_SEED);
  let asp = height / width;
  let taken = [];
  // zuerst die grossen, dann die kleinen dazwischen; der Abstand zählt ab dem Rand,
  // damit kleine nicht direkt in grossen sitzen
  let rad = (sz) => sz * DANDELION_SIZE * 0.22;
  let sizes = [];
  for (let i = 0; i < BIG; i++) sizes.push(random(BIG_SIZE[0], BIG_SIZE[1]));
  for (let i = 0; i < COUNT; i++) sizes.push(random(SIZE_RANGE[0], SIZE_RANGE[1]));
  for (let sz of sizes) {
    let best = null, bestD = -Infinity;
    for (let k = 0; k < 3; k++) {     // wenige Kandidaten → lockerer, weniger rasterartig
      let c = { x: random(0.05, 0.95), y: random(0.02, 0.98), size: sz };
      let dmin = Infinity;
      for (let t of taken) dmin = min(dmin, dist(c.x, c.y * asp, t.x, t.y * asp) - rad(t.size) - rad(sz));
      if (dmin > bestD) { bestD = dmin; best = c; }
    }
    taken.push(best);
  }
  // ganz hinten: klein und dunkel, frei verteilt (sie liegen ja hinter den anderen)
  // in kleinen Grüppchen und einzeln, damit es nicht wie ein Raster wirkt
  if (SPACE) {
    let groups = [];
    for (let g = 0; g < 6; g++) groups.push({ x: random(0.1, 0.9), y: random(0.05, 0.95) });
    for (let i = 0; i < DEEP_COUNT; i++) {
      let c = random() < 0.55
        ? (g => ({ x: g.x + randomGaussian() * 0.09, y: g.y + randomGaussian() * 0.04 }))(random(groups))
        : { x: random(0.02, 0.98), y: random(0.01, 0.99) };
      taken.push({ x: constrain(c.x, 0.02, 0.98), y: constrain(c.y, 0.01, 0.99), size: random(0.35, 1.6), deep: true });
    }
  }
  // nah: zusätzliche kleine, zittrige (frei verteilt)
  for (let i = 0; i < CROWD; i++)
    taken.push({ x: random(0.02, 0.98), y: random(0.01, 0.99), size: random(CROWD_SIZE[0], CROWD_SIZE[1]), crowd: true });
  randomSeed(millis() + 1);
  for (let c of taken) {
    let d = {
      x: c.x, y: c.y,
      size: c.size,
      deep: !!c.deep || !!c.crowd,
      crowd: !!c.crowd,
      // Tiefe: 0 = ganz vorne, 1 = ganz hinten. Die grossen sind vorne.
      dz: !SPACE ? 0 : c.crowd ? random(0.05, 0.6) : c.deep ? random(0.6, 1) : c.size > SIZE_RANGE[1] ? random(0, 0.15) : random(0.1, 0.7),
      drift: random(1000),               // langsames Schweben (weniger starr)
      spin: random([-1, 1]) * random(0.6, 1.3), rs: random(1000), seed: random(1000),
      strands: [],
    };
    let count = c.crowd ? STRANDS_CROWD : c.deep ? STRANDS_DEEP : c.size > SIZE_RANGE[1] ? STRANDS_BIG : STRANDS;
    for (let i = 0; i < count; i++) {
      let segs = [];
      for (let j = 0; j < 14; j++) segs.push({
        sprite: floor(random(STROKE_COUNT)),
        flip: random() < 0.5 ? 1 : -1,
        bend: random(-1, 1) * BEND,
        fork: j > 0 && random() < FORK ? random([-1, 1]) * random(0.4, 0.9) : 0,
      });
      d.strands.push({
        ang: random(TWO_PI),
        z: random(-1, 1),                  // Richtung nach vorne/hinten
        f: pow(random(), 2.2),             // meist nah am Zentrum → dichter, heller Kern
        scale: random(0.3, 0.6),
        sprout: random() < SPROUT_SHARE ? random(1, SPROUT) : 0,
        reach: random(0.55, 0.85),
        reacher: random() < REACHERS,
        seed: random(1000),
        segs,
        sR: 0, sW: 0, sD: 0,
      });
    }
    dands.push(d);
  }
}

// Jedes Dandelion verbindet sich (in Ruhe) mit seinen nächsten Nachbarn
function buildEdges() {
  let asp = height / width;
  let key = new Set();
  dands.forEach((a, i) => {
    if (a.deep) return;   // die ganz hinteren verbinden sich nicht
    let order = dands.map((b, j) => ({ j, d: dist(a.x, a.y * asp, b.x, b.y * asp) }))
      .filter(o => o.j !== i && !dands[o.j].deep).sort((u, v) => u.d - v.d);
    for (let n = 0; n < NEIGHBOURS; n++) {
      let j = order[n].j, id = min(i, j) + '-' + max(i, j);
      if (key.has(id)) continue;
      key.add(id);
      edges.push({ a: i, b: j, delay: random(0.5) });
    }
  });
}

function ease(x) { return x * x * (3 - 2 * x); }
function wrapA(a) { return ((a + PI) % TWO_PI + TWO_PI) % TWO_PI - PI; }
function wob(seed, t) { return (noise(seed, t) - 0.5) * 2; }   // weiches Zittern zwischen -1 und 1

function draw() {
  DT = min(millis() / 1000 - T, 0.1);   // Sekunden seit dem letzten Bild
  T = millis() / 1000;
  readPerson();
  updateSpace();
  background(BLACK_BG ? 0 : 255);

  // Unruhe (nah) und Ruhe/Verbinden (weit)
  let wTarget = ease(constrain((person.near - CALM_UNTIL) / (WILD_FROM - CALM_UNTIL), 0, 1));
  wild = lerp(wild, wTarget, 0.03);
  let cTarget = ease(constrain((CONNECT_START - person.near) / (CONNECT_START - CONNECT_FULL), 0, 1));
  calm = lerp(calm, cTarget, 0.02);

  // Mitte jedes Dandelions: zittert in der Unruhe, weicht dem Void aus
  for (let d of dands) {
    // Raum: vordere rücken beim Näherkommen auseinander und verschieben sich beim
    // Seitwärtsgehen mehr als hintere (Parallaxe) → Tiefe
    let near = 1 - d.dz;
    let zoom = 1 + ZOOM_NEAR * ease(person.near) * near;
    // ganz langsames Schweben, damit nichts starr an seinem Platz klebt
    let fx = d.x + 0.012 * wob(d.drift, T * 0.03), fy = d.y + 0.006 * wob(d.drift + 3, T * 0.03);
    let bx = 0.5 + (fx - 0.5) * zoom - (person.x - 0.5) * PARALLAX * near;
    let by = 0.5 + (fy - 0.5) * zoom;
    let x = bx * width + wild * JITTER * width * near * wob(d.seed, T * DANCE_SPEED * 0.7);
    let y = by * height + wild * JITTER * width * near * wob(d.seed + 50, T * DANCE_SPEED * 0.7);

    // Ausweichen: Das ganze Dandelion gleitet auf einer weichen Kurve
    // um den Void herum. Es wird nicht zur anderen Seite teleportiert:
    // die Bewegung erfolgt in kleinen Schritten nach oben UND zur Seite.
    let radius = d.size * DANDELION_SIZE
      * lerp(DEPTH_SCALE[0], DEPTH_SCALE[1], d.dz)
      * width * 0.32 + VOID_MARGIN * width;

    let need = voidDisplacement(x, y, radius);

    d.ox = lerp(d.ox ?? 0, need.x, VOID_GLIDE);
    d.oy = lerp(d.oy ?? 0, need.y, VOID_GLIDE);

    d.cx = x + d.ox;
    d.cy = y + d.oy;
  }

  // wohin jedes Dandelion in Ruhe «greift» (Richtung Nachbar, Abstand, Stärke)
  let reachOf = dands.map(() => []);
  for (let e of edges) {
    let g = ease(constrain((calm - e.delay) / (1 - e.delay), 0, 1));
    if (g < 0.01) continue;
    let A = dands[e.a], B = dands[e.b];
    let D = dist(A.cx, A.cy, B.cx, B.cy);
    let th = atan2(B.cy - A.cy, B.cx - A.cx);
    reachOf[e.a].push({ th, D, g });
    reachOf[e.b].push({ th: th + PI, D, g });
  }

  let list = [];
  dands.forEach((d, di) => {
    if (d.crowd && wild < 0.02) return;   // die zusätzlichen gibt es nur in der Nähe
    let size = d.size * DANDELION_SIZE * (1 + calm * CALM_GROW) * lerp(DEPTH_SCALE[0], DEPTH_SCALE[1], d.dz)
      * (d.crowd ? ease(constrain((wild - d.drift % 0.5) / 0.5, 0, 1)) : 1);   // tauchen nacheinander auf   // wachsen nur in der Ruhe
    let depthB = lerp(DEPTH_BRIGHT[0], DEPTH_BRIGHT[1], d.dz);
    // Drehung: Tempo wird aufsummiert (so gibt es keinen Sprung, wenn sich das Tempo ändert)
    d.yaw = (d.yaw ?? d.rs) + DT * d.spin * lerp(ROT_SPEED, ROT_WILD, wild);
    let yaw = d.yaw + wild * 0.3 * wob(d.rs, T * 0.6);
    let tilt = sin(T * 0.05 + d.rs) * TILT;
    for (let s of d.strands) {
      // Tanz: jeder Strich zuckt weich hin und her, flackert in Länge und Helligkeit
      let tt = T * DANCE_SPEED;
      let twitch = pow(max(0, wob(s.seed + 77, tt * 0.6)), 6) * 6;     // selten, kurz, heftig
      let dAng = wild * (DANCE * wob(s.seed, tt) + TWITCH * twitch * (s.seed % 2 < 1 ? 1 : -1));
      let dLen = 1 + wild * DANCE_LEN * wob(s.seed + 9, tt * 1.3) * 0.5;   // flackert um die normale Länge
      let dBright = 1 + wild * FLICKER * wob(s.seed + 19, tt * 1.7);

      // Tiefe: Richtung im Raum → Richtung, Länge und Helligkeit auf dem Bildschirm
      let sAng = s.ang + dAng, fore = 1, persp = 1, bright = 1;
      if (DEPTH) {
        let xy = sqrt(1 - s.z * s.z);
        let vx = xy * cos(s.ang + dAng), vy = xy * sin(s.ang + dAng), vz = s.z;
        let x1 = vx * cos(yaw) + vz * sin(yaw), z1 = -vx * sin(yaw) + vz * cos(yaw);
        let y2 = vy * cos(tilt) - z1 * sin(tilt), z2 = vy * sin(tilt) + z1 * cos(tilt);
        sAng = atan2(y2, x1);
        let fr = sqrt(x1 * x1 + y2 * y2);
        fore = max(fr, 0.12) * 1.25;
        persp = 1 + z2 * PERSPECTIVE;
        // Striche, die fast genau zu uns zeigen – ihre Richtung auf dem Bildschirm springt sonst
        bright = lerp(DEPTH_DIM, 1.35, (z2 + 1) / 2) * ease(constrain((fr - 0.15) / 0.25, 0, 1));
      }
      bright *= max(0.15, dBright) * (1 + wild * WILD_BRIGHT) * lerp(1, CALM_LEVEL, calm) * depthB;
      let seg = width * STROKE_SIZE * (s.scale + s.f * 0.6) * size * fore * persp * max(0.3, dLen);

      // in der Ruhe setzen an manche Strahlen langsam weitere Striche an (wachsen)
      let sprout = s.sprout * calm;

      // in Ruhe: Arme Richtung Nachbar (weich nachgeführt)
      let w = 0, dir = 0, R = 0;
      if (s.reacher) {
        for (let r of reachOf[di]) {
          let dd = abs(wrapA(sAng - r.th));
          let ww = r.g * pow(max(0, 1 - dd / REACH_WIDTH), 1.5);
          if (ww > w) { w = ww; dir = wrapA(r.th - sAng); R = max(0, r.D * s.reach - seg * 0.5) / (CONNECT_SEG * width * 0.85) * r.g * (ww > 0.12 ? 1 : ww / 0.12); }
        }
      }
      s.sR = lerp(s.sR, R, 0.04);
      s.sW = lerp(s.sW, w, 0.04);
      s.sD = lerp(s.sD, dir, 0.04);

      let r0 = s.f * CORE_SIZE * width * size * fore * persp;
      let x = d.cx + cos(sAng) * r0, y = d.cy + sin(sAng) * r0;
      let a = sAng;
      let target = sAng + s.sD;
      let total = min(1 + max(sprout, s.sR), s.segs.length);
      for (let i = 0; i < ceil(total); i++) {
        let sg = s.segs[i];
        let frac = min(1, total - i);
        if (i > 0) a += sg.bend * (1 - s.sW * 0.7) + wrapA(target - a) * 0.6 * s.sW
          + wild * DANCE * 0.6 * wob(s.seed + i * 7, tt);
        // Strich 0 gehört zum Dandelion, die weiteren bilden die Verbindung
        let isLink = i > 0 && s.sW > 0.05;
        let len = (i === 0 ? seg : lerp(seg * 0.9, CONNECT_SEG * width, isLink ? s.sW : 0)) * frac;
        let b = i === 0 ? bright * lerp(1, CALM_DIM, calm) : bright * (isLink ? lerp(1, CONNECT_GLOW, s.sW) : 1);
        if (len < 2) break;
        let ex = x + cos(a) * len, ey = y + sin(a) * len;
        list.push(awayPair(x, y, ex, ey, sg.sprite, sg.flip, b));
        // Unruhe: ein flackernder Doppel-Strich daneben (wie ein verwackeltes, lautes Bild)
        if (i === 0 && ECHO > 0 && wild > 0.05) {
          let ea = a + wild * 0.45 * wob(s.seed + 41, tt * 1.4);
          let ek = max(0, wob(s.seed + 43, tt * 2.1));          // an/aus flackern
          if (ek > 0.05) {
            let el = len * (0.8 + 0.5 * ek);
            list.push(awayPair(x, y, x + cos(ea) * el, y + sin(ea) * el,
              s.segs[(i + 3) % s.segs.length].sprite, -sg.flip, b * wild * ECHO * ek * 1.5));
          }
        }
        if (sg.fork && frac > 0.2) {
          let fa = a + sg.fork;
          list.push(awayPair(x, y, x + cos(fa) * len * 0.65, y + sin(fa) * len * 0.65,
            s.segs[(i + 5) % s.segs.length].sprite, -sg.flip, b));
        }
        // der nächste Strich setzt kurz vor dem Ende an (wie beim Zeichnen)
        x += cos(a) * len * STROKE_END[sg.sprite] * 0.9;
        y += sin(a) * len * STROKE_END[sg.sprite] * 0.9;
      }
    }
  });

  drawStrokes(list);
  drawFireflies();
  drawCount = list.length;
  if (showDebug) drawDebug();
}

// Striche, die trotzdem in den Void ragen, werden dort ausgeblendet (nicht verschoben)
function awayPair(x, y, ex, ey, sprite, flip, bright) {
  let inside = voidInside((x + ex) / 2, (y + ey) / 2);
  return [[x, y], [ex, ey], sprite, flip, bright * (1 - inside)];
}

// Zeichnet eure Striche: jeder von Punkt A nach Punkt B.
// Nur der Teil des Bildes, wo der Strich wirklich ist (weniger leere Fläche = schneller).
function drawStrokes(list) {
  if (!atlas || atlas.width < 10) return;
  shrinkAtlas();
  if (BLACK_BG) blendMode(ADD);   // Überlagerungen werden heller → leuchtender Kern, Tiefe
  let k = atlasScale, ctx = drawingContext, pd = pixelDensity();
  let src = atlas.canvas || null;
  for (let [A, B, sprite, flip, bright] of list) {
    let dx = B[0] - A[0], dy = B[1] - A[1], len = sqrt(dx * dx + dy * dy);
    if (len < 2) continue;
    ctx.globalAlpha = min(1, BRIGHTNESS / 255 * bright);
    let h = len * (CELL_H / CELL_W);
    let sx = (sprite % ATLAS_COLS) * CELL_W, sy = floor(sprite / ATLAS_COLS) * CELL_H;
    let e = STROKE_END[sprite], y0 = STROKE_Y[sprite][0], y1 = STROKE_Y[sprite][1];
    if (src) {
      let c = dx / len * pd, si = dy / len * pd;
      ctx.setTransform(c, si, -si * flip, c * flip, A[0] * pd, A[1] * pd);
      ctx.drawImage(src, sx * k, (sy + y0) * k, CELL_W * e * k, (y1 - y0) * k,
        0, -h / 2 + h * y0 / CELL_H, len * e, h * (y1 - y0) / CELL_H);
    } else {
      push();
      translate(A[0], A[1]);
      rotate(atan2(dy, dx));
      scale(1, flip);
      image(atlas, 0, -h / 2, len, h, sx * k, sy * k, CELL_W * k, CELL_H * k);
      pop();
    }
  }
  ctx.setTransform(pd, 0, 0, pd, 0, 0);
  ctx.globalAlpha = 1;
  blendMode(BLEND);
}

// ---------- Glühwürmchen ----------
// kleines weiches Licht, einmal vorgezeichnet (reines Canvas, schnell)
function makeFireflies() {
  let col = BLACK_BG ? [240, 245, 200] : [40, 40, 40];
  let c = document.createElement('canvas');
  c.width = c.height = 32;
  let x = c.getContext('2d');
  let g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  let rgba = (a) => `rgba(${col[0]},${col[1]},${col[2]},${a})`;
  g.addColorStop(0, rgba(1));
  g.addColorStop(0.2, rgba(0.75));
  g.addColorStop(0.5, rgba(0.15));
  g.addColorStop(1, rgba(0));
  x.fillStyle = g;
  x.fillRect(0, 0, 32, 32);
  glow = c;
  flies = [];
  for (let i = 0; i < FIREFLIES; i++) flies.push({
    x: random(), y: random(), seed: random(1000),
    v: random(0.5, 1.4),                          // jedes ein bisschen anders schnell
    size: random(0.6, 1.4), dim: random(0.5, 1),  // kleine, schwache wirken weiter weg
    rate: random(FF_BLINK[0], FF_BLINK[1]), ph: random(TWO_PI),
  });
}

function drawFireflies() {
  if (!glow || !flies.length) return;
  let dt = DT;
  if (BLACK_BG) blendMode(ADD);
  // weit weg: gaaanz langsam, nah: schnell und hektisch (Richtung wechselt öfter)
  let speed = lerp(FF_SPEED, FF_SPEED_NEAR, wild);
  for (let f of flies) {
    f.t = (f.t || 0) + dt * lerp(0.035, 0.45, wild);   // wie schnell die Richtung wechselt
    let ang = noise(f.seed, f.t) * TWO_PI * 2;
    f.x += cos(ang) * speed * f.v * dt;
    f.y += sin(ang) * speed * f.v * dt * width / height;
    if (f.x < -0.02) f.x += 1.04; if (f.x > 1.02) f.x -= 1.04;
    if (f.y < -0.02) f.y += 1.04; if (f.y > 1.02) f.y -= 1.04;
    // Aufleuchten und Verblassen (nah schneller)
    f.ph += dt * f.rate * lerp(1, 4, wild);
    let tw = 0.5 + 0.5 * sin(f.ph);
    tw *= tw;
    let s = FF_SIZE * (width / 1000) * f.size * (0.8 + 0.4 * tw);
    let a = FF_BRIGHT * f.dim * (0.2 + 0.8 * tw);
    let fx = f.x * width, fy = f.y * height;
    pushAway(fx, fy);
    // kurze Leuchtspur, wenn sie schnell sind
    f.hist = f.hist || [];
    f.hist.unshift([pv.x, pv.y]);
    if (f.hist.length > FF_TRAIL + 1) f.hist.length = FF_TRAIL + 1;
    for (let k = f.hist.length - 1; k >= 0; k--) {
      let [hx, hy] = f.hist[k];
      if (k > 0 && (wild < 0.1 || dist(hx, hy, pv.x, pv.y) > width * 0.2)) continue;   // keine Spur über den Rand
      let fade = k === 0 ? 1 : wild * 0.5 * (1 - k / (FF_TRAIL + 1));
      let ss = s * (k === 0 ? 1 : 0.8);
      drawingContext.globalAlpha = a * fade;
      drawingContext.drawImage(glow, hx - ss, hy - ss, ss * 2, ss * 2);
    }
  }
  drawingContext.globalAlpha = 1;
  blendMode(BLEND);
}

// ---------- Void ----------
// Eine Halbellipse am unteren Rand: folgt der Person, von unten bis etwa zur Mitte.
// Nah: etwas breiter und höher. Weit weg: schmaler und kleiner.
const space = { x: 0, rx: 1, ry: 1 };
const pv = { x: 0, y: 0 };      // Ergebnis von pushAway()
let voidX = 0.5;

function updateSpace() {
  voidX = lerp(voidX, person.x, VOID_SMOOTH);
  let n = ease(person.near);
  let breath = 1 + (noise(7.7, T * 0.1) - 0.5) * 0.15;   // atmet ganz leicht
  space.x = voidX * width;
  space.rx = max(1, width * lerp(VOID_WIDTH_FAR, VOID_WIDTH_NEAR, n) / 2 * breath);
  space.ry = max(1, height * lerp(VOID_HEIGHT_FAR, VOID_HEIGHT_NEAR, n) * breath);
}

// Weiche 2D-Ausweichbewegung um den Void herum
function voidDisplacement(x, y, rad) {
  if (!VOID || space.rx < 3) return { x: 0, y: 0 };

  // Der Void wird um den Radius des Objekts vergrössert,
  // damit auch das ganze Dandelion genügend Abstand hält.
  let rx = space.rx + rad;
  let ry = space.ry + rad;

  let dx = x - space.x;
  let dy = height - y;

  let u = dx / rx;
  let v = dy / ry;
  let r = sqrt(u * u + v * v);

  // Ausserhalb des Void: langsam zur ursprünglichen Position zurückkehren.
  if (r >= 1.08) return { x: 0, y: 0 };

  // Einen Punkt knapp ausserhalb der Ellipse finden.
  // Die Richtung bleibt weich, damit Objekte nicht auf die andere Seite springen.
  let targetX, targetY;

  if (r < 0.001) {
    // Genau über der Mitte: über den oberen Rand des Void ausweichen.
    targetX = x;
    targetY = height - ry * 1.12;
  } else {
    let scale = 1.12 / r;
    targetX = space.x + dx * scale;
    targetY = height - dy * scale;
  }

  return {
    x: targetX - x,
    y: targetY - y
  };
}

// 0 = ausserhalb vom Void, bis 1 = tief drin (weicher Rand)
function voidInside(x, y) {
  if (!VOID || space.rx < 3) return 0;
  let u = (x - space.x) / space.rx, v = (height - y) / space.ry;
  let r = sqrt(u * u + v * v);
  return constrain((1.05 - r) / 0.25, 0, 1);
}

// für die Glühwürmchen: weicher Bogen um den Void herum
function pushAway(x, y) {
  let off = voidDisplacement(x, y, 4);
  pv.x = x + off.x;
  pv.y = y + off.y;
}

// Das Bild mit euren Strichen wird einmal verkleinert – auf dem Screen sind die
// Striche kleiner als im Scan, und kleine Bilder zeichnen viel schneller.
let atlasScale = 1;
function shrinkAtlas() {
  if (!atlas || atlas.width < 10 || atlasScale !== 1) return;
  atlasScale = ATLAS_SCALE;
  atlas.resize(round(atlas.width * atlasScale), round(atlas.height * atlasScale));
}

// ---------- Person ----------
function readPerson() {
  let px = poster.position.x, py = poster.position.y;
  if (abs(px - prevX) > 5 || abs(py - prevY) > 5) lastMove = millis();
  prevX = px;
  prevY = py;
  stillFor = millis() - lastMove;   // wie lange die Person schon still steht (ms) – für ein Easter Egg
  let camX = MIRROR_X ? 1 - poster.posNormal.x : poster.posNormal.x;
  person.x = lerp(person.x, camX, SMOOTHING);
  person.near = lerp(person.near, constrain(map(poster.posNormal.y, 0.15, 0.9, 0, 1), 0, 1), SMOOTHING * 0.7);
}

// ---------- Debug ----------
function drawDebug() {
  noFill(); stroke(255, 0, 0);
  ellipse(space.x, height, 2 * space.rx, 2 * space.ry);
  noStroke();
  fill(BLACK_BG ? 255 : 0);
  textSize(16);
  text(`x ${person.x.toFixed(2)}  nah ${person.near.toFixed(2)}  unruhe ${wild.toFixed(2)}  ruhe ${calm.toFixed(2)}  still ${(stillFor / 1000).toFixed(0)} s  ${nf(frameRate(), 2, 0)} fps  ${drawCount} Striche`, 20, 30);
}

function keyPressed() {
  if (key === 'd') showDebug = !showDebug;
  if (key === 's') saveCanvas('void', 'png');
}