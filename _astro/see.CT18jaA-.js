import{t as e}from"./geladen.61LI7-7P.js";var t=`/bergwall/_astro/held-hoch.0JZnPZik.webp`,n=`/bergwall/_astro/held-quer.C5Qs0Tfn.webp`,r=`/bergwall/_astro/ring-hoch.Bumaqau7.webp`,i=`/bergwall/_astro/ring-quer.WOArnb5M.webp`,a=`/bergwall/_astro/wand-1-00-hoch.KjSxEYF8.webp`,o=`/bergwall/_astro/wand-1-00-quer.D78HsRcj.webp`,s=`/bergwall/_astro/wand-1-01-hoch.CvqUFIzW.webp`,c=`/bergwall/_astro/wand-1-01-quer.BwQa76zH.webp`,l=`/bergwall/_astro/wand-1-10-hoch.CXmFoBkp.webp`,u=`/bergwall/_astro/wand-1-10-quer.BKNZRkLR.webp`,d=`/bergwall/_astro/wand-1-11-hoch.51R3Ii71.webp`,f=`/bergwall/_astro/wand-1-11-quer.n3PKPzoG.webp`,p=`/bergwall/_astro/wand-2-00-hoch.MgZSaP1B.webp`,m=`/bergwall/_astro/wand-2-00-quer.DSvdZMOt.webp`,h=`/bergwall/_astro/wand-2-01-hoch.CbJhyzyD.webp`,ee=`/bergwall/_astro/wand-2-01-quer.CFZgSBD8.webp`,te=`/bergwall/_astro/wand-2-10-hoch.CBFisic9.webp`,ne=`/bergwall/_astro/wand-2-10-quer.DJDMm9Ji.webp`,re=`/bergwall/_astro/wand-2-11-hoch.DAm0Edet.webp`,ie=`/bergwall/_astro/wand-2-11-quer.BY3bfQ7d.webp`,ae=`/bergwall/_astro/wand-3-00-hoch.wX1hOcQp.webp`,g=`/bergwall/_astro/wand-3-00-quer.D304Pnz7.webp`,_=`/bergwall/_astro/wand-3-01-hoch.D-WazqnN.webp`,oe=`/bergwall/_astro/wand-3-01-quer.YbmxV74M.webp`,se=`/bergwall/_astro/wand-3-10-hoch.vfqsHDLE.webp`,ce=`/bergwall/_astro/wand-3-10-quer.DGAfFoHc.webp`,le=`/bergwall/_astro/wand-3-11-hoch.DuJkmsrg.webp`,ue=`/bergwall/_astro/wand-3-11-quer.x9jC8sWg.webp`,de=`/bergwall/_astro/wand-4-00-hoch.CUeu_wXU.webp`,fe=`/bergwall/_astro/wand-4-00-quer.BVBbib4V.webp`,pe=`/bergwall/_astro/wand-4-01-hoch.CJXr2lLG.webp`,me=`/bergwall/_astro/wand-4-01-quer.wEpdGT2I.webp`,he=`/bergwall/_astro/wand-4-10-hoch.BlROybby.webp`,ge=`/bergwall/_astro/wand-4-10-quer.Bs54cbhV.webp`,_e=`/bergwall/_astro/wand-4-11-hoch.DVX8GBkb.webp`,ve=`/bergwall/_astro/wand-4-11-quer.C_prMn_S.webp`,ye=`/bergwall/_astro/wand-5-00-hoch.CMaYp9rS.webp`,be=`/bergwall/_astro/wand-5-00-quer.CqrfXkMD.webp`,xe=`/bergwall/_astro/wand-5-01-hoch.BH5OTRlX.webp`,Se=`/bergwall/_astro/wand-5-01-quer.Dmg3cLt5.webp`,Ce=`/bergwall/_astro/wand-5-10-hoch.DHp9hNT1.webp`,we=`/bergwall/_astro/wand-5-10-quer.ClqI4_O6.webp`,Te=`/bergwall/_astro/wand-5-11-hoch.PTCOkrvv.webp`,Ee=`/bergwall/_astro/wand-5-11-quer.p0mDRFoL.webp`,De=`/bergwall/_astro/wand-6-00-hoch.BjBN98wi.webp`,Oe=`/bergwall/_astro/wand-6-00-quer.C2Bm_ahK.webp`,v=`/bergwall/_astro/wand-6-01-hoch.CLQhQ-Yw.webp`,y=`/bergwall/_astro/wand-6-01-quer.L9mnDkll.webp`,b=`/bergwall/_astro/wand-6-10-hoch.BP6hfrPQ.webp`,x=`/bergwall/_astro/wand-6-10-quer.DLLgJZxv.webp`,S=`/bergwall/_astro/wand-6-11-hoch.KnFwv2jF.webp`,C=`/bergwall/_astro/wand-6-11-quer.B1YIPD8Y.webp`,w=[[-2.6,-20.4],[-16.8,-6.2],[-16.4,11],[.6,20.4],[16.4,10.8],[16.2,-11.2]],T=5.8,ke=[8,13,18,16.4,11.4,7.4],Ae=[[5.3,5.9,8],[8.2,9.4,12.3],[13,17,14.5],[13.9,14.7,12.3],[11,9.8,7],[6.9,5.2,5.6]],E=[6,1,5,2,4,3],D=-.35,je=3*2**18,O=1024,Me=[2560,1290],Ne=(()=>{let e=w.map(([e,t],n)=>{let[r,i]=w[(n+1)%6],a=Math.hypot(r-e,i-t);return[(i-t)/-a,(r-e)/a]}).map(([e,t],n)=>e*w[n][0]+t*w[n][1]>0?[e,t]:[-e,-t]),t=w.map(([t,n],r)=>{let[i,a]=e[(r+5)%6],[o,s]=e[r],c=i+o,l=a+s,u=c*o+l*s;return[t+c/u*T,n+l/u*T]});return w.map((e,n)=>[e,w[(n+1)%6],t[(n+1)%6],t[n]])})(),Pe=`#version 300 es
in vec2 p; out vec2 uv; void main() { uv = vec2(p.x, 1. - p.y); gl_Position = vec4(p * 2. - 1., 0., 1.); }`,Fe=`#version 300 es
precision highp float; in vec2 uv; out vec4 aus; uniform sampler2D karte; uniform float davor;
void main() { float h = texture(karte, vec2(uv.x, 1. - uv.y)).r, da = smoothstep(.05, .085, h); aus = vec4(da, da * davor, h, 1.); }`,Ie=`#version 300 es
precision highp float;
in vec2 uv; out vec4 aus;
uniform sampler2D alt, zweit, neu, wand, karte, stand, koerner;
uniform float mischung, hoch, wucht, zeit, kraft, held, hatWand, hinterHaus, krone, weite;
uniform mat3 boden;            /* Bild nach Wasserfläche */
uniform vec4 mx, my, mw;       /* Welt nach Bild, zeilenweise */
uniform vec3 groesser;         /* um so viele Stufen ist jedes Bild (alt, zweit, neu) größer als der Bezug */
uniform float breit;           /* Bildpunkte des Bezugs in der Breite */
uniform vec4 fenster;          /* Ausschnitt des Bildes: links, oben, Breite, Höhe */
uniform vec2 ecke[4];          /* Fuß der Wand auf der Wasserfläche, die ersten beiden innen */
uniform vec3 kamm;             /* Höhe ihrer Krone am Anfang, in der Mitte und am Ende */

float wuerfel(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rausch(vec2 p) { vec2 f = fract(p); return textureLod(koerner, (floor(p) + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float wolke(vec2 p) { return rausch(p) * .55 + rausch(p * 2.03 + 17.) * .28 + rausch(p * 4.1 + 5.) * .17; }
float hell(vec3 c) { return dot(c, vec3(.299, .587, .114)); }

/* Bildstufe fest vorgeben: In einer Verzweigung kennt die Grafikkarte die Nachbarpunkte nicht und griffe an jeder Kante daneben */
vec2 gx, gy;
vec3 foto(sampler2D b, vec2 q) { return textureGrad(b, q, gx, gy).rgb; }

vec2 ins(vec3 p) { vec4 q = vec4(p, 1.); return vec2(dot(mx, q), dot(my, q)) / dot(mw, q); }

/* Windsee: Wellenzüge aus vielen Richtungen, jeder mit der Geschwindigkeit, die seine Länge in tiefem Wasser hat, in
   wandernden Gruppen. Was feiner ist als zwei Bildpunkte, entfällt. xy = Neigung, z = Höhe, w = Kämme */
vec4 welle(vec2 p, float t, float fein) {
  vec4 s = vec4(0.); float l = 7.5; vec2 q = p + 2.2 * vec2(rausch(p * .13 + t * .04), rausch(p * .13 + 40. - t * .04));
  for (int i = 0; i < 10; i++) {
    float n = float(i), w = 5.24 + (fract(n * .618 + .13) - .5) * mix(2.6, 1.3, n / 9.), k = 6.2832 / l; vec2 r = vec2(cos(w), sin(w));
    float da = smoothstep(3., 9., l / fein), gruppe = da > 0. ? da * smoothstep(.25, .75, rausch(p * (.35 / l) * vec2(1.4, 1.) - r * t * .11 + n * 7.3)) : 0.;
    if (gruppe > 0.) { float ph = dot(q, r) * k - sqrt(9.81 * k) * t + n * 1.7, h = .013 * l * gruppe; s.xy += r * cos(ph) * h * k; s.z += sin(ph) * h; s.w += pow(.5 + .5 * sin(ph), 5.) * gruppe * .16; }
    l *= .74;
  }
  return s;
}

/* Abstand zum Fuß der Wand in Metern, innen negativ */
float zumFuss(vec2 p) {
  float d = 1e6, seite = 1.;
  for (int i = 0, j = 3; i < 4; j = i, i++) {
    vec2 e = ecke[j] - ecke[i], w = p - ecke[i], b = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.); d = min(d, dot(b, b));
    bvec3 k = bvec3(p.y >= ecke[i].y, p.y < ecke[j].y, e.x * w.y > e.y * w.x); if (all(k) || all(not(k))) seite = -seite;
  }
  return seite * sqrt(d);
}

/* Gischt aus dem neuen Bild: nur was dort heller ist und kühl, also kein Licht der Wand */
vec3 dazu(vec3 c, vec3 n, float m) { return mix(c, max(c, n), m * (1. - smoothstep(-.03, .04, n.r - n.b))); }

/* Stehendes Bild: bei Bedarf liegt ein zweites darüber */
vec3 ruhe(vec2 q) { vec3 c = foto(alt, q); return mischung > 0. ? mix(c, foto(zweit, q), mischung) : c; }
vec3 ruheWeich(vec2 q, float stufe) { vec3 c = textureLod(alt, q, stufe + groesser.x).rgb; return mischung > 0. ? mix(c, textureLod(zweit, q, stufe + groesser.y).rgb, mischung) : c; }
vec3 neuWeich(vec2 q, float stufe) { return textureLod(neu, q, stufe + groesser.z).rgb; }
/* Das Umfeld geht mit der steigenden Wand in das neue Bild über, sonst sprängen Dunst und Brandung, sobald sie steht */
vec3 umfeld(vec2 q, float stufe, float mit) { vec3 c = ruheWeich(q, stufe); return mit > 0. ? mix(c, neuWeich(q, stufe), mit) : c; }

/* Brandung: Was im Bild weiß ist, atmet und schiebt sich am Fels auf und ab. Gischt, die an Fels und Haus hochsteht, steigt und fällt */
float schaumig(vec3 c, vec3 ringsum) { return smoothstep(.08, .22, hell(c) - hell(ringsum)) * (1. - smoothstep(.0, .06, c.r - c.b)); }
vec3 brandung(vec3 c, vec2 q, vec2 ort, vec3 ringsum, float spray) {
  float weiss = smoothstep(.05, .2, hell(c) - hell(ringsum)) * (1. - smoothstep(.12, .3, c.r - c.b + .06));
  float zieht = wolke(ort * .9 + vec2(zeit * .22, -zeit * .35)), schlag = .5 + .5 * sin(zeit * .95 + wolke(ort * .12) * 9.);
  c *= 1. + weiss * min(zieht - .5, .5 * (1. - smoothstep(.45, .8, hell(c)))) * 1.1 * mix(.6, 1.2, schlag) * kraft;
  if (spray > 0.) {      /* Wo sie fällt, scheint das kühle Umfeld durch. Bloß abgedunkelt stünden graue Löcher in ihr. Das Muster liegt schräg, sonst wären es Kästchen */
    float steigt = wolke(vec2(q.x * 95. + q.y * 27. + zeit * .25, q.y * 48. - q.x * 41. + zeit * 1.15)), weg = spray * kraft * clamp((1.15 - schlag) * .55 * smoothstep(.75, .25, steigt) + (.5 - steigt) * .5, -.12, .62);
    c = weg > 0. ? mix(c, min(c, ringsum), weg) : c * (1. - weg);
  }
  return c;
}

/* Neben Steg, Haus und Fels greift die Verschiebung sonst in deren Kante und zieht sie mit. An den Wänden weich, sonst steht dort eine Naht in der Gischt */
vec2 nurWasser(vec2 q, vec2 z) { return mix(q, z, smoothstep(.45, .95, textureLod(karte, z, 0.).r) * smoothstep(.45, .02, textureLod(stand, z, 3.).r)); }

/* Wohin ein Abzug zieht: jedes Mal ein wenig anders, damit sich keine Brandung wiederholt */
vec2 zug(float a, float nr, vec2 wind) { float x = wuerfel(vec2(nr, 3.7)) - .5, y = wuerfel(vec2(nr, 8.1)) - .5; return wind * (1. + x * .8) * (a - .5) + vec2(-wind.y, wind.x) * y * (.35 + a * .5); }

/* Wasser: Das Bild der See liegt wie ein Tuch auf der Fläche und wird von den Wellen verschoben. Damit es zieht statt
   zu wackeln, laufen zwei versetzte Abzüge mit dem Wind und lösen einander ab. */
vec3 wasser(vec2 q, vec2 ort, float rau, float fein, float menge, float brand, vec2 vom, float los) {
  float t = zeit, kraft = kraft * los; vec4 w = welle(ort, t, fein);
  vec2 wind = vec2(.5, -.866) * .62 * rau * kraft;
  vec3 versatz = vec3(-w.xy * mix(.16, .34, rau), w.z * mix(.25, .8, rau)) * kraft;
  /* Jede Gegend löst zu ihrer eigenen Zeit und rasch ab, sonst atmet die ganze See im Takt und Schaumflocken stehen doppelt da */
  float T = 4.6, x = t / T + .16 * sin(t * .41 + rausch(ort * .09) * 7.) + rausch(ort * .05 + 9.) * 1.6, a = fract(x), b = fract(x + .5), ga = smoothstep(.36, .64, 1. - abs(2. * a - 1.));
  vec2 qa = ins(vec3(ort - zug(a, floor(x), wind * T), ${D}) - versatz), qb = ins(vec3(ort - zug(b, floor(x + .5) + 57., wind * T), ${D}) - versatz);
  /* Spiegelbilder gehen mit der Neigung, nicht mit der Entfernung */
  vec2 spiegel = vec2(w.x, w.y * 1.6) * mix(.0045, .0016, rau) * mix(1., 2.2, held) * kraft;
  qa = nurWasser(q, qa + spiegel); qb = nurWasser(q, qb + spiegel);
  vec3 ca = ruhe(qa), cb = ruhe(qb);
  if (menge + brand > 0.) {
    vec2 ra = qa + vom, rb = qb + vom; ra = mix(ra, q + vom, smoothstep(.05, .085, textureLod(wand, ra, 0.).r)); rb = mix(rb, q + vom, smoothstep(.05, .085, textureLod(wand, rb, 0.).r));      /* den Rand der neuen Wand nicht mitziehen */
    vec3 na = foto(neu, ra), nb = foto(neu, rb); ca = mix(dazu(ca, na, brand), na, menge); cb = mix(dazu(cb, nb, brand), nb, menge);
  }
  vec3 c = mix(cb, ca, ga);
  /* Beim Überblenden geht Zeichnung verloren, sie kommt gegenüber dem weichen Grund zurück */
  vec3 grund = mix(ruheWeich(q, 4.), menge > 0. ? neuWeich(q + vom, 4.) : vec3(0.), menge);
  c = grund + (c - grund) * (1. + .55 * (1. - abs(2. * ga - 1.)) * rau * kraft);
  /* Hänge zur hellen Seite des Himmels leuchten, abgewandte werden dunkler; Kämme blitzen */
  float hang = w.x * .45 - w.y * .9, luft = 1. - smoothstep(.32, .72, hell(c));      /* Gischt ist schon hell, mehr Licht brennt sie aus */
  c *= 1. + clamp(hang, -.6, .8 * luft) * mix(.35, .72, rau) * kraft;
  c += c * smoothstep(.20, .50, w.w) * .30 * rau * kraft * luft;
  return c;
}

void main() {
  vec2 q = fenster.xy + uv * fenster.zw; gx = dFdx(q); gy = dFdy(q);
  vec4 k = textureLod(karte, q, 0.); vec3 st = textureLod(stand, q, 0.).rgb;
  float frei = smoothstep(.35, .65, k.r), see = frei * (1. - st.r);
  /* Zu den Wänden hin kommt die Bewegung weich zur Ruhe. Bräche sie an deren Umriss ab, stünde dort eine Kante in der Gischt */
  float nah = textureLod(stand, q, 4.).r; if (hatWand > .5) nah = max(nah, smoothstep(.0, .09, textureLod(wand, q, 4.).r) * smoothstep(.85, 1., hoch));
  float los = 1. - smoothstep(.0, .5, nah);
  vec3 o = boden * vec3(q, 1.); vec2 ort = o.xy / o.z; float w0 = dot(mw, vec4(ort, ${D}, 1.));
  float fein = max(length(dFdx(ort)), length(dFdy(ort))); if (held > .5) see *= w0 < 0. ? 0. : smoothstep(850., 380., w0);      /* zum Horizont hin läuft die Bewegung aus */
  float rau = clamp(k.b * 1.15, 0., 1.) * (held > .5 ? .55 : 1.);

  /* 1 · Die Wand: Welcher Punkt des Felsens steht gerade hier? */
  float fels = 0., tief = (1. - hoch) * krone, hier = 0., unter = 0., platz = 0., saum = 0., loch = 0., hq = 0., ring = 0., brand = 0., koch = 0.; vec2 s = q, vom = vec2(0.); vec3 stein = vec3(0.);
  if (hatWand > .5) {
    vec2 auf = (vec2(mx.z, my.z) - q * mw.z) / weite; s = q + auf * tief;
    s.y -= hinterHaus * .0045 * (1. - smoothstep(.5, .88, textureLod(karte, s, 0.).r));      /* an der Dachkante Wand statt Dach greifen */
    /* Am Umriss fällt die Höhenkarte auf null: Dort zählt die Höhe daneben, sonst stünde die Krone als Wasserlinie da */
    vec2 dx = vec2(.0018, 0.), dy = vec2(0., .0036); float h = textureLod(wand, s, 0.).r; float hm = max(max(h, textureLod(wand, s + dy, 0.).r), max(textureLod(wand, s + dx, 0.).r, textureLod(wand, s - dx, 0.).r)); hier = (hm - .1) * 20.;
    float da = smoothstep(.072, .094, hm) * smoothstep(.45, .75, h / max(hm, .06)), oben = smoothstep(tief - .05, tief + .42, hier + rausch(q * vec2(230., 130.)) * .4 - .2); hq = textureLod(wand, q, 0.).r;
    fels = da * oben * (1. - max(st.g, hinterHaus * (1. - smoothstep(.12, .36, k.r))));      /* bis an die Dachkante, sonst bliebe deren dunkler Rand gegen das Wasser stehen */
    /* Wo der Fels noch unter Wasser liegt, aber schon sein Fuß stehen wird, zeigt das neue Bild Fels: Dort gilt das Wasser davor */
    platz = smoothstep(.072, .094, hq); vec2 davor = q + 2. * dy; float hoehe = (max(hq, textureLod(wand, davor, 0.).r) - .1) * 20., fuss = smoothstep(3., 1.2, hoehe) * textureLod(karte, davor, 0.).r * (1. - textureLod(stand, davor, 0.).r);
    /* Über der Krone zeigt das neue Bild schon ihre weiche Kante, auch einen Bildpunkt neben der Karte */
    saum = max(platz, smoothstep(.03, .06, max(textureLod(wand, q + dy, 0.).r, max(textureLod(wand, q + dx, 0.).r, textureLod(wand, q - dx, 0.).r))) * smoothstep(3., 7., hoehe) * (1. - st.r));
    unter = platz * max(da * (1. - oben), (1. - da) * fuss); loch = platz * smoothstep(3., 1.2, hoehe) * (1. - unter) * (1. - fels); vom = -auf * (max(hq - .1, 0.) * 20. + .4) * unter;
    /* Aufgewühlt ist das Wasser rund um den Fuß, soweit die Krone dort schon durch ist */
    if (hoch > 0. && hoch < 1.) {
      vec2 lang = ecke[1] - ecke[0]; float u = clamp(dot(ort - ecke[0], lang) / dot(lang, lang), 0., 1.), kr = kamm.x * (1. - u) * (1. - 2. * u) + kamm.y * 4. * u * (1. - u) + kamm.z * u * (2. * u - 1.);
      koch = wolke(ort * .62 + vec2(zeit * .10, zeit * .24)); float weg = zumFuss(ort);
      ring = smoothstep(-1.6, 1.4, kr - tief + (koch - .5) * 2.4) * smoothstep(mix(2.2, 4.4, wucht), -.4, weg + (koch - .5) * 3.);
      brand = ring * smoothstep(-.1, 1.4, weg) * smoothstep(.05, .0, textureLod(wand, q, 4.2).r) * smoothstep(.0, .3, hoch);      /* vor dem Fuß liegt die gerechnete Brandung des neuen Bildes schon richtig */
    }
  }

  /* 2 · Das Umfeld: Spiegelung, Dunst und Licht des neuen Bildes kommen mit der Wand; wo sie erst hinwächst, bleibt das alte Bild */
  float rand = hatWand > .5 ? smoothstep(.0, .15, textureLod(wand, q, 5.6).r * .4 + textureLod(wand, q, 6.9).r * .6) * (1. - smoothstep(.9, 1., hoch)) : 0.;      /* weich um die Wand herum, sonst zeichnet sich ihr Umriss vorab im Nebel ab */
  float mit = hatWand > .5 ? smoothstep(.25, 1., hoch) * (1. - max(saum * (1. - unter), rand)) : 0.;
  /* Was sich vom Foto darunter nicht unterscheidet, bleibt durchsichtig: Haus und Fels stehen dort in voller Schärfe */
  /* Gischt, die am Fuß von Fels und Haus hochsteht: dort lebt auch das Foto mit */
  float stehtHoch = nah < .1 && frei > .996 ? 0. : max(smoothstep(.1, .6, nah) * smoothstep(5., 1.5, (st.b - .1) * 20.), (1. - frei) * smoothstep(.06, .35, textureLod(karte, q, 5.1).r)), spray = 0.;
  if (stehtHoch > 0. && held < .5) spray = stehtHoch * schaumig(umfeld(q, 2., mit), umfeld(q, 5.5, mit));
  float deckt = max(max(max(see, spray), fels), max(hatWand > .5 ? smoothstep(.02, .1, hoch) * smoothstep(1., .96, hoch) : 0., mischung > 0. ? 1. : 0.));
  if (deckt < .004) { aus = vec4(0.); return; }
  vec3 c = see > .004 ? wasser(q, ort, rau, fein, mit, brand, vom, los) : vec3(0.);
  if (see < .996) { vec3 fest = ruhe(q); if (mit > 0.) fest = mix(fest, foto(neu, q), mit); c = mix(fest, c, see); }

  /* 3 · Brandung */
  if (held < .5 || see > .5) c = brandung(c, q, ort, umfeld(q, 4.5, mit), spray);

  /* 4 · Die Wand selbst: nass, solange sie steigt, ihr Licht geht erst an, wenn sie steht */
  if (fels > 0.) {
    stein = foto(neu, s);
    float warm = smoothstep(.02, .16, stein.r - stein.b) * smoothstep(.055, .085, textureLod(wand, s - vec2(0., .0036), 0.).r), licht = smoothstep(.70, 1., hoch), rel = clamp(hier / krone, 0., 1.);
    float an = smoothstep(0., .45, licht * 1.5 - rel);
    float korn = hell(stein) / max(.05, hell(neuWeich(s, 4.)));
    vec3 dunkel = vec3(.30, .318, .335) * clamp(korn, .55, 1.35) * mix(.78, 1.05, rel);
    stein = mix(stein, mix(dunkel, stein, an), warm);
    float raus = hier - tief, nass = (1. - smoothstep(.0, 3.4, raus)) * smoothstep(1., .82, hoch);
    float rinnsal = rausch(vec2(s.x * breit * .10, hier * .55 + zeit * 1.4)) * rausch(vec2(s.x * breit * .031, hier * .2 + zeit * .7));
    stein *= 1. - .42 * nass; stein += vec3(.42, .50, .58) * smoothstep(.30, .62, rinnsal) * nass * .17 * (.35 + .65 * wucht);
    c = mix(c, stein, fels);
  }

  /* 5 · Wo sie das Wasser durchstößt, schäumt es: weich, mit Zeichnung, und nach außen lösen sich die Flocken auf */
  if (ring > 0. || fels > 0.) {
    float gischt = smoothstep(0., .06, hoch) * smoothstep(1., .84, hoch) * (.30 + .70 * wucht), klein = 1. - smoothstep(.12, .34, fein);
    float flocke = mix(.5, wolke(ort * 1.5 - vec2(zeit * .45, zeit * .2)), klein), netz = 1. - abs(2. * rausch(ort * 2.3 + koch * 3. + vec2(0., zeit * .5)) - 1.), dichte = koch * .45 + flocke * .4 + netz * .22 * klein;
    vec3 ton = mix(vec3(.24, .30, .36), vec3(.66, .73, .79), smoothstep(.30, .85, flocke * .7 + ring * .22 + netz * .16 * klein));
    c = mix(c, max(c, ton), smoothstep(1.02 - ring * .78, 1.62 - ring * .78, dichte) * ring * gischt * see * (1. - fels) * (1. - st.g));
    if (fels > 0.) {                             /* Sprühwasser steigt an ihr hoch und fällt zurück */
      float raus = hier - tief, stoss = rausch(vec2(q.x * 46., zeit * .9)) * .55 + wolke(vec2(q.x * 210., q.y * 66. + zeit * 2.2)) * .45, hoehe = clamp(1. - raus / ((.4 + 2.2 * wucht) * (.3 + 1.2 * stoss)), 0., 1.);
      c = mix(c, max(c, mix(vec3(.30, .36, .42), vec3(.66, .73, .79), stoss * hoehe + .1)), fels * hoehe * hoehe * smoothstep(.15, .75, stoss) * gischt * .85);
      c = dazu(c, foto(neu, q), fels * platz * smoothstep(3.2, .4, (hq - .1) * 20.) * smoothstep(.10, .30, hell(foto(neu, q))) * smoothstep(.2, .85, hoch));
    }
  }
  if (hatWand > .5 && hoch > .92) {
    /* Auf den letzten Zentimetern geht alles Feste in das fertige Bild über, mit seiner Gischt, direkt über der Dachkante schon etwas früher */
    float dach = hinterHaus * (1. - smoothstep(.70, .88, textureLod(karte, q, 2.6).r)) * smoothstep(.05, .1, max(hq, textureLod(wand, q - vec2(0., .008), 0.).r)) * smoothstep(.92, .975, hoch);
    float fertig = max(max(dach, loch * smoothstep(.92, .96, hoch)), max(smoothstep(.05, .085, hq), 1. - see) * smoothstep(.978, .999, hoch));
    if (fertig > 0.) c = mix(c, brandung(foto(neu, q), q, ort, neuWeich(q, 4.5), smoothstep(.05, .085, hq) * smoothstep(5., 1.5, (hq - .1) * 20.) * schaumig(neuWeich(q, 2.), neuWeich(q, 5.5))), fertig);
  }

  /* 6 · Dunst zieht über die See, stärker, wo das Bild schon Nebel hat */
  float n = wolke(q * vec2(3.2, 5.5) + vec2(-zeit * .018, zeit * .006)) - .5, dicht = smoothstep(.10, .42, hell(umfeld(q, 6., mit)));
  c += vec3(.34, .40, .47) * n * dicht * .16 * kraft * (1. - fels * .5) * (held > .5 ? .6 : 1.);

  c += (wuerfel(gl_FragCoord.xy + fract(zeit) * 61.) - .5) / 255.;      /* gegen Streifen in den dunklen Verläufen */
  aus = vec4(c, 1.) * deckt;
}`,Le=e=>{let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=o*s-i*l,f=i*c-a*s,p=t*u+n*d+r*f;return[u,r*c-n*l,n*o-r*a,d,t*l-r*s,r*i-t*o,f,n*s-t*c,t*a-n*i].map(e=>e/p)},k=class{leinwand;gl;held;texturen=new Map;bild;maske;nebenher;koerner;standFuer=`\0`;stand;kamera=[];bodenM=[];constructor(e){this.held=e,this.leinwand=document.createElement(`canvas`);let t=this.leinwand.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0,preserveDrawingBuffer:!1});if(!t)throw Error(`kein WebGL 2`);this.gl=t,this.nebenher=t.getExtension(`KHR_parallel_shader_compile`),this.bild=this.programm(Ie,`alt.zweit.neu.wand.karte.stand.mischung.hoch.wucht.zeit.held.hatWand.hinterHaus.krone.weite.boden.mx.my.mw.groesser.breit.fenster.koerner.kraft.ecke.kamm`.split(`.`)),this.maske=this.programm(Fe,[`karte`,`davor`]);let n=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.pixelStorei(t.UNPACK_ALIGNMENT,1);let r=new Uint8Array(65536);for(let e=0,t=9241;e<r.length;e++)t=Math.imul(t,0x41c64e6d)+12345&0x7fffffff,r[e]=t>>16;this.koerner=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.koerner),t.texImage2D(t.TEXTURE_2D,0,t.R8,256,256,0,t.RED,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR);let i=t.createTexture(),a=t.createFramebuffer();t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,O,O,0,t.RGBA,t.UNSIGNED_BYTE,null),t.generateMipmap(t.TEXTURE_2D),this.weich(),t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),this.stand={t:i,f:a}}programm(e,t){let n=this.gl,r=n.createProgram();for(let[t,i]of[[n.VERTEX_SHADER,Pe],[n.FRAGMENT_SHADER,e]]){let e=n.createShader(t);n.shaderSource(e,i),n.compileShader(e),n.attachShader(r,e)}return n.bindAttribLocation(r,0,`p`),n.linkProgram(r),{p:r,namen:t,u:{},fertig:!1}}bereit(){let e=this.gl;for(let t of[this.bild,this.maske])if(!t.fertig){if(e.isContextLost()||this.nebenher&&!e.getProgramParameter(t.p,this.nebenher.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(t.p,e.LINK_STATUS))throw Error(`Schattierer: `+(e.getProgramInfoLog(t.p)??``));t.u=Object.fromEntries(t.namen.map(n=>[n,e.getUniformLocation(t.p,n)])),t.fertig=!0}return!0}waerme(){if(!this.bereit())return!1;let e=this.gl;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.koerner);for(let[{p:t},n]of[[this.maske,this.stand.f],[this.bild,null]])e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,1,1),e.useProgram(t),n&&(e.enable(e.BLEND),e.blendEquation(e.MAX)),e.drawArrays(e.TRIANGLE_STRIP,0,4),n&&(e.disable(e.BLEND),e.blendEquation(e.FUNC_ADD));return!0}weich(){let e=this.gl;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR)}stelleKamera(e){this.kamera=e,this.bodenM=Le([0,1,2].flatMap(t=>[e[t*4],e[t*4+1],e[t*4+2]*D+e[t*4+3]]))}hat(e){return this.texturen.has(e)}async lade(e,{breite:t,hoehe:n,punkte:r},i){let a=this.gl,o=Math.max(1,Math.floor(je/t)),s=r.length/t/n,c=null;for(let e=0;e<n;e+=o){if(!await i()){a.deleteTexture(c);return}c??=a.createTexture(),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,c),e||(a.texStorage2D(a.TEXTURE_2D,1+Math.floor(Math.log2(Math.max(t,n))),s===1?a.R8:a.RGBA8,t,n),this.weich()),a.texSubImage2D(a.TEXTURE_2D,0,0,e,t,Math.min(o,n-e),s===1?a.RED:a.RGBA,a.UNSIGNED_BYTE,r,e*t*s),a.flush()}n>o&&!await i()?a.deleteTexture(c):(a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,c),a.generateMipmap(a.TEXTURE_2D),a.flush(),this.vergiss(e),this.texturen.set(e,{t:c,b:t,h:n}))}async miss(e){let t=this.gl,{port1:n,port2:r}=new MessageChannel,i={t:this.koerner,b:256,h:256},a=this.texturen.get(`karte`),o=1/0;for(let s=0;s<7&&o>e;s++){let e=s?2048:1;this.groesse(e,e),this.texturen.set(`probe`,i).set(`karte`,i),this.zeichne({alt:`probe`,neu:`probe`,wand:3,karte:`probe`,hoch:.5,wucht:.6},7),this.texturen.delete(`probe`),a?this.texturen.set(`karte`,a):this.texturen.delete(`karte`);let c=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),l=performance.now(),u=s?40:1500;t.flush();let d=0;for(;d<u&&!t.isContextLost()&&t.getSyncParameter(c,t.SYNC_STATUS)!==t.SIGNALED;)await new Promise(e=>{s?(n.onmessage=e,r.postMessage(0)):setTimeout(e,8)}),d=performance.now()-l;if(t.deleteSync(c),t.isContextLost())throw Error(`Grafik verloren`);if(s&&(o=Math.min(o,d/4.194304)),d>=u)break}return n.close(),o}vergiss(e){let t=this.texturen.get(e);t&&this.gl.deleteTexture(t.t),this.texturen.delete(e)}leere(){for(let e of[...this.texturen.keys()])this.vergiss(e);this.standFuer=`\0`}groesse(e,t){(this.leinwand.width!==e||this.leinwand.height!==t)&&(this.leinwand.width=e,this.leinwand.height=t)}binde(e,t,n){let r=this.gl,i=t===void 0?void 0:this.texturen.get(t);return r.activeTexture(r.TEXTURE0+e),i&&r.bindTexture(r.TEXTURE_2D,i.t),r.uniform1i(n,e),i}stelleStand(e){let t=e.stehen??[],n=e.wand?E.indexOf(e.wand):-1,r=t.map(([,e])=>e).join()+`|`+n;if(r===this.standFuer||!t.every(([,e])=>this.texturen.has(e)))return;let i=this.gl,{p:a,u:o}=this.maske;i.bindFramebuffer(i.FRAMEBUFFER,this.stand.f),i.viewport(0,0,O,O),i.clearColor(0,0,0,1),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(a),i.enable(i.BLEND),i.blendEquation(i.MAX);for(let[e,r]of t)this.binde(0,r,o.karte),i.uniform1f(o.davor,+(E.indexOf(e)<n)),i.drawArrays(i.TRIANGLE_STRIP,0,4);i.disable(i.BLEND),i.blendEquation(i.FUNC_ADD),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindTexture(i.TEXTURE_2D,this.stand.t),i.generateMipmap(i.TEXTURE_2D),this.standFuer=r}zeichne(e,t,n=1,r=[0,0,1,1]){if(!this.bereit())return!1;let i=this.gl,{p:a,u:o}=this.bild,s=`karte`,c=this.kamera,l=!!(e.neu&&e.wand&&e.karte&&e.hoch&&this.texturen.has(e.neu)&&this.texturen.has(e.karte));if(!this.texturen.has(e.alt)||!this.texturen.has(s)||!c.length||i.isContextLost())return!1;this.stelleStand(e),i.viewport(0,0,this.leinwand.width,this.leinwand.height),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(a);let u=[e.alt,e.zweit&&this.texturen.has(e.zweit)?e.zweit:e.alt,l?e.neu:e.alt].map((e,t)=>this.binde(t,e,[o.alt,o.zweit,o.neu][t])),d=Me[u[0].b>u[0].h?0:1];this.binde(3,l?e.karte:s,o.wand),this.binde(4,s,o.karte),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,this.stand.t),i.uniform1i(o.stand,5),i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,this.koerner),i.uniform1i(o.koerner,6);let f=l?e.wand:0,p=Ne[Math.max(0,f-1)],m=(p[0][0]+p[1][0])/2,h=(p[0][1]+p[1][1])/2;return i.uniform1f(o.mischung,e.zweit&&this.texturen.has(e.zweit)?e.mischung??0:0),i.uniform1f(o.hoch,l?e.hoch:0),i.uniform1f(o.wucht,e.wucht??0),i.uniform1f(o.zeit,t),i.uniform1f(o.kraft,n),i.uniform1f(o.held,+!!this.held),i.uniform1f(o.hatWand,+!!f),i.uniform1f(o.hinterHaus,f===1||f===6?0:1),i.uniform1f(o.krone,f?ke[f-1]:1),i.uniform1f(o.weite,c[8]*m+c[9]*h+c[11]),i.uniform2fv(o.ecke,p.flat()),i.uniform3fv(o.kamm,Ae[Math.max(0,f-1)]),i.uniformMatrix3fv(o.boden,!0,this.bodenM),i.uniform4f(o.mx,c[0],c[1],c[2],c[3]),i.uniform4f(o.my,c[4],c[5],c[6],c[7]),i.uniform4f(o.mw,c[8],c[9],c[10],c[11]),i.uniform3fv(o.groesser,u.map(({b:e})=>Math.log2(e/d))),i.uniform1f(o.breit,d),i.uniform4f(o.fenster,...r),i.drawArrays(i.TRIANGLE_STRIP,0,4),!0}raeume(){this.leere(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext(),this.leinwand.remove()}},Re={"ring-quer":[1.228556,.332435,-.137699,40.38105,0,-.417695,-2.191037,57.679031,0,.92388,-.382683,112.224174],"ring-hoch":[2.00308,.461676,-.191232,56.08004,0,-.281893,-1.631281,45.924629,0,.92388,-.382683,112.224174],"held-quer":[.523176,1.116519,-.084336,52.571682,-.183179,.344509,-1.808884,50.515526,-.466454,.877272,-.113203,70.566017],"held-hoch":[1.116793,1.112204,-.076653,38.603256,-.223491,.438625,-1.010884,55.31427,-.448401,.880037,-.156434,78.782166]},ze=Object.assign({"../bilder/mauer/karten/held-hoch.webp":t,"../bilder/mauer/karten/held-quer.webp":n,"../bilder/mauer/karten/ring-hoch.webp":r,"../bilder/mauer/karten/ring-quer.webp":i,"../bilder/mauer/karten/wand-1-00-hoch.webp":a,"../bilder/mauer/karten/wand-1-00-quer.webp":o,"../bilder/mauer/karten/wand-1-01-hoch.webp":s,"../bilder/mauer/karten/wand-1-01-quer.webp":c,"../bilder/mauer/karten/wand-1-10-hoch.webp":l,"../bilder/mauer/karten/wand-1-10-quer.webp":u,"../bilder/mauer/karten/wand-1-11-hoch.webp":d,"../bilder/mauer/karten/wand-1-11-quer.webp":f,"../bilder/mauer/karten/wand-2-00-hoch.webp":p,"../bilder/mauer/karten/wand-2-00-quer.webp":m,"../bilder/mauer/karten/wand-2-01-hoch.webp":h,"../bilder/mauer/karten/wand-2-01-quer.webp":ee,"../bilder/mauer/karten/wand-2-10-hoch.webp":te,"../bilder/mauer/karten/wand-2-10-quer.webp":ne,"../bilder/mauer/karten/wand-2-11-hoch.webp":re,"../bilder/mauer/karten/wand-2-11-quer.webp":ie,"../bilder/mauer/karten/wand-3-00-hoch.webp":ae,"../bilder/mauer/karten/wand-3-00-quer.webp":g,"../bilder/mauer/karten/wand-3-01-hoch.webp":_,"../bilder/mauer/karten/wand-3-01-quer.webp":oe,"../bilder/mauer/karten/wand-3-10-hoch.webp":se,"../bilder/mauer/karten/wand-3-10-quer.webp":ce,"../bilder/mauer/karten/wand-3-11-hoch.webp":le,"../bilder/mauer/karten/wand-3-11-quer.webp":ue,"../bilder/mauer/karten/wand-4-00-hoch.webp":de,"../bilder/mauer/karten/wand-4-00-quer.webp":fe,"../bilder/mauer/karten/wand-4-01-hoch.webp":pe,"../bilder/mauer/karten/wand-4-01-quer.webp":me,"../bilder/mauer/karten/wand-4-10-hoch.webp":he,"../bilder/mauer/karten/wand-4-10-quer.webp":ge,"../bilder/mauer/karten/wand-4-11-hoch.webp":_e,"../bilder/mauer/karten/wand-4-11-quer.webp":ve,"../bilder/mauer/karten/wand-5-00-hoch.webp":ye,"../bilder/mauer/karten/wand-5-00-quer.webp":be,"../bilder/mauer/karten/wand-5-01-hoch.webp":xe,"../bilder/mauer/karten/wand-5-01-quer.webp":Se,"../bilder/mauer/karten/wand-5-10-hoch.webp":Ce,"../bilder/mauer/karten/wand-5-10-quer.webp":we,"../bilder/mauer/karten/wand-5-11-hoch.webp":Te,"../bilder/mauer/karten/wand-5-11-quer.webp":Ee,"../bilder/mauer/karten/wand-6-00-hoch.webp":De,"../bilder/mauer/karten/wand-6-00-quer.webp":Oe,"../bilder/mauer/karten/wand-6-01-hoch.webp":v,"../bilder/mauer/karten/wand-6-01-quer.webp":y,"../bilder/mauer/karten/wand-6-10-hoch.webp":b,"../bilder/mauer/karten/wand-6-10-quer.webp":x,"../bilder/mauer/karten/wand-6-11-hoch.webp":S,"../bilder/mauer/karten/wand-6-11-quer.webp":C}),A=matchMedia(`(max-aspect-ratio: 1/1)`),j=matchMedia(`(hover: hover) and (pointer: fine)`).matches&&(navigator.hardwareConcurrency??4)>=8,M=j?42e5:19e5,N=M,P=85e5,F=8,Be=5,Ve=4,He=j?4:1,I=[1,.72,.52],L=3,R=!1,z=new Set,B=-1/0;addEventListener(`scroll`,()=>{B=performance.now()},{passive:!0});var V=()=>performance.now()-B>250,H=!j,U=!1,Ue=async e=>{if(!U){U=!0;try{N=Math.min(P,Math.max(M,F/await e.miss(F*1e6/P)*1e6)),H=!0,z.forEach(e=>e.vermesse())}catch{}U=!1}},W=0,G=0,K=!1,q=[],We=10,J,Ge=0,Y=new Map,Ke=async(e,t,n)=>{J||(J=new Worker(new URL(`/bergwall/_astro/see-entpacken-DrLbVHn7.js`,``+import.meta.url),{type:`module`}),J.addEventListener(`message`,({data:e})=>{Y.get(e.nr)?.(e),Y.delete(e.nr)}),J.addEventListener(`error`,()=>{J=void 0,Y.forEach((e,t)=>e({nr:t,breite:0,hoehe:0})),Y.clear()}));let r=Ge+=1,{punkte:i,...a}=await new Promise(i=>{Y.set(r,i),J.postMessage({nr:r,datei:e,breite:t,grau:n})});if(!i)throw Error(`nicht entpackt`);return{...a,punkte:new Uint8Array(i)}},qe=600,Je=()=>(document.querySelector(`[data-see-start]:not([data-see])`)?.getBoundingClientRect().bottom??0)>0||[...z].some(e=>e.zuSehen&&performance.now()-e.seit<qe),X=Promise.resolve(),Ye=0,Xe=()=>(Ye+=1)%3&&V()&&![...z].some(e=>e.da)?Promise.resolve():new Promise(e=>{requestAnimationFrame(()=>e())}),Z=e=>[e?.alt,e?.zweit,e?.neu].filter(e=>!!e),Q=class t{da=!1;seit=1/0;zuSehen=!1;bild=null;a;weg=[];unterwegs=new Set;laedt=0;gebraucht=new Map;gefehlt=new Map;breiten=new Map;karten;noetig=[];letzte;fehlt=!1;laeuft=0;zuletzt=0;gemalt=0;zeit=7;kraft=0;wechselt=!1;takte=[];vermessen=!1;warm=!1;richtet=!1;voraus=He;breite=0;constructor(e){this.a=e,this.karten=new Set(e.karten)}static darf(){let e=navigator.connection;return!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&!e?.saveData&&!/2g|3g/.test(e?.effectiveType??``)&&`OffscreenCanvas`in window}static baue(e){if(!t.darf())return null;let n=new t(e);try{n.bild=new k(e.art===`held`)}catch{return null}return n.richte(),n}get bildrahmen(){return this.a.rahmen}get format(){return A.matches?`hoch`:`quer`}richte(){let{rahmen:e,art:t}=this.a,n=this.bild.leinwand;n.className=`see`,n.setAttribute(`aria-hidden`,`true`),e.append(n);let r=(e,t,n)=>{e.addEventListener(t,n),this.weg.push(()=>e.removeEventListener(t,n))},i=()=>this.bild?.stelleKamera(Re[`${t}-${this.format}`]);i(),r(A,`change`,()=>{this.gebraucht.clear(),this.breiten.clear(),this.gefehlt.clear(),this.letzte=void 0,this.kraft=0,this.bild?.leere(),i(),this.zeige(!1),this.wecke()}),r(n,`webglcontextlost`,()=>this.raeume()),r(document,`visibilitychange`,()=>this.wecke());let a=new IntersectionObserver(e=>{this.zuSehen=e.at(-1).isIntersecting,this.wecke()},{rootMargin:`10% 0px`});a.observe(e);let o=new ResizeObserver(()=>{this.vermessen=!1,this.wecke()});o.observe(e),this.weg.push(()=>a.disconnect(),()=>o.disconnect()),z.add(this),$(),this.bereiteVor()}bereiteVor(){if(this.richtet)return;this.richtet=!0;let e=()=>(window.requestIdleCallback??(e=>setTimeout(e,200)))(()=>{this.richteVor()?this.richtet=!1:setTimeout(e,120)});e()}richteVor(){let e=this.bild;if(!e||this.da||this.zuSehen)return!0;this.stelleGroesse();try{this.warm||=e.waerme()}catch{return this.raeume(),!0}if(!this.warm||Je())return!1;let{lage:t,bald:n=[]}=this.a.fuehre(0),r=n.slice(0,this.voraus);return this.besorge(t,r)&&r.every(t=>e.hat(t)||(this.gefehlt.get(t)??0)>=L)}naht(){this.voraus=1/0,this.bereiteVor()}bestelle(e){e.forEach(e=>this.karten.add(e)),this.wecke()}wecke(){!this.laeuft&&this.bild&&this.zuSehen&&!document.hidden&&(this.zuletzt=0,this.takte=[],this.laeuft=requestAnimationFrame(this.takt))}takt=e=>{this.laeuft=0;let t=this.bild;if(!t||!this.zuSehen||document.hidden)return;let n=this.zuletzt?e-this.zuletzt:16,r=Math.min(.05,(e-(this.gemalt||e-16))/1e3),i=!this.zuletzt;this.zuletzt=e,this.da||this.stelleGroesse();let{lage:a,bewegt:o=!1,bald:s=[],grund:c}=this.a.fuehre(this.fehlt&&this.da?0:Math.min(.05,n/1e3)),l=this.besorge(a,s)&&(this.da||q.length>=We);this.fehlt=!l;let u=l?a:this.da?this.letzte:void 0;if(u&&(o||!this.da||R||e-this.gemalt>30)){R||(this.zeit+=r,this.kraft=Math.min(1,this.kraft+r/2.2)),this.wechselt&&!o&&V()&&(this.wechselt=this.vermessen=!1),this.stelleGroesse();let n=this.kraft;t.zeichne(u,this.zeit,n*n*(3-2*n),this.a.ausschnitt?.())&&(this.gemalt=e,this.letzte=u,l&&c&&this.a.unterlage?.(c),this.zeige(!0))}i||this.messe(n),!this.bild||R&&!o&&l&&this.da||(this.laeuft=requestAnimationFrame(this.takt))};zeige(e){this.da!==e&&(this.da=e,this.seit=e?performance.now():1/0,this.a.rahmen.toggleAttribute(`data-see`,e),this.a.wechsel?.(e),$())}vermesse(){this.vermessen=!1,this.stelleGroesse(),this.wecke()}stelleGroesse(){if(this.vermessen)return;let e=this.bild.leinwand,t=e.clientWidth,n=e.clientHeight,r=devicePixelRatio||1;if(!t||!n)return;let i=Math.min(N>M?r:Math.min(r,2),Math.sqrt(N/(t*n)))*I[W];this.bild.groesse(Math.round(t*i),Math.round(n*i)),this.breite=e.width/(this.a.ausschnitt?.()[2]||1),this.vermessen=!0}messe(e){if(!this.da){q.length<60&&q.push(e);return}if(K||this.wechselt||this.kraft<.2||(this.takte.push(e),this.takte.length<45))return;let t=this.takte.sort((e,t)=>e-t),n=t[30],r=[...q].sort((e,t)=>e-t)[q.length>>2];if(this.takte=[],N>M&&t[38]>Math.max(27,r*1.4))N=M;else if(n<Math.max(27,r*1.4))return;else if(W||(G=n),W<I.length-1)W+=1;else if(n>48){this.raeume();return}else if(n>G*.85)W=0,K=!0;else return;z.forEach(e=>{e.zuSehen?e.wechselt=!0:e.vermesse()})}besorge(e,t){let n=this.bild,r=Z(e),i=[e.karte,...(e.stehen??[]).map(([,e])=>e)].filter(e=>!!e);this.noetig=[`karte`,...i,...r],this.hole(`karte`,`${this.a.art}-${this.format}`);for(let e of[...i,...this.karten])this.hole(e,`${e}-${this.format}`);try{!H&&n.bereit()&&Ue(n)}catch{this.raeume()}if(!H)return!1;for(let e of r)this.gebraucht.set(e,performance.now());for(let e of r)this.hole(e);if(this.laedt<2)for(let e of t)this.hole(e);let a=new Set([...r,...t,...Z(this.letzte)]),o=[...this.gebraucht].filter(([e])=>n.hat(e)),s=o.filter(([e])=>!a.has(e)).sort(([,e],[,t])=>e-t);for(let[e]of s.slice(0,Math.max(0,o.length-(n.leinwand.width>3e3?Ve:Be))))n.vergiss(e),this.gebraucht.delete(e);try{return n.bereit()&&this.noetig.every(e=>n.hat(e))}catch{return this.raeume(),!1}}hole(t,n){let r=this.bild,i=this.format,a=!!n||this.breite<1.2*(this.breiten.get(t)??0);r.hat(t)&&a||this.unterwegs.has(t)||(this.gefehlt.get(t)??0)>=L&&!this.noetig.includes(t)||(this.unterwegs.add(t),n||(this.laedt+=1),(async()=>{let a;if(n)a=await fetch(ze[`../bilder/mauer/karten/${n}.webp`]);else{let n=await this.a.foto(t);if(!n)throw Error(t);n.loading=`eager`,await e(n),a=await fetch(n.currentSrc),this.breiten.set(t,this.breite)}if(!a.ok)throw Error(t);let o=await Ke(await a.blob(),n?1/0:this.breite,!!n&&t!==`karte`),s=()=>!!this.bild&&i===this.format;n||this.gebraucht.set(t,performance.now());let c=X.then(()=>r.lade(t,o,()=>Xe().then(s)));X=c.catch(()=>{}),await c,this.gefehlt.delete(t)})().catch(async()=>{let e=(this.gefehlt.get(t)??0)+1;this.gefehlt.set(t,e),e>=L&&this.noetig.includes(t)?this.raeume():await new Promise(e=>setTimeout(e,1500))}).finally(()=>{this.unterwegs.delete(t),n||--this.laedt,this.wecke()}))}static schalte(){R=!R,z.forEach(e=>e.wecke()),$()}raeume(){cancelAnimationFrame(this.laeuft),this.laeuft=0,this.weg.splice(0).forEach(e=>e()),z.delete(this);let e=this.bild;this.bild=null,this.zeige(!1),e?.raeume(),z.size||(J?.terminate(),J=void 0,Y.clear())}};function $(){document.querySelectorAll(`[data-see-schalter]`).forEach(e=>{e.hidden=![...z].find(t=>t.da&&e.closest(`section`)?.contains(t.bildrahmen)),e.setAttribute(`aria-pressed`,String(R))})}document.addEventListener(`click`,e=>{e.target.closest?.(`[data-see-schalter]`)&&Q.schalte()}),document.addEventListener(`astro:after-swap`,$);export{Q as See};