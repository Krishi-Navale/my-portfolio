import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type CoreMode = 'assemble' | 'explode' | 'pulse';

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

const MOTE_VS = /* glsl */ `
  uniform float uTime;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.35 + aPhase * 6.28) * 0.25;
    p.x += cos(uTime * 0.25 + aPhase * 6.28) * 0.18;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(24.0 / max(1.0, -mv.z), 1.5, 4.5);
    vAlpha = 0.22 + 0.18 * sin(uTime * 0.8 + aPhase * 10.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const MOTE_FS = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d) * vAlpha;
    gl_FragColor = vec4(1.0, 0.84, 0.68, a);
  }
`;

export class KineticCoreScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private envRT: THREE.WebGLRenderTarget;
  private clock = new THREE.Clock();
  private isSoftwareGl: boolean;
  private reducedMotion: boolean;
  private isMobile: boolean;

  private sculptureGroup = new THREE.Group();
  private blades: THREE.Mesh[] = [];
  private orbitRings: THREE.Mesh[] = [];
  private coreShaft: THREE.Mesh;
  private moteMat: THREE.ShaderMaterial;

  private disposables: Array<{ dispose: () => void }> = [];
  private frameId = 0;
  private active = true;
  private destroyed = false;
  private mode: CoreMode = 'assemble';

  private targetPointer = { x: 0, y: 0 };
  private currentPointer = { x: 0, y: 0 };
  private scrollTarget = 0;
  private scrollCurrent = 0;
  private explodeFactor = 0;
  private waveBoost = 0;

  private onContextLostCb?: () => void;

  constructor(container: HTMLElement, onContextLost?: () => void) {
    this.container = container;
    this.onContextLostCb = onContextLost;
    this.isSoftwareGl = detectSoftwareWebGL();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isMobile = window.innerWidth < 768;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2)
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';

    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.addEventListener('webglcontextlost', this.handleContextLost);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0908);
    this.scene.fog = new THREE.FogExp2(0x0b0908, 0.045);

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    this.camera.position.set(0, 0.25, this.isMobile ? 9.5 : 7.8);

    // Calibrated studio reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRT = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Warm/Cool 3-point Gallery Lighting Rig
    const keyLight = new THREE.DirectionalLight(0xffe7cf, 2.4);
    keyLight.position.set(5, 6, 4);
    this.scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0x9ab4e8, 0x16110e, 0.95);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xff6b2c, 2.2);
    rimLight.position.set(-5, -2, -4);
    this.scene.add(rimLight);

    const softAccent = new THREE.PointLight(0xffb224, 3.2, 14);
    softAccent.position.set(2.4, 1.8, 3.2);
    this.scene.add(softAccent);

    // Anchor architectural sculpture to right half on desktop, centered subtly on mobile
    this.sculptureGroup.position.set(this.isMobile ? 0 : 1.95, 0.0, 0);
    this.sculptureGroup.rotation.z = -0.22;
    this.scene.add(this.sculptureGroup);

    // 1. Central Turned Titanium Axis Spine (LatheGeometry)
    const lathePts = [
      new THREE.Vector2(0.0, -2.55),
      new THREE.Vector2(0.14, -2.55),
      new THREE.Vector2(0.14, -2.35),
      new THREE.Vector2(0.08, -2.25),
      new THREE.Vector2(0.08, 2.25),
      new THREE.Vector2(0.14, 2.35),
      new THREE.Vector2(0.14, 2.55),
      new THREE.Vector2(0.0, 2.55),
    ];
    const shaftGeo = new THREE.LatheGeometry(lathePts, 32);
    const shaftMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d2cb,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.8,
      anisotropy: 0.85,
    });
    this.coreShaft = new THREE.Mesh(shaftGeo, shaftMat);
    this.sculptureGroup.add(this.coreShaft);
    this.disposables.push(shaftGeo, shaftMat);

    // 2. Sculpted Chamfered Architectural Louver Shape (ExtrudeGeometry)
    const bladeShape = new THREE.Shape();
    const bw = 1.45;
    const bd = 0.72;
    const r = 0.12;
    bladeShape.moveTo(-bw + r, -bd);
    bladeShape.lineTo(bw - r, -bd);
    bladeShape.quadraticCurveTo(bw, -bd, bw, -bd + r);
    bladeShape.lineTo(bw, bd - r);
    bladeShape.quadraticCurveTo(bw, bd, bw - r, bd);
    bladeShape.lineTo(-bw + r, bd);
    bladeShape.quadraticCurveTo(-bw, bd, -bw, bd - r);
    bladeShape.lineTo(-bw, -bd + r);
    bladeShape.quadraticCurveTo(-bw, -bd, -bw + r, -bd);

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    bladeGeo.center();
    bladeGeo.rotateX(Math.PI / 2);

    const satinObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x181412,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      anisotropy: 0.75,
    });

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xffb224,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.85,
      emissive: new THREE.Color(0x4a1805),
      emissiveIntensity: 0.35,
    });

    const emberAccentMat = new THREE.MeshPhysicalMaterial({
      color: 0xff5a1f,
      metalness: 0.78,
      roughness: 0.24,
      clearcoat: 0.9,
      emissive: new THREE.Color(0x3a0e02),
      emissiveIntensity: 0.45,
    });

    this.disposables.push(bladeGeo, satinObsidianMat, brushedGoldMat, emberAccentMat);

    const bladeCount = 22;
    for (let i = 0; i < bladeCount; i++) {
      const mat =
        i === 10 || i === 11
          ? emberAccentMat
          : i % 5 === 0
            ? brushedGoldMat
            : satinObsidianMat;
      const mesh = new THREE.Mesh(bladeGeo, mat);
      const yPos = ((i / (bladeCount - 1)) - 0.5) * 4.1;
      // Taper profile like a sculpted architectural silhouette
      const normalized = Math.abs(i / (bladeCount - 1) - 0.5) * 2;
      const profileScale = 1.08 - normalized * 0.42;

      mesh.position.set(0, yPos, 0);
      mesh.scale.set(profileScale, 1, profileScale);
      mesh.rotation.y = i * 0.24;
      this.sculptureGroup.add(mesh);
      this.blades.push(mesh);
    }

    // 3. Two Ultra-Fine Precision Calibrated Orbital Rings
    const ringSpecs = [
      { radius: 2.35, tube: 0.011, color: 0x9c948c, tilt: new THREE.Euler(Math.PI / 2.6, 0.25, 0) },
      { radius: 2.68, tube: 0.012, color: 0xffb224, tilt: new THREE.Euler(-Math.PI / 3.2, -0.35, 0.2) },
    ];
    for (const spec of ringSpecs) {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 128);
      const rMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: 0.92,
        roughness: 0.22,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.copy(spec.tilt);
      this.sculptureGroup.add(rMesh);
      this.orbitRings.push(rMesh);
      this.disposables.push(rGeo, rMat);
    }

    // 4. Restrained Subtle Ambient Light Motes (zero neon clutter)
    const moteCount = this.isMobile ? 80 : 150;
    const mPos = new Float32Array(moteCount * 3);
    const mPhase = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      mPos[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 11;
      mPos[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 7.5;
      mPos[i * 3 + 2] = (((i * 19) % 100) / 100 - 0.5) * 5 - 1.0;
      mPhase[i] = ((i * 29) % 100) / 100;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
    mGeo.setAttribute('aPhase', new THREE.BufferAttribute(mPhase, 1));
    this.moteMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: MOTE_VS,
      fragmentShader: MOTE_FS,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(mGeo, this.moteMat);
    this.scene.add(motes);
    this.disposables.push(mGeo, this.moteMat);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.scheduleNextTick();
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    this.active = false;
    this.cancelLoop();
    this.onContextLostCb?.();
  };

  public triggerShockwave() {
    this.waveBoost = 1.0;
  }

  public setPointer(nx: number, ny: number) {
    this.targetPointer.x = THREE.MathUtils.clamp(nx, -1, 1);
    this.targetPointer.y = THREE.MathUtils.clamp(ny, -1, 1);
  }

  public setScrollProgress(p: number) {
    this.scrollTarget = THREE.MathUtils.clamp(p, 0, 1);
  }

  public setMode(mode: CoreMode) {
    this.mode = mode;
    if (mode === 'pulse') {
      this.waveBoost = 1.0;
    }
  }

  public setActive(isActive: boolean) {
    if (this.destroyed || isActive === this.active) return;
    this.active = isActive;
    if (isActive) {
      this.clock.getDelta();
      this.scheduleNextTick();
    } else {
      this.cancelLoop();
    }
  }

  public resize() {
    if (this.destroyed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.isMobile = width < 768;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2)
    );
  }

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.destroyed || !this.active) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private cancelLoop() {
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
  }

  private scheduleNextTick() {
    if (this.destroyed || !this.active) return;
    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  }

  private tick = () => {
    if (this.destroyed || !this.active) return;

    const delta = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.reducedMotion ? 0 : this.clock.getElapsedTime();

    this.currentPointer.x = THREE.MathUtils.damp(this.currentPointer.x, this.targetPointer.x, 4.5, delta);
    this.currentPointer.y = THREE.MathUtils.damp(this.currentPointer.y, this.targetPointer.y, 4.5, delta);
    this.scrollCurrent = THREE.MathUtils.damp(this.scrollCurrent, this.scrollTarget, 5.5, delta);
    this.waveBoost = THREE.MathUtils.damp(this.waveBoost, this.mode === 'pulse' ? 0.65 : 0, 3.0, delta);

    const targetExplode = this.mode === 'explode' ? 1.0 : this.scrollCurrent * 0.45;
    this.explodeFactor = THREE.MathUtils.damp(this.explodeFactor, targetExplode, 4.2, delta);

    this.moteMat.uniforms.uTime.value = elapsed;

    // Gentle, restrained gallery camera parallax
    const baseX = this.isMobile ? 0 : 1.95;
    this.sculptureGroup.position.x = THREE.MathUtils.damp(this.sculptureGroup.position.x, baseX, 4.5, delta);
    this.sculptureGroup.position.y = THREE.MathUtils.damp(
      this.sculptureGroup.position.y,
      -this.scrollCurrent * 0.9,
      4.5,
      delta
    );

    const baseZ = this.isMobile ? 9.5 : 7.8;
    this.camera.position.x = THREE.MathUtils.damp(
      this.camera.position.x,
      this.currentPointer.x * 0.42,
      4.0,
      delta
    );
    this.camera.position.y = THREE.MathUtils.damp(
      this.camera.position.y,
      0.25 + this.currentPointer.y * 0.28,
      4.0,
      delta
    );
    this.camera.position.z = THREE.MathUtils.damp(
      this.camera.position.z,
      baseZ + this.scrollCurrent * 0.6,
      4.0,
      delta
    );
    this.camera.lookAt(baseX * 0.35, this.sculptureGroup.position.y * 0.4, 0);

    if (!this.reducedMotion) {
      const count = this.blades.length;
      const baseSpacing = 4.1 * (1 + this.explodeFactor * 0.42);
      for (let i = 0; i < count; i++) {
        const blade = this.blades[i];
        const t = i / (count - 1) - 0.5;
        blade.position.y = t * baseSpacing;
        // Hypnotic silky helical harmonic motion
        const wave = Math.sin(elapsed * 1.15 - i * 0.28) * (0.34 + this.waveBoost * 0.45);
        blade.rotation.y =
          i * 0.22 +
          elapsed * 0.14 +
          wave +
          this.currentPointer.x * 0.25 +
          this.scrollCurrent * 0.9;
      }

      this.coreShaft.scale.y = 1 + this.explodeFactor * 0.35;

      this.orbitRings.forEach((ring, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ring.rotation.z += delta * 0.12 * dir;
        ring.rotation.y = this.currentPointer.x * 0.2;
      });
    }

    this.renderer.render(this.scene, this.camera);

    if (!this.reducedMotion) {
      this.scheduleNextTick();
    }
  };

  public destroy() {
    this.destroyed = true;
    this.active = false;
    this.cancelLoop();
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);
    for (const item of this.disposables) {
      item.dispose();
    }
    this.envRT.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
