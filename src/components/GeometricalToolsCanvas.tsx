import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  createGeometricalTool,
  disposeObjectTree,
  type GeometricalToolKind,
  type ToolMaterialPalette,
} from '../three/geometricalTools';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ToolSlotSpec {
  kind: GeometricalToolKind;
  side: -1 | 1; // -1 = left margin lane, +1 = right margin lane
  bandIndex: number; // Strictly monotonic vertical slot index (zero overlap)
  palette: ToolMaterialPalette;
  initialRot: [number, number, number];
  scrollSpin: [number, number, number];
  floatAmp: number;
  floatDuration: number;
}

/**
 * 12 Spatially Isolated, Non-Overlapping, Non-Adjacent Geometrical Tool Slots
 *
 * Guarantees:
 * 1. NO OVERLAP: Every tool is normalized to bounding-sphere radius R <= 0.92 world units.
 *    Adjacent vertical bands are separated by >= 3.9 world units along Y AND placed on
 *    alternating opposite outer margin lanes (-laneX vs +laneX). Maximum float amplitude
 *    is <= 0.14 units, leaving > 2.0 world units clearance at every moment.
 * 2. NO ADJACENT DUPLICATES:
 *    - Left lane sequence:  protractor -> setSquare45 -> vernierCaliper -> tSquare -> compass -> ruler (all 6 unique)
 *    - Right lane sequence: compass -> ruler -> goniometer -> setSquare30 -> protractor -> vernierCaliper (all 6 unique)
 *    - Sequential diagonal neighbors (i, i+1): strictly distinct tool kinds and distinct accent colors.
 * 3. EXACT 25% VISIBILITY: Canvas renders solid depth-buffered 3D PBR geometry at exact
 *    opacity 0.25 so tools remain elegantly transparent without internal backface artifacts.
 */
const GEOMETRICAL_TOOL_SLOTS: readonly ToolSlotSpec[] = [
  {
    kind: 'protractor',
    side: -1,
    bandIndex: 0,
    palette: { primaryHex: 0x52c4c7, accentHex: 0x265f62, metalHex: 0xf4d18b },
    initialRot: [0.22, 0.35, -0.18],
    scrollSpin: [0.45, 0.95, 0.32],
    floatAmp: 0.12,
    floatDuration: 4.8,
  },
  {
    kind: 'compass',
    side: 1,
    bandIndex: 1,
    palette: { primaryHex: 0xf4be58, accentHex: 0x3a3a3a, metalHex: 0xe6c87a },
    initialRot: [0.18, -0.4, 0.24],
    scrollSpin: [-0.38, -1.1, -0.28],
    floatAmp: 0.13,
    floatDuration: 5.2,
  },
  {
    kind: 'setSquare45',
    side: -1,
    bandIndex: 2,
    palette: { primaryHex: 0xf1766f, accentHex: 0x5c2926, metalHex: 0xf4d18b },
    initialRot: [0.26, 0.42, 0.12],
    scrollSpin: [0.5, 0.85, -0.35],
    floatAmp: 0.11,
    floatDuration: 5.5,
  },
  {
    kind: 'ruler',
    side: 1,
    bandIndex: 3,
    palette: { primaryHex: 0x52c4c7, accentHex: 0x3a3a3a, metalHex: 0xf4be58 },
    initialRot: [0.34, -0.28, -0.22],
    scrollSpin: [0.42, -0.9, 0.4],
    floatAmp: 0.12,
    floatDuration: 4.9,
  },
  {
    kind: 'vernierCaliper',
    side: -1,
    bandIndex: 4,
    palette: { primaryHex: 0xf4d18b, accentHex: 0x4b422d, metalHex: 0xcfd6de },
    initialRot: [0.16, 0.38, -0.14],
    scrollSpin: [-0.4, 1.05, 0.26],
    floatAmp: 0.13,
    floatDuration: 5.4,
  },
  {
    kind: 'goniometer',
    side: 1,
    bandIndex: 5,
    palette: { primaryHex: 0xf1766f, accentHex: 0xf4d18b, metalHex: 0xd9dee4 },
    initialRot: [0.28, -0.35, 0.16],
    scrollSpin: [0.55, -1.15, 0.42],
    floatAmp: 0.12,
    floatDuration: 5.0,
  },
  {
    kind: 'tSquare',
    side: -1,
    bandIndex: 6,
    palette: { primaryHex: 0x52c4c7, accentHex: 0x3a3a3a, metalHex: 0xf4d18b },
    initialRot: [0.2, 0.3, 0.2],
    scrollSpin: [0.36, 0.92, -0.3],
    floatAmp: 0.11,
    floatDuration: 5.3,
  },
  {
    kind: 'setSquare30',
    side: 1,
    bandIndex: 7,
    palette: { primaryHex: 0xf4be58, accentHex: 0x4a3d1f, metalHex: 0xe8edf2 },
    initialRot: [0.22, -0.45, -0.18],
    scrollSpin: [-0.46, -0.88, 0.34],
    floatAmp: 0.12,
    floatDuration: 4.7,
  },
  {
    kind: 'compass',
    side: -1,
    bandIndex: 8,
    palette: { primaryHex: 0xf1766f, accentHex: 0x3a3a3a, metalHex: 0xf4d18b },
    initialRot: [0.14, 0.36, -0.22],
    scrollSpin: [0.42, 1.0, 0.3],
    floatAmp: 0.13,
    floatDuration: 5.1,
  },
  {
    kind: 'protractor',
    side: 1,
    bandIndex: 9,
    palette: { primaryHex: 0x52c4c7, accentHex: 0x265f62, metalHex: 0xf4be58 },
    initialRot: [0.24, -0.32, 0.15],
    scrollSpin: [-0.4, -0.95, -0.28],
    floatAmp: 0.12,
    floatDuration: 5.6,
  },
  {
    kind: 'ruler',
    side: -1,
    bandIndex: 10,
    palette: { primaryHex: 0xf4d18b, accentHex: 0x3a3a3a, metalHex: 0x52c4c7 },
    initialRot: [0.3, 0.32, 0.18],
    scrollSpin: [0.38, 0.86, -0.34],
    floatAmp: 0.11,
    floatDuration: 5.0,
  },
  {
    kind: 'vernierCaliper',
    side: 1,
    bandIndex: 11,
    palette: { primaryHex: 0x52c4c7, accentHex: 0x234c4e, metalHex: 0xf4d18b },
    initialRot: [0.18, -0.36, 0.12],
    scrollSpin: [-0.36, -1.02, -0.25],
    floatAmp: 0.12,
    floatDuration: 5.3,
  },
];

const BAND_VERTICAL_SPACING = 4.15;
const CAMERA_FOV = 36;
const CAMERA_Z = 14;

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface GeometricalToolsCanvasProps {
  /** Reference to the scrolling page container for GSAP ScrollTrigger */
  scrollTargetRef: React.RefObject<HTMLElement | null>;
}

/**
 * Three.js + GSAP 3D Geometrical Tools Backdrop
 *
 * Renders 12 spatially separated, non-overlapping, non-adjacent procedural 3D
 * mathematical instruments (protractor, compass, 45° & 30° set squares, ruler,
 * vernier caliper, T-square, angle goniometer) at exact 25% visibility (opacity 0.25).
 * Driven smoothly by GSAP ScrollTrigger + subtle bounded floating motion.
 */
export function GeometricalToolsCanvas({
  scrollTargetRef,
}: GeometricalToolsCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === 'undefined') return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection (RoomEnvironment) for metallic brass/steel realism
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRenderTarget = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    );
    scene.environment = envRenderTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm key + cool hemisphere fill + rim light rig
    const hemiLight = new THREE.HemisphereLight(0xeef6ff, 0x3b3630, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.8);
    keyLight.position.set(8, 12, 14);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ee8eb, 0.9);
    rimLight.position.set(-10, -4, 8);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0, CAMERA_Z);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const maxAnisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy(),
      isSoftwareGl ? 2 : 8,
    );

    const toolAnchors: THREE.Group[] = [];
    const toolMeshes: THREE.Group[] = [];

    GEOMETRICAL_TOOL_SLOTS.forEach((slot) => {
      const anchor = new THREE.Group();
      const toolMesh = createGeometricalTool(
        slot.kind,
        slot.palette,
        maxAnisotropy,
        0.92,
      );
      toolMesh.rotation.set(
        slot.initialRot[0],
        slot.initialRot[1],
        slot.initialRot[2],
      );
      anchor.add(toolMesh);
      worldGroup.add(anchor);
      toolAnchors.push(anchor);
      toolMeshes.push(toolMesh);
    });

    const totalVerticalSpan =
      (GEOMETRICAL_TOOL_SLOTS.length - 1) * BAND_VERTICAL_SPACING;

    // Position tools strictly in outer left/right viewport margins with guaranteed separation
    const layoutToolsForViewport = () => {
      const width = window.innerWidth;
      const height = Math.max(window.innerHeight, 1);
      const aspect = width / height;

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);

      const visibleHeight =
        2 * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)) * CAMERA_Z;
      const visibleWidth = visibleHeight * aspect;

      // Keep tools tucked cleanly into outer margin gutters; gracefully shrink on narrow viewports
      const laneX =
        width >= 1280
          ? visibleWidth * 0.425
          : width >= 768
            ? visibleWidth * 0.44
            : visibleWidth * 0.41;

      const responsiveScale =
        width >= 1280 ? 1.05 : width >= 768 ? 0.82 : 0.56;

      GEOMETRICAL_TOOL_SLOTS.forEach((slot, idx) => {
        const anchor = toolAnchors[idx];
        const yPos = 1.6 - slot.bandIndex * BAND_VERTICAL_SPACING;
        const zDepth = slot.bandIndex % 2 === 0 ? -0.35 : 0.25;
        anchor.position.set(slot.side * laneX, yPos, zDepth);
        anchor.scale.setScalar(responsiveScale);
      });
    };

    layoutToolsForViewport();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // GSAP scroll + gentle floating choreography
    const scrollState = { progress: 0 };
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const gsapCtx = gsap.context(() => {
      // Smoothly bring canvas in to exact 25% visibility
      gsap.fromTo(
        container,
        { opacity: 0 },
        { opacity: 0.25, duration: 0.9, ease: 'power2.out' },
      );

      const triggerEl = scrollTargetRef.current ?? document.documentElement;

      // Master scroll-linked vertical travel across all 12 tool bands
      gsap.to(scrollState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? 0 : 1.15,
          invalidateOnRefresh: true,
        },
      });

      // Individual scroll-linked 3D orbital spins + bounded floating drift per tool
      GEOMETRICAL_TOOL_SLOTS.forEach((slot, idx) => {
        const mesh = toolMeshes[idx];

        if (!reducedMotion) {
          // Scroll-scrubbed 3D rotation
          gsap.to(mesh.rotation, {
            x: slot.initialRot[0] + slot.scrollSpin[0],
            y: slot.initialRot[1] + slot.scrollSpin[1],
            z: slot.initialRot[2] + slot.scrollSpin[2],
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.35,
            },
          });

          // Bounded sinusoidal hover float (amplitude <= 0.13 units — zero overlap possible)
          gsap.to(mesh.position, {
            y: slot.floatAmp,
            duration: slot.floatDuration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: (idx * 0.37) % 2.4,
          });
        }
      });
    });

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType !== 'mouse') return;
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      layoutToolsForViewport();
      ScrollTrigger.refresh();
      if (reducedMotion) {
        requestStaticRender();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // Frame pacing: GPU uses rAF; Software WebGL uses fenceSync afterDraw guard
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const updateCameraAndWorld = (dt: number) => {
      const targetCameraY = -(scrollState.progress * (totalVerticalSpan - 2.6));
      camera.position.y = reducedMotion
        ? targetCameraY
        : THREE.MathUtils.damp(camera.position.y, targetCameraY, 7.5, dt);

      if (!reducedMotion) {
        pointerCurrent.x = THREE.MathUtils.damp(
          pointerCurrent.x,
          pointerTarget.x,
          3.5,
          dt,
        );
        pointerCurrent.y = THREE.MathUtils.damp(
          pointerCurrent.y,
          pointerTarget.y,
          3.5,
          dt,
        );
        camera.position.x = pointerCurrent.x * 0.35;
        camera.rotation.y = -pointerCurrent.x * 0.022;
        camera.rotation.x = -pointerCurrent.y * 0.018;
      }
    };

    let renderBusy = false;
    let renderDirty = false;
    const requestStaticRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        updateCameraAndWorld(0.016);
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestStaticRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    const onReducedScroll = () => {
      if (reducedMotion) requestStaticRender();
    };

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      updateCameraAndWorld(dt);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (reducedMotion) {
      window.addEventListener('scroll', onReducedScroll, { passive: true });
      requestStaticRender();
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onReducedScroll);
      gsapCtx.revert();
      disposeObjectTree(worldGroup);
      envRenderTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, scrollTargetRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-25"
    />
  );
}
