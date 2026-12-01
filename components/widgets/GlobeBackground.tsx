"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./GlobeBackground.css";

export function GlobeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    renderer.setSize(container.clientWidth, container.clientHeight);

    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    const radius = 2;

    const earthGeometry = new THREE.SphereGeometry(radius, 48, 48);

    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load("/textures/globe.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;

    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      emissive: new THREE.Color(0x071b35),
      emissiveIntensity: 0.15,
      shininess: 20,
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);

    globeGroup.add(earth);

    const gridGeometry = new THREE.SphereGeometry(radius + 0.008, 32, 24);

    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x1686c5,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const grid = new THREE.Mesh(gridGeometry, gridMaterial);

    globeGroup.add(grid);

    const AmbientLight = new THREE.AmbientLight(0x168dff, 12);

    scene.add(AmbientLight);

    const pointLight = new THREE.PointLight(0x168dff, 12);

    pointLight.position.set(3, 2, 5);
    scene.add(pointLight);

    const getPosition = (latitude: number, longitude: number, r = radius) => {
      const lat = THREE.MathUtils.degToRad(latitude);
      const lon = THREE.MathUtils.degToRad(longitude);

      return new THREE.Vector3(
        r * Math.cos(lat) * Math.cos(lon),
        r * Math.sin(lat),
        -r * Math.cos(lat) * Math.sin(lon),
      );
    };

    const location = {
      // Indonesia
      Jakarta: [-6.2088, 106.8456],
      Batam: [1.0456, 104.0305],

      // Asia Tenggara
      Singapore: [1.3521, 103.8198],
      Bangkok: [13.7563, 100.5018],
      Manila: [14.5995, 120.9842],
      KualaLumpur: [3.139, 101.6869],
      Hanoi: [21.0285, 105.8542],

      // Asia Timur
      Tokyo: [35.6762, 139.6503],
      Seoul: [37.5665, 126.978],
      Beijing: [39.9042, 116.4074],
      Shanghai: [31.2304, 121.4737],
      HongKong: [22.3193, 114.1694],

      // Asia Selatan
      NewDelhi: [28.6139, 77.209],
      Mumbai: [19.076, 72.8777],

      // Timur Tengah
      Dubai: [25.2048, 55.2708],
      Riyadh: [24.7136, 46.6753],
      Doha: [25.2854, 51.531],

      // Eropa
      London: [51.5072, -0.1276],
      Paris: [48.8566, 2.3522],
      Berlin: [52.52, 13.405],
      Zurich: [47.3769, 8.5417],
      Amsterdam: [52.3676, 4.9041],
      Rome: [41.9028, 12.4964],
      Madrid: [40.4168, -3.7038],
      Moscow: [55.7558, 37.6173],

      // Amerika Serikat
      NewYork: [40.7128, -74.006],
      LosAngeles: [34.0522, -118.2437],
      SanFrancisco: [37.7749, -122.4194],
      Seattle: [47.6062, -122.3321],
      Dallas: [32.7767, -96.797],
      Miami: [25.7617, -80.1918],
      Chicago: [41.8781, -87.6298],

      // Amerika lainnya
      Toronto: [43.6532, -79.3832],
      SaoPaulo: [-23.5505, -46.6333],

      // Australia
      Sydney: [-33.8688, 151.2093],
      Melbourne: [-37.8136, 144.9631],
    } as const;

    const connections = [
      // Indonesia dan Asia Tenggara
      ["Jakarta", "Singapore"],
      ["Jakarta", "Batam"],
      ["Jakarta", "Bangkok"],
      ["Jakarta", "Tokyo"],
      ["Jakarta", "Dubai"],
      ["Batam", "Singapore"],
      ["Singapore", "KualaLumpur"],
      ["Singapore", "Manila"],
      ["Singapore", "Bangkok"],
      ["Singapore", "HongKong"],
      ["Bangkok", "Hanoi"],
      ["Bangkok", "Manila"],
      ["Manila", "Tokyo"],
      ["Singapore", "Sydney"],

      // Asia Timur
      ["Tokyo", "Seoul"],
      ["Tokyo", "Beijing"],
      ["Tokyo", "NewYork"],
      ["Seoul", "Shanghai"],
      ["Beijing", "Shanghai"],
      ["Shanghai", "HongKong"],
      ["HongKong", "Singapore"],

      // Asia Selatan dan Timur Tengah
      ["Singapore", "Mumbai"],
      ["Mumbai", "NewDelhi"],
      ["NewDelhi", "Riyadh"],
      ["Dubai", "Riyadh"],
      ["Dubai", "Doha"],
      ["Dubai", "London"],
      ["Riyadh", "Moscow"],

      // Eropa
      ["London", "Paris"],
      ["London", "NewYork"],
      ["London", "Amsterdam"],
      ["Paris", "Berlin"],
      ["Paris", "Zurich"],
      ["Berlin", "Moscow"],
      ["Zurich", "Rome"],
      ["Amsterdam", "Berlin"],
      ["Madrid", "Paris"],
      ["Moscow", "Beijing"],

      // Amerika Serikat
      ["NewYork", "Chicago"],
      ["NewYork", "Miami"],
      ["NewYork", "Dallas"],
      ["NewYork", "SanFrancisco"],
      ["Chicago", "Seattle"],
      ["Dallas", "LosAngeles"],
      ["SanFrancisco", "LosAngeles"],
      ["Seattle", "Tokyo"],
      ["Miami", "SaoPaulo"],
      ["NewYork", "Toronto"],

      // Australia dan koneksi global
      ["Sydney", "Melbourne"],
      ["Sydney", "Tokyo"],
      ["Melbourne", "Singapore"],
      ["London", "Sydney"],
      ["SaoPaulo", "London"],
    ] as const;

    const particles: {
      mesh: THREE.Mesh;
      curve: THREE.QuadraticBezierCurve3;
      offset: number;
      speed: number;
    }[] = [];

    connections.forEach(([from, to], index) => {
      const startCoordinates = location[from];
      const endCoordinates = location[to];

      const start = getPosition(
        startCoordinates[0],
        startCoordinates[1],
        radius + 0.015,
      );

      const end = getPosition(
        endCoordinates[0],
        endCoordinates[1],
        radius + 0.015,
      );

      const midpoint = start.clone().add(end).normalize();
      const height = 0.35 + (index % 3) * 0.12;
      const control = midpoint.multiplyScalar(radius + height);

      const curve = new THREE.QuadraticBezierCurve3(start, control, end);

      const arcGeometry = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(60),
      );

      const arcMaterial = new THREE.LineBasicMaterial({
        color: 0x16dff,
        transparent: true,
        opacity: 0.65,
      });

      const arc = new THREE.Line(arcGeometry, arcMaterial);

      globeGroup.add(arc);

      const particleGeometry = new THREE.SphereGeometry(0.025, 8, 0);

      const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0x55dcff,
      });

      const particle = new THREE.Mesh(particleGeometry, particleMaterial);

      globeGroup.add(particle);

      particles.push({
        mesh: particle,
        curve,
        offset: index / connections.length,
        speed: 0.12 + (index % 3) * 0.025,
      });
    });

    Object.values(location).forEach(([lat, lon]) => {
      const markerGeometry = new THREE.SphereGeometry(0.035, 8, 8);

      const markerMaterial = new THREE.MeshBasicMaterial({
        color: 0x29cfff,
      });

      const marker = new THREE.Mesh(markerGeometry, markerMaterial);

      marker.position.copy(getPosition(lat, lon, radius + 0.025));

      globeGroup.add(marker);
    });

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    });

    resizeObserver.observe(container);

    let frameId = 0;
    let previousTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animate = (time: number) => {
      frameId = requestAnimationFrame(animate);

      if (document.hidden) return;
      if (time - previousTime < 1000 / 60) return;

      previousTime = time;

      if (!reducedMotion.matches) {
        globeGroup.rotation.y += 0.0008;

        particles.forEach((particle) => {
          const progress =
            (time * 0.0001 * particle.speed * 10 + particle.offset) % 1;

          particle.mesh.position.copy(particle.curve.getPointAt(progress));
        });
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const material = object.material;

          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose());
          } else {
            material.dispose();
          }
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={containerRef} className="globe-container" aria-hidden="true" />
  );
}
