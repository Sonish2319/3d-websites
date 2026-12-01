"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { SEQUENCE_CONFIG } from "@/config/sequence.config";

export interface BottleTimelineProxy {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  capLiftY: number;
  capDriftX: number;
  capTiltZ: number;
  capOpacity: number;
  shadowOpacity: number;
}

interface Bottle3DStageProps {
  proxyRef: React.MutableRefObject<BottleTimelineProxy>;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
  isMobile: boolean;
}

/** Generate high-DPI parchment label texture on an offscreen canvas */
function createLabelTexture(variant: "front" | "back"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich cream parchment base
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, "#FAF7F2");
    bgGrad.addColorStop(0.65, "#EFE6D6");
    bgGrad.addColorStop(1, "#181112");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle paper grain
    ctx.fillStyle = "rgba(35, 25, 20, 0.03)";
    for (let i = 0; i < 650; i++) {
      const gx = (i * 73) % canvas.width;
      const gy = (i * 137) % (canvas.height * 0.72);
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Gold outer & inner border
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
    ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    if (variant === "front") {
      // Gold Himalayan Peak Crest
      ctx.beginPath();
      ctx.moveTo(126, 172);
      ctx.lineTo(188, 108);
      ctx.lineTo(222, 142);
      ctx.lineTo(266, 84);
      ctx.lineTo(318, 136);
      ctx.lineTo(344, 118);
      ctx.lineTo(392, 172);
      ctx.closePath();
      const goldGrad = ctx.createLinearGradient(126, 84, 392, 172);
      goldGrad.addColorStop(0, "#AA820A");
      goldGrad.addColorStop(0.5, "#D4AF37");
      goldGrad.addColorStop(1, "#F7E7CE");
      ctx.fillStyle = goldGrad;
      ctx.fill();

      // Brand Typography
      ctx.textAlign = "center";
      ctx.fillStyle = "#171413";
      ctx.font = "600 62px Georgia, serif";
      ctx.fillText("MUSTANG", 256, 252);

      ctx.fillStyle = "#441D24";
      ctx.font = "500 20px Georgia, serif";
      ctx.fillText("NEPAL HIMALAYA", 256, 290);

      ctx.fillStyle = "#8D2838";
      ctx.font = "600 18px sans-serif";
      ctx.fillText("PREMIUM WINE", 256, 330);

      // Divider
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(140, 355);
      ctx.lineTo(372, 355);
      ctx.stroke();

      ctx.fillStyle = "#362B24";
      ctx.font = "italic 23px Georgia, serif";
      ctx.fillText("Taste the Himalayas", 256, 398);

      // Mountain twilight ridge artwork in lower label
      ctx.beginPath();
      ctx.moveTo(28, 530);
      ctx.lineTo(118, 456);
      ctx.lineTo(192, 492);
      ctx.lineTo(284, 428);
      ctx.lineTo(378, 488);
      ctx.lineTo(484, 444);
      ctx.lineTo(484, 540);
      ctx.lineTo(28, 540);
      ctx.closePath();
      ctx.fillStyle = "#2B1B1E";
      ctx.fill();

      // Bottom dark band
      ctx.fillStyle = "#140E0F";
      ctx.fillRect(28, 535, canvas.width - 56, 117);

      ctx.fillStyle = "#FAF7F2";
      ctx.font = "600 22px Georgia, serif";
      ctx.fillText("RED WINE", 256, 582);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "italic 16px Georgia, serif";
      ctx.fillText("Product of Nepal", 256, 610);

      ctx.fillStyle = "#E8DEC8";
      ctx.font = "400 15px sans-serif";
      ctx.fillText("750 ml     |     13.5% vol", 256, 638);
    } else {
      // Back Label (visible mid-rotation in Scene 1)
      ctx.textAlign = "center";
      ctx.fillStyle = "#171413";
      ctx.font = "600 26px Georgia, serif";
      ctx.fillText("MUSTANG", 256, 102);

      ctx.fillStyle = "#8D2838";
      ctx.font = "500 14px sans-serif";
      ctx.fillText("2023 RESERVE · 2,800 METERS", 256, 134);

      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(110, 158);
      ctx.lineTo(402, 158);
      ctx.stroke();

      ctx.fillStyle = "#2B1B1E";
      ctx.font = "400 18px Georgia, serif";
      const lines = [
        "Grown in the trans-Himalayan",
        "rain shadow of the Annapurna",
        "and Dhaulagiri massifs.",
        "",
        "Irrigated by pure glacial",
        "snowmelt and matured 18 months",
        "in French oak barriques.",
      ];
      lines.forEach((line, idx) => {
        ctx.fillText(line, 256, 210 + idx * 34);
      });

      // Lower dark crest panel
      ctx.fillStyle = "#140E0F";
      ctx.fillRect(28, 492, canvas.width - 56, 160);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "500 15px monospace";
      ctx.fillText("28°47'N 83°44'E · KAGBENI & MARPHA", 256, 542);

      ctx.fillStyle = "#E8DEC8";
      ctx.font = "400 14px sans-serif";
      ctx.fillText("BOTTLED IN NEPAL · 750 ML · 13.5% ALC/VOL", 256, 578);

      ctx.fillStyle = "#A39780";
      ctx.font = "italic 12px Georgia, serif";
      ctx.fillText("Enjoy in moderation.", 256, 616);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial shadow plane texture */
function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
    grad.addColorStop(0.5, "rgba(0, 0, 0, 0.28)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function ProceduralMustangBottle({
  isMobile,
  capRef,
}: {
  isMobile: boolean;
  capRef: React.RefObject<THREE.Group | null>;
}) {
  const assets = useMemo(() => {
    // Glass Bordeaux profile points (radius, y)
    const bodyPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.42),
      new THREE.Vector2(0.26, -1.42),
      new THREE.Vector2(0.39, -1.48),
      new THREE.Vector2(0.42, -1.44),
      new THREE.Vector2(0.42, 0.34),
      new THREE.Vector2(0.4, 0.48),
      new THREE.Vector2(0.33, 0.62),
      new THREE.Vector2(0.21, 0.74),
      new THREE.Vector2(0.145, 0.84),
      new THREE.Vector2(0.142, 1.44),
      new THREE.Vector2(0.162, 1.46),
      new THREE.Vector2(0.162, 1.52),
      new THREE.Vector2(0.12, 1.52),
      new THREE.Vector2(0.115, 1.28),
    ];
    const glassGeo = new THREE.LatheGeometry(bodyPoints, 56);

    // Inner wine column for rich optical depth
    const wineGeo = new THREE.CylinderGeometry(0.385, 0.385, 1.72, 36);

    // Cork inside glass neck (revealed when cap lifts)
    const corkGeo = new THREE.CylinderGeometry(0.105, 0.1, 0.24, 24);

    // Removable Crimson & Gold Capsule / Cap
    const capPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.148, 1.04),
      new THREE.Vector2(0.148, 1.44),
      new THREE.Vector2(0.17, 1.46),
      new THREE.Vector2(0.17, 1.545),
      new THREE.Vector2(0.0, 1.545),
    ];
    const capGeo = new THREE.LatheGeometry(capPoints, 48);
    const capRingGeo = new THREE.CylinderGeometry(0.151, 0.151, 0.04, 40, 1, true);

    // Curved label meshes wrapping front and back
    const frontLabelGeo = new THREE.CylinderGeometry(
      0.423,
      0.423,
      1.12,
      44,
      1,
      true,
      -Math.PI * 0.36,
      Math.PI * 0.72
    );
    const backLabelGeo = new THREE.CylinderGeometry(
      0.423,
      0.423,
      0.96,
      40,
      1,
      true,
      Math.PI - Math.PI * 0.31,
      Math.PI * 0.62
    );

    const frontTex = createLabelTexture("front");
    const backTex = createLabelTexture("back");

    return {
      glassGeo,
      wineGeo,
      corkGeo,
      capGeo,
      capRingGeo,
      frontLabelGeo,
      backLabelGeo,
      frontTex,
      backTex,
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.glassGeo.dispose();
      assets.wineGeo.dispose();
      assets.corkGeo.dispose();
      assets.capGeo.dispose();
      assets.capRingGeo.dispose();
      assets.frontLabelGeo.dispose();
      assets.backLabelGeo.dispose();
      assets.frontTex.dispose();
      assets.backTex.dispose();
    };
  }, [assets]);

  return (
    <group>
      {/* Bottle Glass Body */}
      <mesh geometry={assets.glassGeo} castShadow>
        <meshPhysicalMaterial
          color="#16070a"
          roughness={0.14}
          metalness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.07}
          ior={1.52}
          reflectivity={0.92}
          envMapIntensity={1.4}
          transmission={isMobile ? 0 : 0.14}
          thickness={isMobile ? 0 : 0.55}
          attenuationColor="#441D24"
          attenuationDistance={0.75}
        />
      </mesh>

      {/* Inner Deep Ruby Wine Volume */}
      <mesh geometry={assets.wineGeo} position={[0, -0.45, 0]}>
        <meshStandardMaterial color="#3c0d16" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* Cork / Open Rim Lip */}
      <mesh geometry={assets.corkGeo} position={[0, 1.38, 0]}>
        <meshStandardMaterial color="#a68158" roughness={0.85} metalness={0.0} />
      </mesh>

      {/* Front Label */}
      <mesh geometry={assets.frontLabelGeo} position={[0, -0.52, 0]}>
        <meshStandardMaterial
          map={assets.frontTex}
          roughness={0.55}
          metalness={0.08}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Back Label (Visible mid-rotation in Scene 1) */}
      <mesh geometry={assets.backLabelGeo} position={[0, -0.52, 0]}>
        <meshStandardMaterial
          map={assets.backTex}
          roughness={0.6}
          metalness={0.06}
          envMapIntensity={0.55}
        />
      </mesh>

      {/* Removable Foil Cap Capsule (Animates off in Scene 5) */}
      <group ref={capRef}>
        <mesh geometry={assets.capGeo}>
          <meshStandardMaterial
            color="#8D2838"
            roughness={0.28}
            metalness={0.72}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh geometry={assets.capRingGeo} position={[0, 1.07, 0]}>
          <meshStandardMaterial
            color="#D4AF37"
            roughness={0.22}
            metalness={0.88}
            envMapIntensity={1.5}
          />
        </mesh>
      </group>
    </group>
  );
}

/** Optional external GLB loader when SEQUENCE_CONFIG.assets.useExternalBottleGlb = true */
function ExternalGlbBottle({ capRef }: { capRef: React.RefObject<THREE.Group | null> }) {
  const gltf = useGLTF(SEQUENCE_CONFIG.assets.bottleGlbPath);
  const { bodyScene, capObject } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    let foundCap: THREE.Object3D | null = null;
    cloned.traverse((obj) => {
      if (/cap|cork|capsule/i.test(obj.name) && !foundCap) {
        foundCap = obj;
      }
    });
    if (foundCap) {
      (foundCap as THREE.Object3D).removeFromParent();
    }
    return { bodyScene: cloned, capObject: foundCap };
  }, [gltf.scene]);

  return (
    <group>
      <primitive object={bodyScene} />
      <group ref={capRef}>{capObject && <primitive object={capObject} />}</group>
    </group>
  );
}

function BottleSceneContent({
  proxyRef,
  invalidateRef,
  isMobile,
}: Bottle3DStageProps) {
  const bottleRootRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const invalidate = useThree((state) => state.invalidate);

  const shadowTexture = useMemo(() => createShadowTexture(), []);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      invalidateRef.current = null;
      shadowTexture.dispose();
    };
  }, [invalidate, invalidateRef, shadowTexture]);

  useFrame(() => {
    const p = proxyRef.current;
    const root = bottleRootRef.current;
    const cap = capRef.current;
    const shadow = shadowRef.current;

    if (root) {
      root.position.set(p.x, p.y, p.z);
      root.scale.setScalar(p.scale);
      root.rotation.set(p.rotX, p.rotY, p.rotZ);
    }

    if (cap) {
      cap.position.set(p.capDriftX, p.capLiftY, 0);
      cap.rotation.set(0, 0, p.capTiltZ);
      cap.visible = p.capOpacity > 0.02;
      cap.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material;
          if (mat && !Array.isArray(mat)) {
            mat.transparent = p.capOpacity < 0.99;
            mat.opacity = p.capOpacity;
          }
        }
      });
    }

    if (shadow) {
      shadow.position.set(p.x, p.y - 1.56 * p.scale, p.z - 0.1);
      shadow.scale.set(p.scale * 1.35, p.scale * 1.35, 1);
      const mat = shadow.material as THREE.MeshBasicMaterial;
      mat.opacity = p.shadowOpacity;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#FAF7F2" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#F7E7CE" />
      <directionalLight position={[-5, 2, -2]} intensity={1.1} color="#D4AF37" />
      <pointLight position={[0, -2, 3]} intensity={1.4} color="#8D2838" distance={10} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FAF7F2"
          position={[3, 2, 4]}
          scale={[1.2, 8, 1]}
          rotation={[0, -0.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#D4AF37"
          position={[-4, 1, 2]}
          scale={[0.8, 7, 1]}
          rotation={[0, 0.6, 0]}
        />
        <Lightformer
          form="circle"
          intensity={0.9}
          color="#8D2838"
          position={[0, -3, 2]}
          scale={[4, 4, 1]}
        />
      </Environment>

      <group ref={bottleRootRef}>
        {SEQUENCE_CONFIG.assets.useExternalBottleGlb ? (
          <React.Suspense fallback={<ProceduralMustangBottle isMobile={isMobile} capRef={capRef} />}>
            <ExternalGlbBottle capRef={capRef} />
          </React.Suspense>
        ) : (
          <ProceduralMustangBottle isMobile={isMobile} capRef={capRef} />
        )}
      </group>

      {/* Faint Ground Shadow */}
      <mesh ref={shadowRef} rotation={[-Math.PI / 2.2, 0, 0]}>
        <planeGeometry args={[1.6, 0.7]} />
        <meshBasicMaterial
          map={shadowTexture}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

export default function Bottle3DStage({
  proxyRef,
  invalidateRef,
  isMobile,
}: Bottle3DStageProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0.25, 6.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full pointer-events-none"
    >
      <BottleSceneContent
        proxyRef={proxyRef}
        invalidateRef={invalidateRef}
        isMobile={isMobile}
      />
    </Canvas>
  );
}
