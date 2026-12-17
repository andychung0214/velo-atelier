// 齒尖、齒根與中央開孔共用同一輪廓，厚度沿輪軸方向。
export function gearGeometry(THREE, radius, teeth, depth, bore) {
  const shape = new THREE.Shape();
  for (let index = 0; index <= teeth * 4; index += 1) {
    const angle = index / (teeth * 4) * Math.PI * 2;
    const r = radius * (index % 4 === 1 || index % 4 === 2 ? 1 : 0.94);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, bore, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: false, curveSegments: 48,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

export function saddleGeometry(THREE) {
  const geometry = new THREE.SphereGeometry(1, 48, 24);
  const positions = geometry.attributes.position;
  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const z = positions.getZ(index);
    // 後方承托面較寬，前方收窄成鼻部；頂部中央略微下凹。
    const width = 0.055 + 0.125 * (1 - Math.tanh(x * 3)) / 2;
    const relief = y > 0 ? 0.018 * Math.exp(-z * z * 32) : 0;
    positions.setXYZ(index, x * 0.34, y * 0.045 - relief, z * width);
  }
  geometry.computeVertexNormals();
  return geometry;
}
