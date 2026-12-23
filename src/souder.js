import * as THREE from 'three';
import { petit } from './appareil.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
// Réunit les objets fixes de même matière : la carte graphique reçoit quelques gros dessins au lieu de centaines de petits
// Sur téléphone, les matières mates unies n'en font plus qu'une : leur couleur est écrite dans la forme
const unie = m => petit && m.isMeshLambertMaterial && !m.map && !m.transparent && !m.alphaTest && !m.flatShading && !m.emissive.getHex() && m.fog, peinte = [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide].map(side => new THREE.MeshLambertMaterial({ vertexColors: true, side }));
const cle = m => unie(m) ? 'unie' + m.side : [m.type, m.color?.getHex(), m.roughness, m.metalness, m.clearcoat, m.emissive?.getHex(), m.emissiveIntensity, m.map?.uuid, m.side, m.transparent, m.opacity, m.blending, m.depthWrite, m.toneMapped, m.fog, m.vertexColors, m.flatShading].join();
export function souder(racine, garder = []) {
  racine.updateMatrixWorld(true); const inv = racine.matrixWorld.clone().invert(), lots = new Map();
  const voir = o => {
    if (garder.includes(o)) return; if (!o.visible && o !== racine) return; [...o.children].forEach(voir);
    if (!o.isMesh || o.isInstancedMesh || o === racine || Array.isArray(o.material) || o.children.length || o.material.normalMap || o.material.emissiveMap || o.morphTargetInfluences) return;
    const c = [cle(o.material), petit || o.castShadow, petit || o.receiveShadow, o.renderOrder, o.frustumCulled].join('|'); lots.has(c) || lots.set(c, []); lots.get(c).push(o);
  }; voir(racine);
  for (const l of lots.values()) {
    if (l.length < 2) continue; const u = unie(l[0].material), m = u ? peinte[l[0].material.side] : l[0].material, noms = ['position', 'normal', ...(u ? [] : ['uv']), ...(!u && m.vertexColors ? ['color'] : [])]; if (l.some(o => noms.some(n => !o.geometry.attributes[n]))) continue;
    const brut = l.some(o => !o.geometry.index), g = mergeGeometries(l.map(o => { const s = o.geometry, q = brut && s.index ? s.toNonIndexed() : s.clone(); const teintes = u && o.material.vertexColors && q.attributes.color; for (const n of Object.keys(q.attributes)) if (!noms.includes(n)) q.deleteAttribute(n); if (u) { const n = q.attributes.position.count, c = o.material.color, t = new Float32Array(n * 3); for (let i = 0; i < n; i++) t.set(teintes ? [c.r * teintes.getX(i), c.g * teintes.getY(i), c.b * teintes.getZ(i)] : [c.r, c.g, c.b], i * 3); q.setAttribute('color', new THREE.BufferAttribute(t, 3)); } q.morphAttributes = {}; q.clearGroups(); return q.applyMatrix4(o.matrixWorld.clone().premultiply(inv)); }));
    if (!g) continue; const n = new THREE.Mesh(g, m); n.castShadow = l[0].castShadow; n.receiveShadow = l[0].receiveShadow; n.renderOrder = l[0].renderOrder; n.frustumCulled = l[0].frustumCulled; l.forEach(o => o.removeFromParent()); racine.add(n);
  }
  return racine;
}
