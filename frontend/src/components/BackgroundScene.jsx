import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BackgroundScene({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 10;

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. 3D Neural Network Nodes & Connection Beams
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const nodeCount = isMobile ? 36 : 85;
    const connectionMaxDist = isMobile ? 3.2 : 4.2;

    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities = [];
    const baseColors = [];

    const colorPalette = [
      new THREE.Color(0x7c5cff), // Violet
      new THREE.Color(0x2dd4bf), // Cyan
      new THREE.Color(0x34d399), // Emerald
      new THREE.Color(0x3b82f6), // Royal Blue
    ];

    const colorsAttr = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i += 1) {
      nodePositions[i * 3] = (Math.random() - 0.5) * 22;
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.005,
      });

      const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      baseColors.push(col);
      colorsAttr[i * 3] = col.r;
      colorsAttr[i * 3 + 1] = col.g;
      colorsAttr[i * 3 + 2] = col.b;
    }

    // Nodes geometry & points material
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodesGeo.setAttribute('color', new THREE.BufferAttribute(colorsAttr, 3));

    const nodesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.09 : 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });

    const nodesMesh = new THREE.Points(nodesGeo, nodesMat);
    mainGroup.add(nodesMesh);

    // Dynamic Connections Line Geometry
    const maxLines = nodeCount * 8;
    const linesPositions = new Float32Array(maxLines * 6);
    const linesColors = new Float32Array(maxLines * 6);

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linesPositions, 3));
    linesGeo.setAttribute('color', new THREE.BufferAttribute(linesColors, 3));

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      linewidth: 1,
    });

    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    mainGroup.add(linesMesh);

    // Floating Ambient Dust Particles
    const dustCount = isMobile ? 48 : 130;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 28;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });

    const dustMesh = new THREE.Points(dustGeo, dustMat);
    scene.add(dustMesh);

    // Mouse interactive state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 1.2;
      mouse.targetY = (event.clientY / window.innerHeight - 0.5) * 1.2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const resize = () => {
      const parent = canvas.parentElement ?? canvas;
      const width = parent.clientWidth || window.innerWidth;
      const height = parent.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', resize);
    resize();

    const clock = new THREE.Clock();
    let frameId;
    let frameCount = 0;
    // Recomputing the O(n^2) proximity graph every frame is unnecessary CPU
    // work for a decorative effect — skip frames on mobile to leave more of
    // the main thread free for scroll compositing.
    const connectionStride = isMobile ? 2 : 1;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      frameCount += 1;

      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      if (!reduceMotion) {
        // 1. Move Neural Nodes
        const posArr = nodesGeo.attributes.position.array;

        for (let i = 0; i < nodeCount; i += 1) {
          const vel = nodeVelocities[i];
          posArr[i * 3] += vel.x + Math.sin(elapsed * 0.5 + i) * 0.002;
          posArr[i * 3 + 1] += vel.y + Math.cos(elapsed * 0.5 + i) * 0.002;
          posArr[i * 3 + 2] += vel.z;

          // Rebound within boundary
          if (Math.abs(posArr[i * 3]) > 12) vel.x *= -1;
          if (Math.abs(posArr[i * 3 + 1]) > 8) vel.y *= -1;
          if (Math.abs(posArr[i * 3 + 2]) > 6) vel.z *= -1;
        }
        nodesGeo.attributes.position.needsUpdate = true;

        // 2. Build Connection Line Segments dynamically based on proximity
        if (frameCount % connectionStride === 0) {
          const linePosArr = linesGeo.attributes.position.array;
          const lineColArr = linesGeo.attributes.color.array;
          let lineVertexIdx = 0;

          for (let i = 0; i < nodeCount; i += 1) {
            const x1 = posArr[i * 3];
            const y1 = posArr[i * 3 + 1];
            const z1 = posArr[i * 3 + 2];

            for (let j = i + 1; j < nodeCount; j += 1) {
              const x2 = posArr[j * 3];
              const y2 = posArr[j * 3 + 1];
              const z2 = posArr[j * 3 + 2];

              const dx = x1 - x2;
              const dy = y1 - y2;
              const dz = z1 - z2;
              const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

              if (dist < connectionMaxDist) {
                const alpha = (1 - dist / connectionMaxDist) * 0.65;

                // Line start vertex
                linePosArr[lineVertexIdx * 3] = x1;
                linePosArr[lineVertexIdx * 3 + 1] = y1;
                linePosArr[lineVertexIdx * 3 + 2] = z1;

                const col1 = baseColors[i];
                lineColArr[lineVertexIdx * 3] = col1.r * alpha;
                lineColArr[lineVertexIdx * 3 + 1] = col1.g * alpha;
                lineColArr[lineVertexIdx * 3 + 2] = col1.b * alpha;
                lineVertexIdx += 1;

                // Line end vertex
                linePosArr[lineVertexIdx * 3] = x2;
                linePosArr[lineVertexIdx * 3 + 1] = y2;
                linePosArr[lineVertexIdx * 3 + 2] = z2;

                const col2 = baseColors[j];
                lineColArr[lineVertexIdx * 3] = col2.r * alpha;
                lineColArr[lineVertexIdx * 3 + 1] = col2.g * alpha;
                lineColArr[lineVertexIdx * 3 + 2] = col2.b * alpha;
                lineVertexIdx += 1;
              }
            }
          }

          linesGeo.setDrawRange(0, lineVertexIdx);
          linesGeo.attributes.position.needsUpdate = true;
          linesGeo.attributes.color.needsUpdate = true;
        }

        // Group Parallax
        mainGroup.rotation.y = mouse.x * 0.25;
        mainGroup.rotation.x = -mouse.y * 0.25;

        dustMesh.rotation.y = -elapsed * 0.008;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (frameId) cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!frameId) {
        animate();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (frameId) cancelAnimationFrame(frameId);

      nodesGeo.dispose();
      nodesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, [reduceMotion]);

  return (
    <div className="bg-scene" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

