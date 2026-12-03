import { useEffect, useRef } from "react";
import * as THREE from "three";

/* مشهد Three.js: أهرامات منخفضة الأضلاع + نجوم + كرة ذهبية دوّارة + أرضية شبكية */
export default function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b18, 0.028);
    const camera = new THREE.PerspectiveCamera(52, mount.clientWidth / mount.clientHeight, 0.1, 200);
    camera.position.set(0, 4.2, 15);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined; // WebGL غير متاح — الخلفية المتدرجة تحت تكفي
    }
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // إضاءة
    scene.add(new THREE.AmbientLight(0x8b7bff, 0.7));
    const sun = new THREE.DirectionalLight(0xf5c451, 2.2);
    sun.position.set(6, 10, 4);
    scene.add(sun);
    const rim = new THREE.PointLight(0x38e1c6, 60, 60);
    rim.position.set(-8, 3, -4);
    scene.add(rim);

    // أرضية شبكية متوهجة
    const grid = new THREE.GridHelper(70, 46, 0xf5c451, 0x24306b);
    grid.material.transparent = true;
    grid.material.opacity = 0.35;
    grid.position.y = -2.4;
    scene.add(grid);

    // أهرامات (مخاريط رباعية)
    const pyramidMat = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.55, metalness: 0.35, flatShading: true });
    const pyramidMat2 = new THREE.MeshStandardMaterial({ color: 0x8b7bff, roughness: 0.6, metalness: 0.25, flatShading: true });
    const mkPyramid = (x, z, s, mat) => {
      const geo = new THREE.ConeGeometry(1.6 * s, 2.4 * s, 4);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, -2.4 + 1.2 * s, z);
      m.rotation.y = Math.PI / 4;
      scene.add(m);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xffe1a1, transparent: true, opacity: 0.55 }));
      edges.position.copy(m.position);
      edges.rotation.copy(m.rotation);
      scene.add(edges);
      return m;
    };
    const pyramids = [mkPyramid(-4.4, -1.5, 1.5, pyramidMat), mkPyramid(0.4, -3.4, 2.0, pyramidMat), mkPyramid(4.8, -1.2, 1.15, pyramidMat2), mkPyramid(-1.8, 1.8, 0.8, pyramidMat2)];

    // مسلة + كرة شمس دوّارة
    const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.3, 3.4, 4), pyramidMat2);
    obelisk.position.set(6.6, -0.7, -4.5);
    scene.add(obelisk);
    const sunBall = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xff8a3d, emissiveIntensity: 1.4, flatShading: true }));
    sunBall.position.set(0.4, 3.4, -3.4);
    scene.add(sunBall);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.045, 10, 60), new THREE.MeshBasicMaterial({ color: 0x38e1c6 }));
    ring.position.copy(sunBall.position);
    ring.rotation.x = Math.PI / 2.4;
    scene.add(ring);

    // نجوم (نقاط)
    const starCount = 900;
    const starGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = Math.random() * 26 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60 - 8;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.85 }));
    scene.add(stars);

    // جسيمات ذهبية صاعدة
    const dustCount = 260;
    const dustGeo = new THREE.BufferGeometry();
    const dpos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dpos[i * 3] = (Math.random() - 0.5) * 26;
      dpos[i * 3 + 1] = Math.random() * 10 - 2.4;
      dpos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf5c451, size: 0.12, transparent: true, opacity: 0.9 }));
    scene.add(dust);

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      if (!reduced) {
        sunBall.rotation.y = t * 0.5;
        sunBall.position.y = 3.4 + Math.sin(t * 1.1) * 0.22;
        ring.rotation.z = t * 0.7;
        ring.position.y = sunBall.position.y;
        pyramids.forEach((p, i) => { p.rotation.y = Math.PI / 4 + Math.sin(t * 0.4 + i) * 0.05; });
        dust.rotation.y = t * 0.03;
        stars.rotation.y = t * 0.008;
        camera.position.x += (mouseX * 2.4 - camera.position.x) * 0.04;
        camera.position.y += (4.2 - mouseY * 1.2 - camera.position.y) * 0.04;
        camera.lookAt(0, 0.6, -2);
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 70% 20%, rgb(245 196 81 / 0.16), transparent 60%), radial-gradient(50% 45% at 20% 75%, rgb(56 225 198 / 0.12), transparent 60%), radial-gradient(45% 40% at 85% 80%, rgb(139 123 255 / 0.14), transparent 60%)" }} />
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
}
