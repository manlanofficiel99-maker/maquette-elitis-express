import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
// Réunit les objets fixes de même matière : la carte graphique reçoit quelques gros dessins au lieu de centaines de petits
const cle = m => [m.type, m.color?.getHex(), m.roughness, m.metalness, m.clearcoat, m.emissive?.getHex(), m.emissiveIntensity, m.map?.uuid, m.side, m.transparent, m.opacity, m.blending, m.depthWrite, m.toneMapped, m.fog, m.vertexColors, m.flatShading].join();
export function souder(racine, garder = []) {
  racine.updateMatrixWorld(true); const inv = racine.matrixWorld.clone().invert(), lots = new Map();
  const voir = o => {
    if (garder.includes(o)) return; if (!o.visible && o !== racine) return; [...o.children].forEach(voir);
    if (!o.isMesh || o.isInstancedMesh || o === racine || Array.isArray(o.material) || o.children.length || o.material.normalMap || o.material.emissiveMap || o.morphTargetInfluences) return;
    const c = [cle(o.material), o.castShadow, o.receiveShadow, o.renderOrder, o.frustumCulled].join('|'); lots.has(c) || lots.set(c, []); lots.get(c).push(o);
  }; voir(racine);
  for (const l of lots.values()) {
    if (l.length < 2) continue; const m = l[0].material, noms = ['position', 'normal', 'uv', ...(m.vertexColors ? ['color'] : [])]; if (l.some(o => noms.some(n => !o.geometry.attributes[n]))) continue;
    const brut = l.some(o => !o.geometry.index), g = mergeGeometries(l.map(o => { const s = o.geometry, q = brut && s.index ? s.toNonIndexed() : s.clone(); for (const n of Object.keys(q.attributes)) if (!noms.includes(n)) q.deleteAttribute(n); q.morphAttributes = {}; q.clearGroups(); return q.applyMatrix4(o.matrixWorld.clone().premultiply(inv)); }));
    if (!g) continue; const n = new THREE.Mesh(g, m); n.castShadow = l[0].castShadow; n.receiveShadow = l[0].receiveShadow; n.renderOrder = l[0].renderOrder; n.frustumCulled = l[0].frustumCulled; l.forEach(o => o.removeFromParent()); racine.add(n);
  }
  return racine;
}
