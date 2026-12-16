// Browser-only: the Three.js scene behind the project gallery. Loaded with import() so
// neither three nor gsap reaches the server or the first page load.
import gsap from "gsap";
import * as THREE from "three";

import { STAGE_ENTER, STAGE_GLIDE } from "@/lib/motion";

const PANEL_W = 2.4;
const PANEL_H = 1.5;
const PANEL_D = 0.05;
const FOV = 32;
const CAMERA_Z = 4.5;
const DRAG_THRESHOLD = 6;

type Rgb = [number, number, number];

export type StageOptions = {
  canvas: HTMLCanvasElement;
  textures: HTMLCanvasElement[];
  background: Rgb;
  edge: Rgb;
  initial: number;
  /** A panel became the selected one (drag, click on a side panel). */
  onSelect: (index: number) => void;
  /** The selected panel was clicked. */
  onOpen: (index: number) => void;
  /** The graphics context was lost; the caller should fall back to the 2D view. */
  onLost: () => void;
};

export type Stage = {
  setIndex: (index: number) => void;
  /** Bring the selected panel to the camera and fade the rest. */
  enter: () => Promise<void>;
  exit: () => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
};

export function createStage(options: StageOptions): Stage {
  const { canvas, textures } = options;
  const count = textures.length;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
  const background = new THREE.Color().setRGB(...options.background, THREE.SRGBColorSpace);
  renderer.setClearColor(background);

  const scene = new THREE.Scene();
  const fog = new THREE.Fog(background, 4.6, 10.5);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
  const group = new THREE.Group();
  scene.add(group);

  const geometry = new THREE.BoxGeometry(PANEL_W, PANEL_H, PANEL_D);
  const edgeColor = new THREE.Color().setRGB(...options.edge, THREE.SRGBColorSpace);
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const disposables: { dispose: () => void }[] = [geometry];

  const panels = textures.map((source, index) => {
    const map = new THREE.CanvasTexture(source);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = anisotropy;
    const front = new THREE.MeshBasicMaterial({ map, transparent: true });
    const side = new THREE.MeshBasicMaterial({ color: edgeColor, transparent: true });
    disposables.push(map, front, side);
    // Box faces: +x, -x, +y, -y, +z (front), -z
    const mesh = new THREE.Mesh(geometry, [side, side, side, side, front, side]);
    mesh.userData["index"] = index;
    group.add(mesh);
    return { mesh, front, side, hover: 0 };
  });

  // Everything GSAP animates lives on this one object.
  const state = { scroll: options.initial + 2.2, dolly: 2.4, sway: 0, focus: 0 };
  // (declared before the first resize() so the camera fit can read it)
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let current = options.initial;
  let hovered = -1;
  let baseZ = CAMERA_Z;
  let frames = 0;
  let running = false;
  let entered = false;
  let disposed = false;
  let glide: gsap.core.Tween | null = null;
  let move: gsap.core.Timeline | null = null;
  let focusTween: gsap.core.Tween | null = null;

  // Render only while something is moving: every input or tween asks for a few more frames.
  const poke = () => {
    frames = 45;
  };

  const layout = () => {
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    const f = state.focus;
    for (let i = 0; i < panels.length; i++) {
      const panel = panels[i];
      if (!panel) continue;
      const d = i - state.scroll;
      const a = Math.abs(d);
      const sign = Math.sign(d);
      const near = Math.min(a, 1);
      const far = Math.max(a - 1, 0);
      const selected = Math.max(0, 1 - a);
      panel.hover += ((hovered === i ? 1 : 0) - panel.hover) * 0.15;
      const { mesh } = panel;
      mesh.position.x = sign * (near * 2.05 + far * 1.02) * (1 + f * 0.5 * (1 - selected));
      mesh.position.z = -near * 1.3 - far * 0.45 + selected * f * 2.1;
      mesh.rotation.y = -sign * near * 0.9;
      mesh.scale.setScalar(1 + panel.hover * 0.035 + selected * 0.02);
      const opacity = 1 - f * (1 - selected);
      panel.front.opacity = opacity;
      panel.side.opacity = opacity;
      mesh.visible = opacity > 0.01 && a < 5.5;
    }
    group.rotation.y = pointer.x * 0.1 + state.sway;
    group.rotation.x = -pointer.y * 0.04;
    camera.position.set(pointer.x * 0.45, 0.05 + pointer.y * 0.18, baseZ + state.dolly);
    camera.lookAt(0, 0, 0);
  };

  const tick = () => {
    if (frames <= 0) return;
    frames--;
    layout();
    renderer.render(scene, camera);
  };

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Pull the camera back on narrow screens so the selected panel always fits.
    const fitWidth = (PANEL_W / 2 + 0.3) / (Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * camera.aspect);
    baseZ = Math.max(CAMERA_Z, fitWidth);
    fog.near = baseZ + 0.4;
    fog.far = baseZ + 6.5;
    camera.updateProjectionMatrix();
    poke();
    if (!running) {
      layout();
      renderer.render(scene, camera);
    }
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const glideTo = (index: number) => {
    const target = Math.max(0, Math.min(count - 1, index));
    const direction = Math.sign(target - state.scroll);
    current = target;
    glide?.kill();
    move?.kill();
    glide = gsap.to(state, { scroll: target, duration: STAGE_GLIDE, ease: "power3.out", onUpdate: poke });
    // The camera pulls back and leans into the move, then settles on the new panel.
    move = gsap
      .timeline({ onUpdate: poke })
      .to(state, { dolly: 0.55, sway: direction * 0.07, duration: STAGE_GLIDE * 0.4, ease: "power2.out" })
      .to(state, { dolly: 0, sway: 0, duration: STAGE_GLIDE * 0.75, ease: "power3.inOut" });
  };

  // ── Pointer: hover, drag to browse, click to select or open ──
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const hit = (event: PointerEvent): number => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const first = raycaster.intersectObjects(group.children, false)[0];
    const index: unknown = first?.object.userData["index"];
    return typeof index === "number" ? index : -1;
  };

  let drag: { id: number; x: number; scroll: number; moved: boolean } | null = null;

  const onDown = (event: PointerEvent) => {
    if (state.focus > 0.01) return;
    drag = { id: event.pointerId, x: event.clientX, scroll: state.scroll, moved: false };
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      const over = drag?.moved ? -1 : hit(event);
      if (over !== hovered) {
        hovered = over;
        canvas.style.cursor = over >= 0 ? "pointer" : "grab";
      }
    }
    if (drag && drag.id === event.pointerId) {
      const dx = event.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > DRAG_THRESHOLD) {
        drag.moved = true;
        glide?.kill();
        move?.kill();
        canvas.setPointerCapture(event.pointerId);
        canvas.style.cursor = "grabbing";
      }
      if (drag.moved) {
        const perPanel = Math.max(180, canvas.clientWidth * 0.3);
        state.scroll = Math.max(-0.35, Math.min(count - 0.65, drag.scroll - dx / perPanel));
      }
    }
    poke();
  };
  const settle = (event: PointerEvent, clicked: boolean) => {
    if (!drag || drag.id !== event.pointerId) return;
    const { moved } = drag;
    drag = null;
    canvas.style.cursor = "grab";
    if (moved) {
      const target = Math.max(0, Math.min(count - 1, Math.round(state.scroll)));
      glideTo(target);
      options.onSelect(target);
    } else if (clicked) {
      const index = hit(event);
      if (index < 0) return;
      if (index === current) options.onOpen(index);
      else {
        glideTo(index);
        options.onSelect(index);
      }
    }
  };
  const onUp = (event: PointerEvent) => settle(event, true);
  const onCancel = (event: PointerEvent) => settle(event, false);
  const onLeave = () => {
    pointer.tx = 0;
    pointer.ty = 0;
    hovered = -1;
    poke();
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    options.onLost();
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.style.cursor = "grab";

  return {
    setIndex(index) {
      if (index !== current) glideTo(index);
    },
    enter() {
      return new Promise((resolve) => {
        focusTween?.kill();
        focusTween = gsap.to(state, {
          focus: 1,
          duration: STAGE_ENTER,
          ease: "power3.inOut",
          onUpdate: poke,
          onComplete: resolve,
        });
      });
    },
    exit() {
      focusTween?.kill();
      focusTween = gsap.to(state, { focus: 0, duration: STAGE_ENTER, ease: "power3.out", onUpdate: poke });
    },
    setRunning(next) {
      if (disposed || next === running) return;
      running = next;
      if (next) {
        gsap.ticker.add(tick);
        poke();
        if (!entered) {
          // First time on screen: the panels glide in from the side as the camera pushes in.
          entered = true;
          gsap.to(state, { scroll: current, dolly: 0, duration: 1.6, ease: "power3.out", onUpdate: poke });
        }
      } else {
        gsap.ticker.remove(tick);
      }
    },
    dispose() {
      disposed = true;
      running = false;
      gsap.ticker.remove(tick);
      gsap.killTweensOf(state);
      move?.kill();
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.style.cursor = "";
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}
