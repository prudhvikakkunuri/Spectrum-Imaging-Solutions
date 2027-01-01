import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Builds the hero still-life (sign, banner, poster box, books, cards, swatches) into a scene. */
export function buildSpectrumScene(
  S: THREE.Scene,
  { family, concept, phone }: { family: string; concept: string; phone: string }
) {
  S.background = new THREE.Color("#d9d6d1");
  S.fog = new THREE.Fog("#d9d6d1", 22, 40);

  const key = new THREE.DirectionalLight("#fff4e6", 2.4);
  key.position.set(-6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 7;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
  S.add(key);
  const rim = new THREE.DirectionalLight("#9fdcff", 1.1);
  rim.position.set(7, 4, -5);
  S.add(rim);

  const mat = (color: string, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, ...o });
  function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
  const font = (px: number, wt = 800) => `${wt} ${px}px ${family}`;
  const C = '#00a3e0', M = '#d0106c', Y = '#ffbe0b', K = '#17121f';
  function add<T extends THREE.Mesh>(mesh: T, x: number, y: number, z: number, parent: THREE.Object3D = S) { mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); return mesh; }
  const rbox = (w: number, h: number, d: number, m: THREE.Material, r = 0.04) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w/2.2, h/2.2, d/2.2)), m);
  const plane = (w: number, h: number, map: THREE.Texture, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat('#fff', { map, ...o }));
  const group = (x: number, y: number, z: number, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; S.add(g); return g; };

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), mat('#d9d6d1', { roughness: 0.9 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);


    // dimensional shop sign: tray, brass standoffs, layered letters
    const sign = group(0.75, 0, -2.5);
    for (const x of [-2.3, 2.3]) add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 32), mat('#b9bcc2', { metalness: 1, roughness: 0.25 })), x, 1.3, -0.15, sign);
    add(rbox(6, 1.55, 0.3, mat('#211a3d', { roughness: 0.3, clearcoat: 1, metalness: 0.4 }), 0.08), 0, 3.05, 0, sign);
    const letters = (color: string) => tex(1600, 384, (g, w, h) => { g.font = font(230); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText('SPECTRUM', w/2, h/2 + 8, w - 80); });
    const side = letters('#a80f5a'), face = letters('#ffffff');
    for (let i = 0; i < 22; i++) add(new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.344), new THREE.MeshStandardMaterial({ map: side, alphaTest: 0.5, metalness: 0.5, roughness: 0.35 })), 0, 3.05, 0.16 + i * 0.008, sign);
    add(new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.344), new THREE.MeshStandardMaterial({ map: face, alphaTest: 0.5, emissive: '#fff', emissiveMap: face, emissiveIntensity: 0.55 })), 0, 3.05, 0.345, sign);

    // roll-up banner
    const ban = group(-3.15, 0, -0.1, 0.36);
    const art = tex(600, 1440, (g, w, h) => { g.fillStyle = K; g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'screen';
      for (const [c, x, y] of [[C, 170, 960], [M, 430, 960], [Y, 300, 1180]] as const) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 250, 0, 7); g.fill(); }
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff'; g.font = font(140);
      concept.split(' ').forEach((t, i) => g.fillText(t, 60, 220 + i * 150)); });
    add(rbox(1.5, 3.5, 0.04, mat('#eee'), 0.01), 0, 2.02, 0, ban);
    add(plane(1.46, 3.46, art, { roughness: 0.42 }), 0, 2.02, 0.025, ban);
    const alu = mat('#c7cad0', { metalness: 1, roughness: 0.22 });
    add(rbox(1.7, 0.22, 0.42, alu, 0.1), 0, 0.12, 0, ban); add(rbox(1.56, 0.08, 0.1, alu), 0, 3.8, 0, ban);

    // magnetic box with open lid and rolled posters
    const bx = group(1.75, 0, -0.35, -0.42);
    const red = mat('#c4251c', { roughness: 0.38, clearcoat: 0.6 }), inner = mat('#7d120e', { roughness: 0.8 });
    add(rbox(2.3, 0.1, 1.5, red), 0, 0.05, 0, bx);
    add(rbox(2.3, 0.7, 0.09, red), 0, 0.4, 0.71, bx); add(rbox(2.3, 0.7, 0.09, red), 0, 0.4, -0.71, bx);
    for (const x of [-1.1, 1.1]) add(rbox(0.09, 0.7, 1.4, red), x, 0.4, 0, bx);
    add(rbox(2.1, 0.06, 1.3, inner), 0, 0.16, 0, bx);
    const lid = new THREE.Group(); lid.position.set(0, 0.76, -0.72); lid.rotation.x = -0.28; bx.add(lid);
    add(rbox(2.3, 1.45, 0.09, red), 0, 0.72, 0, lid);
    const word = (t: string, c: string, size = 120) => tex(1024, 256, (g, w, h) => { g.font = font(size); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, w/2, h/2, w - 40); });
    add(plane(1.5, 0.375, word('SPECTRUM', '#fff'), { transparent: true }), 0, 0.4, 0.757, bx).castShadow = false;
    [C, M, Y].forEach((c, i) => { const t = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.95, 48), mat(c, { roughness: 0.35, clearcoat: 0.4 })), 0, 0.64, -0.4 + i * 0.42, bx); t.rotation.z = Math.PI / 2;
      for (const s of [-0.98, 0.98]) { const e = add(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 16, 40), mat('#f6f2ea')), s, 0.64, -0.4 + i * 0.42, bx); e.rotation.y = Math.PI / 2; } });

    // book stack with printed cover
    const bk = group(-0.75, 0, 1.15, 0.3);
    ([[K, 0.15], [C, -0.08], ['#f3efe6', 0.05]] as const).forEach(([c, r], i) => {
      const b = new THREE.Group(); b.position.y = 0.11 + i * 0.215; b.rotation.y = r; bk.add(b);
      add(rbox(1.75, 0.2, 1.28, mat(c, { roughness: 0.55 }), 0.025), 0, 0, 0, b);
      add(rbox(1.66, 0.13, 0.02, mat('#f7f3e8', { roughness: 0.9 }), 0.005), 0.03, 0, 0.642, b);
      if (i === 2) { const cv = tex(875, 640, (g, w, h) => { g.fillStyle = '#f3efe6'; g.fillRect(0, 0, w, h);
          ([[M, 520, 0, 875, 0, 875, 420], [C, 400, 640, 875, 250, 875, 640], [Y, 260, 640, 560, 380, 700, 640]] as [string, number, number, number, number, number, number][]).forEach(([c, ...p]) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.fill(); });
          g.fillStyle = K; g.font = font(92); g.fillText('SPECTRUM', 50, 130); g.font = font(54, 500); g.fillText('LOOKBOOK', 52, 205); });
        const p = add(plane(1.72, 1.25, cv, { roughness: 0.35, clearcoat: 0.7 }), 0, 0.102, 0, b); p.rotation.x = -Math.PI / 2; } });

    // foil-stamped visiting cards, fanned and leaning
    const card = (bg: string, fg: string) => tex(700, 400, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font(78); g.fillText('SPECTRUM', 50, 130);
      g.font = font(52, 700); g.fillText(phone, 52, 210); [C, M, Y].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w/3, h - 40, w/3, 40); }); });
    ([['#ffffff', K, 0.85, 2.35, -0.18], [K, '#ffffff', 2.25, 1.8, -0.4]] as const).forEach(([bg, fg, x, z, r]) => {
      const g = group(x, 0.33, z, r); g.rotation.order = 'YXZ'; g.rotation.x = 1.12; g.scale.setScalar(1.05); add(rbox(1.05, 0.03, 0.6, mat(bg), 0.008), 0, 0, 0, g);
      const p = add(plane(1.04, 0.59, card(bg, fg), { roughness: 0.55 }), 0, 0.017, 0, g); p.rotation.x = -Math.PI / 2; });

    // swatch fan
    const fan = group(-2.15, 0, 1.75, 0.2);
    ['#1d1446', '#0060c9', C, '#0fa676', Y, '#f26a1b', '#d6261c', M].forEach((c, i) => {
      const g = new THREE.Group(); g.position.y = 0.025 + i * 0.022; g.rotation.y = 1.0 - i * 0.29; fan.add(g);
      add(rbox(0.28, 0.018, 1.15, mat(c, { roughness: 0.25, clearcoat: 1 }), 0.008), 0, 0, -0.48, g); });
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 32), mat('#ddd', { metalness: 1, roughness: 0.2 })), 0, 0.14, 0, fan);
}
