import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const PART_INFO = {
    case: {
        label: 'Boîtier & flux d’air',
        detail: 'Choisi d’abord pour respirer sans hurler : façade bois ouverte, mesh perforé ou double vitrage bien ventilé.'
    },
    gpu: {
        label: 'Carte graphique',
        detail: 'Dimensionnée selon votre écran (1080p, 1440p ou 4K) pour éviter de payer 300 € de puissance inutilisée.'
    },
    cooler: {
        label: 'Refroidissement CPU (AIO)',
        detail: 'Courbes de pompe et ventilateurs réglées dans le BIOS : calme sur le bureau, température contenue en jeu.'
    },
    ram: {
        label: 'Mémoire DDR5',
        detail: 'Dual-channel assorti et profil XMP / EXPO activé dès le premier démarrage (souvent oublié sur les PC montés vite).'
    },
    mobo: {
        label: 'Carte mère & câblage',
        detail: 'BIOS mis à jour, étage d’alimentation adapté au CPU et faisceaux rangés derrière le plateau pour un flux propre.'
    },
    psu: {
        label: 'Alimentation & chambre basse',
        detail: 'Modèle fiable et certifié, jamais sacrifié pour gratter 20 € : c’est la pièce qui protège tout le reste.'
    }
};

const THEMES = {
    noyer: {
        shell: 0x1c1c1e,
        shellRough: 0.56,
        shellMetal: 0.35,
        interior: 0x161618,
        fanFrame: 0x222226,
        fanBlade: 0x2c2c32,
        led: 0xf28c45,
        ledIntensity: 0.9,
        gpuBody: 0x26262a,
        gpuAccent: 0xc97b42,
        coolerBody: 0x1e1e22,
        coolerAccent: 0xf28c45,
        ramBody: 0x2b2b30,
        moboBase: '#191b1f',
        moboTrace: '#5b432d',
        heatsink: 0x34363c,
        glassColor: 0xdce4ea,
        glassOpacity: 0.09,
        accentButton: 0xc98a4b,
        woodSlats: true,
        meshFront: false,
        panoramic: false
    },
    blanc: {
        shell: 0xe6e4de,
        shellRough: 0.34,
        shellMetal: 0.18,
        interior: 0xdad7cf,
        fanFrame: 0xf0eee8,
        fanBlade: 0xf5f5f2,
        led: 0x62b4ff,
        ledIntensity: 1.05,
        gpuBody: 0xebeae5,
        gpuAccent: 0x62b4ff,
        coolerBody: 0xeceae4,
        coolerAccent: 0x62b4ff,
        ramBody: 0xe4e2dc,
        moboBase: '#d8d6d0',
        moboTrace: '#9e9c96',
        heatsink: 0xd0cec8,
        glassColor: 0xffffff,
        glassOpacity: 0.07,
        accentButton: 0x6c727a,
        woodSlats: false,
        meshFront: false,
        panoramic: true
    },
    mesh: {
        shell: 0x191a1d,
        shellRough: 0.62,
        shellMetal: 0.42,
        interior: 0x121316,
        fanFrame: 0x1d1e22,
        fanBlade: 0x28292e,
        led: 0xf25c24,
        ledIntensity: 1.1,
        gpuBody: 0x202126,
        gpuAccent: 0xf25c24,
        coolerBody: 0x1c1d21,
        coolerAccent: 0xf25c24,
        ramBody: 0x24252a,
        moboBase: '#151619',
        moboTrace: '#4e3528',
        heatsink: 0x2c2e34,
        glassColor: 0xcfd6de,
        glassOpacity: 0.10,
        accentButton: 0xf25c24,
        woodSlats: false,
        meshFront: true,
        panoramic: false
    }
};

function makePcbTexture(baseHex, traceHex) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = traceHex;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    for (let i = 0; i < 28; i++) {
        const y = 18 + i * 17;
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(140 + (i % 5) * 28, y);
        ctx.lineTo(180 + (i % 5) * 28, y + (i % 2 === 0 ? 18 : -18));
        ctx.lineTo(490, y + (i % 2 === 0 ? 18 : -18));
        ctx.stroke();
    }

    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#ffffff';
    for (let x = 24; x < 490; x += 64) {
        for (let y = 24; y < 490; y += 64) {
            ctx.fillRect(x, y, 4, 4);
        }
    }

    ctx.globalAlpha = 0.65;
    ctx.font = '600 18px monospace';
    ctx.fillStyle = traceHex;
    ctx.fillText('ATX / DDR5', 34, 480);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function makeWoodTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6c4529';
    ctx.fillRect(0, 0, 128, 512);
    for (let x = 0; x < 128; x += 3) {
        const tone = (Math.sin(x * 0.25) * 14 + (x % 7) * 2) | 0;
        ctx.fillStyle = `rgb(${108 + tone}, ${69 + Math.round(tone * 0.62)}, ${41 + Math.round(tone * 0.4)})`;
        ctx.fillRect(x, 0, 2, 512);
    }
    ctx.fillStyle = 'rgba(28, 15, 6, 0.25)';
    for (let i = 0; i < 40; i++) {
        ctx.fillRect(0, (i * 13) % 512, 128, 1);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function makePsuLabelTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#19191b';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#3a3834';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 236, 108);
    ctx.fillStyle = '#f25c24';
    ctx.fillRect(24, 28, 12, 72);
    ctx.fillStyle = '#f2f0ea';
    ctx.font = 'bold 34px monospace';
    ctx.fillText('750W', 50, 66);
    ctx.fillStyle = '#969187';
    ctx.font = '600 18px monospace';
    ctx.fillText('80+ GOLD  ATX 3.1', 50, 96);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function makeGpuBackplateTexture(isLight) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = isLight ? '#d8d5ce' : '#26282e';
    ctx.fillRect(0, 0, 512, 192);
    // Ventilation cutout grille on right end
    ctx.fillStyle = isLight ? '#2c2b27' : '#0f1013';
    for (let x = 340; x < 484; x += 22) {
        ctx.fillRect(x, 26, 12, 140);
    }
    // Hairline brushed accent
    ctx.fillStyle = isLight ? '#5a6068' : '#f25c24';
    ctx.fillRect(26, 152, 92, 6);
    ctx.fillStyle = isLight ? '#1f1e1c' : '#e6e4de';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('GEFORCE RTX', 26, 134);
    ctx.strokeStyle = isLight ? '#bcb8ae' : '#3a3d45';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function makeStudioEnv(renderer) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b1a18);
    const panelMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const panelMat2 = new THREE.MeshBasicMaterial({ color: 0xffd7b8 });
    const panelMat3 = new THREE.MeshBasicMaterial({ color: 0xaad4ff });
    const top = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), panelMat1);
    top.position.set(0, 6, 0);
    top.rotation.x = Math.PI / 2;
    const key = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), panelMat2);
    key.position.set(7, 3, 6);
    key.lookAt(0, 0, 0);
    const rim = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), panelMat3);
    rim.position.set(-7, 2, -5);
    rim.lookAt(0, 0, 0);
    scene.add(top, key, rim);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(scene, 0.04).texture;
    pmrem.dispose();
    return env;
}

export function initPc3d() {
    const mount = document.getElementById('pc3d-mount');
    const stage = document.getElementById('pc3d-stage');
    const readoutName = document.getElementById('pc3d-part-name');
    const readoutText = document.getElementById('pc3d-part-text');
    const fallback = document.getElementById('pc3d-fallback');
    if (!mount || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
        stage.classList.add('is-fallback');
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    scene.environment = makeStudioEnv(renderer);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    const defaultCamPos = new THREE.Vector3(3.85, 1.38, 4.45);
    const defaultDist = defaultCamPos.length();
    let targetDist = defaultDist;
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.55;
    controls.maxPolarAngle = 1.72;
    controls.target.set(0, -0.04, 0);
    controls.update();

    // Lighting rig: warm key, crisp neutral top fill, cool rim
    const hemi = new THREE.HemisphereLight(0xf2efe6, 0x1c1b18, 0.85);
    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(4.5, 5.8, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const sc = 3.2;
    keyLight.shadow.camera.left = -sc;
    keyLight.shadow.camera.right = sc;
    keyLight.shadow.camera.top = sc;
    keyLight.shadow.camera.bottom = -sc;
    keyLight.shadow.bias = -0.0005;

    const rimLight = new THREE.DirectionalLight(0xaad4ff, 0.9);
    rimLight.position.set(-5, 3.2, -3.5);
    const innerLight = new THREE.PointLight(0xf28c45, 3.0, 4.6, 1.4);
    innerLight.position.set(0.15, 0.35, 0.25);
    scene.add(hemi, keyLight, rimLight, innerLight);

    // Matte ESD desk shadow receiver
    const floor = new THREE.Mesh(
        new THREE.CircleGeometry(4.4, 48),
        new THREE.ShadowMaterial({ opacity: 0.34 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.36;
    floor.receiveShadow = true;
    scene.add(floor);

    // Shared materials (mutated smoothly when switching style)
    const mats = {
        shell: new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.56, metalness: 0.35 }),
        interior: new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.65, metalness: 0.25 }),
        fanFrame: new THREE.MeshStandardMaterial({ color: 0x222226, roughness: 0.52, metalness: 0.2 }),
        fanBlade: new THREE.MeshStandardMaterial({ color: 0x2c2c32, roughness: 0.42, metalness: 0.15 }),
        led: new THREE.MeshStandardMaterial({ color: 0xf28c45, emissive: 0xf28c45, emissiveIntensity: 0.9, roughness: 0.2 }),
        gpuBody: new THREE.MeshStandardMaterial({ color: 0x26262a, roughness: 0.36, metalness: 0.58 }),
        gpuAccent: new THREE.MeshStandardMaterial({ color: 0xc97b42, emissive: 0xc97b42, emissiveIntensity: 0.65, roughness: 0.25 }),
        coolerBody: new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: 0.34, metalness: 0.52 }),
        coolerAccent: new THREE.MeshStandardMaterial({ color: 0xf28c45, emissive: 0xf28c45, emissiveIntensity: 0.95, roughness: 0.2 }),
        ramBody: new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.32, metalness: 0.62 }),
        heatsink: new THREE.MeshStandardMaterial({ color: 0x34363c, roughness: 0.3, metalness: 0.7 }),
        gpuPlate: new THREE.MeshStandardMaterial({ map: makeGpuBackplateTexture(false), roughness: 0.38, metalness: 0.5 }),
        copper: new THREE.MeshStandardMaterial({ color: 0xc4733a, roughness: 0.34, metalness: 0.85 }),
        wood: new THREE.MeshStandardMaterial({ map: makeWoodTexture(), roughness: 0.72, metalness: 0.05 }),
        cable: new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.85, metalness: 0.08 }),
        mobo: new THREE.MeshStandardMaterial({ map: makePcbTexture('#191b1f', '#5b432d'), roughness: 0.68, metalness: 0.15 }),
        psuLabel: new THREE.MeshStandardMaterial({ map: makePsuLabelTexture(), roughness: 0.55, metalness: 0.15 }),
        glass: new THREE.MeshPhysicalMaterial({
            color: 0xdce4ea,
            transparent: true,
            opacity: 0.14,
            roughness: 0.06,
            metalness: 0.1,
            depthWrite: false
        }),
        trim: new THREE.MeshStandardMaterial({ color: 0x0f0f11, roughness: 0.45, metalness: 0.4 }),
        powerBtn: new THREE.MeshStandardMaterial({ color: 0xc98a4b, roughness: 0.28, metalness: 0.82 })
    };

    const root = new THREE.Group();
    scene.add(root);

    const explodeTargets = [];
    const spinningFans = [];
    const pickGroups = [];

    const railMat = new THREE.LineDashedMaterial({
        color: 0xf25c24,
        dashSize: 0.08,
        gapSize: 0.06,
        transparent: true,
        opacity: 0
    });
    const railGroup = new THREE.Group();
    root.add(railGroup);

    function registerPart(group, key, explodeVec) {
        group.userData.partKey = key;
        group.traverse(obj => {
            if (obj.isMesh) {
                obj.userData.partKey = key;
                obj.castShadow = obj.material !== mats.glass;
                obj.receiveShadow = true;
            }
        });
        const offset = new THREE.Vector3(...explodeVec);
        explodeTargets.push({ group, base: group.position.clone(), offset });
        pickGroups.push({ group, key });
        if (offset.lengthSq() > 0.01) {
            const box = new THREE.Box3().setFromObject(group);
            const anchor = box.getCenter(new THREE.Vector3());
            const end = anchor.clone().add(offset);
            const lineGeo = new THREE.BufferGeometry().setFromPoints([anchor, end]);
            const line = new THREE.Line(lineGeo, railMat);
            line.computeLineDistances();
            railGroup.add(line);
        }
        return group;
    }

    function createFan(radius, depth, withRing = true) {
        const g = new THREE.Group();
        const housing = new THREE.Mesh(
            new THREE.CylinderGeometry(radius, radius, depth, 24, 1, true),
            mats.fanFrame
        );
        housing.rotation.x = Math.PI / 2;
        g.add(housing);

        const outerSq = new THREE.Shape();
        const s = radius * 1.04;
        outerSq.moveTo(-s, -s);
        outerSq.lineTo(s, -s);
        outerSq.lineTo(s, s);
        outerSq.lineTo(-s, s);
        outerSq.closePath();
        const hole = new THREE.Path();
        hole.absarc(0, 0, radius * 0.92, 0, Math.PI * 2, true);
        outerSq.holes.push(hole);
        const frame = new THREE.Mesh(
            new THREE.ExtrudeGeometry(outerSq, { depth, bevelEnabled: false }),
            mats.fanFrame
        );
        frame.position.z = -depth / 2;
        g.add(frame);

        if (withRing) {
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(radius * 0.88, radius * 0.045, 8, 32),
                mats.led
            );
            ring.position.z = depth * 0.35;
            g.add(ring);
        }

        const rotor = new THREE.Group();
        const hub = new THREE.Mesh(
            new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, depth * 0.72, 16),
            mats.fanBlade
        );
        hub.rotation.x = Math.PI / 2;
        rotor.add(hub);

        const bladeGeo = new THREE.BoxGeometry(radius * 0.62, radius * 0.16, 0.015);
        for (let i = 0; i < 7; i++) {
            const angle = (i / 7) * Math.PI * 2;
            const b = new THREE.Mesh(bladeGeo, mats.fanBlade);
            b.position.set(Math.cos(angle) * radius * 0.52, Math.sin(angle) * radius * 0.52, 0);
            b.rotation.z = angle + 0.15;
            b.rotation.x = 0.42;
            rotor.add(b);
        }
        g.add(rotor);
        spinningFans.push(rotor);
        return g;
    }

    // 1. Main chassis shell
    const caseGroup = new THREE.Group();
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.06, 1.24), mats.shell);
    bottom.position.set(0, -1.21, 0);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.06, 1.24), mats.shell);
    top.position.set(0, 1.21, 0);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.42, 1.24), mats.shell);
    back.position.set(-1.245, 0, 0);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(2.49, 2.38, 0.05), mats.interior);
    tray.position.set(0, 0, -0.595);

    // Top I/O detail
    const pwrBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 18), mats.powerBtn);
    pwrBtn.position.set(1.06, 1.25, 0.34);
    const usbc = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.015, 0.035), mats.trim);
    usbc.position.set(0.9, 1.245, 0.34);

    // 4 machined feet
    const footGeo = new THREE.CylinderGeometry(0.11, 0.095, 0.12, 18);
    [[-1.0, -0.44], [-1.0, 0.44], [1.0, -0.44], [1.0, 0.44]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(footGeo, mats.trim);
        foot.position.set(fx, -1.30, fz);
        caseGroup.add(foot);
    });

    // PSU shroud divider
    const shroudTop = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.04, 1.15), mats.interior);
    shroudTop.position.set(0, -0.74, 0.01);
    caseGroup.add(bottom, top, back, tray, pwrBtn, usbc, shroudTop);
    root.add(registerPart(caseGroup, 'case', [0, 0, 0]));

    // 2. Front panel variants (morphs live)
    const frontGroup = new THREE.Group();
    const woodPanel = new THREE.Group();
    const woodBack = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.38, 1.22), mats.shell);
    woodBack.position.set(1.25, 0, 0);
    woodPanel.add(woodBack);
    for (let i = 0; i < 9; i++) {
        const z = -0.48 + i * 0.12;
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.085, 2.28, 0.068), mats.wood);
        slat.position.set(1.30, 0, z);
        woodPanel.add(slat);
    }

    const meshPanel = new THREE.Group();
    const meshFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.38, 1.22), mats.interior);
    meshFrame.position.set(1.25, 0, 0);
    meshPanel.add(meshFrame);
    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 5; col++) {
            const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.shell);
            prism.scale.set(0.45, 1.25, 1.25);
            prism.position.set(1.29, -0.96 + row * 0.215, -0.44 + col * 0.22);
            meshPanel.add(prism);
        }
    }

    const frontGlassPanel = new THREE.Group();
    const fgPane = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.34, 1.18), mats.glass);
    fgPane.position.set(1.26, 0, 0);
    const fgStrip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.2, 0.025), mats.led);
    fgStrip.position.set(1.23, 0, 0.56);
    frontGlassPanel.add(fgPane, fgStrip);

    frontGroup.add(woodPanel, meshPanel, frontGlassPanel);
    root.add(registerPart(frontGroup, 'case', [0.58, 0, 0]));

    // 3. Removable tempered glass side panel (+Z) with slim vertical corner bezels
    const sideGlass = new THREE.Group();
    const pane = new THREE.Mesh(new THREE.BoxGeometry(2.49, 2.36, 0.035), mats.glass);
    pane.position.set(0, 0, 0.60);
    const edgeTop = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.03, 0.042), mats.trim);
    edgeTop.position.set(0, 1.18, 0.60);
    const edgeBot = edgeTop.clone();
    edgeBot.position.y = -1.18;
    const edgeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.38, 0.042), mats.trim);
    edgeLeft.position.set(-1.24, 0, 0.60);
    const edgeRight = edgeLeft.clone();
    edgeRight.position.x = 1.24;
    sideGlass.add(pane, edgeTop, edgeBot, edgeLeft, edgeRight);
    root.add(registerPart(sideGlass, 'case', [0, 0, 0.86]));

    // 4. Motherboard (ATX PCB + heatsinks + PCIe shield)
    const moboGroup = new THREE.Group();
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.48, 0.045), mats.mobo);
    pcb.position.set(-0.34, 0.14, -0.52);
    const vrmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 0.14), mats.heatsink);
    vrmLeft.position.set(-0.88, 0.44, -0.44);
    const vrmTop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.12), mats.heatsink);
    vrmTop.position.set(-0.42, 0.77, -0.45);
    const m2Shield = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.12, 0.04), mats.heatsink);
    m2Shield.position.set(-0.32, 0.04, -0.48);
    const pcieSlot = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.055, 0.08), mats.copper);
    pcieSlot.position.set(-0.34, -0.18, -0.46);
    moboGroup.add(pcb, vrmLeft, vrmTop, m2Shield, pcieSlot);
    root.add(registerPart(moboGroup, 'mobo', [0, 0, -0.32]));

    // 5. DDR5 RAM (2 sticks)
    const ramGroup = new THREE.Group();
    [0.03, 0.115].forEach(rx => {
        const stick = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.48, 0.13), mats.ramBody);
        stick.position.set(rx, 0.42, -0.43);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.46, 0.018), mats.led);
        cap.position.set(rx, 0.42, -0.36);
        ramGroup.add(stick, cap);
    });
    root.add(registerPart(ramGroup, 'ram', [0.14, 0.08, 0.46]));

    // 6. GPU (massive triple-fan flagship + braided power cable)
    const gpuGroup = new THREE.Group();
    const shroud = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.25, 0.56), mats.gpuBody);
    shroud.position.set(-0.18, -0.22, -0.16);
    const backplate = new THREE.Mesh(
        new THREE.BoxGeometry(1.57, 0.03, 0.56),
        [mats.heatsink, mats.heatsink, mats.gpuPlate, mats.heatsink, mats.heatsink, mats.heatsink]
    );
    backplate.position.set(-0.18, -0.085, -0.16);
    const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.032, 0.02), mats.gpuAccent);
    gpuStrip.position.set(-0.18, -0.19, 0.125);
    const finStack = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.15, 0.52), mats.copper);
    finStack.position.set(-0.18, -0.24, -0.16);
    gpuGroup.add(finStack, shroud, backplate, gpuStrip);

    [-0.64, -0.18, 0.28].forEach(fx => {
        const f = createFan(0.20, 0.03, false);
        f.rotation.x = Math.PI / 2;
        f.position.set(fx, -0.35, -0.16);
        gpuGroup.add(f);
    });

    const gpuCableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.18, -0.20, 0.12),
        new THREE.Vector3(0.22, -0.36, 0.24),
        new THREE.Vector3(0.24, -0.58, 0.14),
        new THREE.Vector3(0.22, -0.74, -0.14)
    ]);
    gpuGroup.add(new THREE.Mesh(new THREE.TubeGeometry(gpuCableCurve, 20, 0.028, 8, false), mats.cable));
    root.add(registerPart(gpuGroup, 'gpu', [0, -0.10, 0.56]));

    // 7. CPU AIO Pump Block + braided tubes + top radiator & fans
    const coolerPumpGroup = new THREE.Group();
    const block = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.16, 28), mats.coolerBody);
    block.rotation.x = Math.PI / 2;
    block.position.set(-0.34, 0.42, -0.41);
    const pumpRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.014, 10, 32), mats.coolerAccent);
    pumpRing.position.set(-0.34, 0.42, -0.325);
    coolerPumpGroup.add(block, pumpRing);

    const hose1 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.20, 0.40, -0.38),
        new THREE.Vector3(0.26, 0.28, -0.16),
        new THREE.Vector3(0.56, 0.62, -0.10),
        new THREE.Vector3(0.68, 0.99, -0.10)
    ]);
    const hose2 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.20, 0.46, -0.40),
        new THREE.Vector3(0.32, 0.36, -0.22),
        new THREE.Vector3(0.62, 0.66, -0.18),
        new THREE.Vector3(0.72, 0.99, -0.18)
    ]);
    coolerPumpGroup.add(
        new THREE.Mesh(new THREE.TubeGeometry(hose1, 24, 0.026, 8, false), mats.coolerBody),
        new THREE.Mesh(new THREE.TubeGeometry(hose2, 24, 0.026, 8, false), mats.coolerBody)
    );
    root.add(registerPart(coolerPumpGroup, 'cooler', [0, 0.06, 0.44]));

    const radGroup = new THREE.Group();
    const rad = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.11, 0.58), mats.coolerBody);
    rad.position.set(-0.08, 1.11, -0.04);
    radGroup.add(rad);
    [-0.64, -0.08, 0.48].forEach(fx => {
        const f = createFan(0.24, 0.075, true);
        f.rotation.x = Math.PI / 2;
        f.position.set(fx, 1.01, -0.04);
        radGroup.add(f);
    });
    root.add(registerPart(radGroup, 'cooler', [0, 0.44, 0]));

    // 8. Front intake fans (used in Noyer & Mesh) + Side & bottom fans (used in Blanc panoramic)
    const frontFansGroup = new THREE.Group();
    [-0.50, 0.06, 0.62].forEach(fy => {
        const f = createFan(0.24, 0.075, true);
        f.rotation.y = Math.PI / 2;
        f.position.set(1.06, fy, -0.02);
        frontFansGroup.add(f);
    });
    root.add(registerPart(frontFansGroup, 'case', [0.42, 0, 0]));

    const panoramicFansGroup = new THREE.Group();
    [-0.48, 0.06, 0.60].forEach(fy => {
        const f = createFan(0.23, 0.07, true);
        f.position.set(0.76, fy, -0.50);
        panoramicFansGroup.add(f);
    });
    [-0.64, -0.08, 0.48].forEach(fx => {
        const f = createFan(0.23, 0.07, true);
        f.rotation.x = Math.PI / 2;
        f.position.set(fx, -0.68, -0.02);
        panoramicFansGroup.add(f);
    });
    root.add(registerPart(panoramicFansGroup, 'case', [0.22, -0.18, 0.24]));

    // 9. Rear exhaust fan
    const rearFanGroup = new THREE.Group();
    const rearFan = createFan(0.23, 0.075, true);
    rearFan.rotation.y = Math.PI / 2;
    rearFan.position.set(-1.14, 0.56, -0.04);
    rearFanGroup.add(rearFan);
    root.add(registerPart(rearFanGroup, 'case', [-0.42, 0, 0]));

    // 10. PSU brick inside lower shroud
    const psuGroup = new THREE.Group();
    const psu = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.36, 0.72),
        [mats.trim, mats.trim, mats.trim, mats.trim, mats.psuLabel, mats.trim]
    );
    psu.position.set(-0.68, -0.98, -0.06);
    psuGroup.add(psu);
    root.add(registerPart(psuGroup, 'psu', [-0.14, -0.22, 0.54]));

    // 11. Animated airflow streamlines (toggleable)
    const flowGroup = new THREE.Group();
    const flowDots = [];
    const flowCurves = [
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(1.52, -0.45, 0.0),
            new THREE.Vector3(0.45, -0.35, -0.06),
            new THREE.Vector3(-0.75, -0.22, -0.12),
            new THREE.Vector3(-1.45, 0.25, -0.04)
        ]),
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(1.52, 0.08, 0.0),
            new THREE.Vector3(0.35, 0.14, -0.08),
            new THREE.Vector3(-0.62, 0.45, -0.06),
            new THREE.Vector3(-1.55, 0.58, -0.04)
        ]),
        new THREE.CatmullRomCurve3([
            new THREE.Vector3(1.52, 0.58, 0.0),
            new THREE.Vector3(0.48, 0.66, -0.06),
            new THREE.Vector3(-0.12, 1.05, -0.04),
            new THREE.Vector3(-0.22, 1.56, -0.04)
        ])
    ];
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf25c24, transparent: true, opacity: 0.42 });
    const dotGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xff8a58 });
    flowCurves.forEach((curve, ci) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
        flowGroup.add(new THREE.Line(lineGeo, lineMat));
        for (let k = 0; k < 3; k++) {
            const dot = new THREE.Mesh(dotGeo, dotMat);
            flowGroup.add(dot);
            flowDots.push({ mesh: dot, curve, offset: k / 3 + ci * 0.11 });
        }
    });
    flowGroup.visible = false;
    root.add(flowGroup);

    // State
    let explodeGoal = 0;
    let explodeProgress = 0;
    let flowActive = false;
    let currentStyle = 'noyer';
    let selectedPart = null;
    let isVisible = true;
    let rafId = null;

    function applyStyle(styleKey) {
        currentStyle = styleKey in THEMES ? styleKey : 'noyer';
        const t = THEMES[currentStyle];
        mats.shell.color.setHex(t.shell);
        mats.shell.roughness = t.shellRough;
        mats.shell.metalness = t.shellMetal;
        mats.interior.color.setHex(t.interior);
        mats.fanFrame.color.setHex(t.fanFrame);
        mats.fanBlade.color.setHex(t.fanBlade);
        mats.led.color.setHex(t.led);
        mats.led.emissive.setHex(t.led);
        mats.led.emissiveIntensity = t.ledIntensity;
        mats.gpuBody.color.setHex(t.gpuBody);
        mats.gpuAccent.color.setHex(t.gpuAccent);
        mats.gpuAccent.emissive.setHex(t.gpuAccent);
        mats.coolerBody.color.setHex(t.coolerBody);
        mats.coolerAccent.color.setHex(t.coolerAccent);
        mats.coolerAccent.emissive.setHex(t.coolerAccent);
        mats.ramBody.color.setHex(t.ramBody);
        mats.heatsink.color.setHex(t.heatsink);
        mats.glass.color.setHex(t.glassColor);
        mats.glass.opacity = t.glassOpacity;
        mats.powerBtn.color.setHex(t.accentButton);
        innerLight.color.setHex(t.led);

        mats.mobo.map?.dispose();
        mats.mobo.map = makePcbTexture(t.moboBase, t.moboTrace);
        mats.mobo.needsUpdate = true;
        mats.gpuPlate.map?.dispose();
        mats.gpuPlate.map = makeGpuBackplateTexture(currentStyle === 'blanc');
        mats.gpuPlate.needsUpdate = true;

        woodPanel.visible = t.woodSlats;
        meshPanel.visible = t.meshFront;
        frontGlassPanel.visible = t.panoramic;
        frontFansGroup.visible = !t.panoramic;
        panoramicFansGroup.visible = t.panoramic;

        document.querySelectorAll('[data-pc-style]').forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-pc-style') === currentStyle));
        });
        renderOnce();
    }

    function selectPart(partKey) {
        selectedPart = PART_INFO[partKey] ? partKey : null;
        if (readoutName && readoutText) {
            if (selectedPart) {
                readoutName.textContent = PART_INFO[selectedPart].label;
                readoutText.textContent = PART_INFO[selectedPart].detail;
            } else {
                readoutName.textContent = 'Explorer la tour';
                readoutText.textContent = 'Glissez pour tourner à 360°, activez la vue éclatée ou cliquez un composant.';
            }
        }
        document.querySelectorAll('[data-pc-part]').forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-pc-part') === selectedPart));
        });
        innerLight.intensity = selectedPart ? 3.0 : 2.0;
        renderOnce();
    }

    // Raycasting on pointer tap (ignoring drags)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    renderer.domElement.addEventListener('pointerdown', e => {
        downX = e.clientX;
        downY = e.clientY;
    });
    renderer.domElement.addEventListener('pointerup', e => {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(root.children, true).filter(h => h.object.visible && h.object.userData.partKey);
        if (hits.length > 0) {
            selectPart(hits[0].object.userData.partKey);
        }
    });

    // Resize observer keeps aspect crisp across viewports
    const resize = () => {
        const w = Math.max(200, mount.clientWidth);
        const h = Math.max(240, mount.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const dist = w < 420 ? 6.9 : w < 580 ? 6.1 : 5.45;
        camera.position.setLength(Math.max(camera.position.length(), dist * 0.96));
        camera.updateProjectionMatrix();
        renderOnce();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // Wire UI controls
    document.querySelectorAll('[data-pc-style]').forEach(btn => {
        btn.addEventListener('click', () => applyStyle(btn.getAttribute('data-pc-style')));
    });
    document.querySelectorAll('[data-pc-part]').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-pc-part');
            selectPart(selectedPart === key ? null : key);
            if (key && key !== 'case' && explodeGoal < 0.5) {
                setExplode(true);
            }
        });
    });

    const explodeBtn = document.getElementById('pc3d-explode');
    const setExplode = (nextOn) => {
        explodeGoal = nextOn ? 1 : 0;
        targetDist = nextOn ? defaultDist * 1.32 : defaultDist;
        explodeBtn?.setAttribute('aria-pressed', String(nextOn));
        if (reducedMotion) {
            explodeProgress = explodeGoal;
            railMat.opacity = explodeProgress * 0.55;
            explodeTargets.forEach(({ group, base, offset }) => {
                group.position.copy(base).addScaledVector(offset, explodeProgress);
            });
            camera.position.setLength(targetDist);
            renderOnce();
        }
    };
    explodeBtn?.addEventListener('click', () => setExplode(explodeGoal < 0.5));

    const flowBtn = document.getElementById('pc3d-flow');
    flowBtn?.addEventListener('click', () => {
        flowActive = !flowActive;
        flowGroup.visible = flowActive;
        flowBtn.setAttribute('aria-pressed', String(flowActive));
        renderOnce();
    });

    const resetBtn = document.getElementById('pc3d-reset');
    resetBtn?.addEventListener('click', () => {
        camera.position.copy(defaultCamPos);
        if (explodeGoal > 0.5) camera.position.setLength(defaultDist * 1.32);
        controls.target.set(0, -0.04, 0);
        controls.update();
        selectPart(null);
        renderOnce();
    });

    function renderOnce() {
        renderer.render(scene, camera);
    }

    const clock = new THREE.Clock();
    let elapsed = 0;
    function tick() {
        if (!isVisible) {
            rafId = null;
            return;
        }
        const dt = Math.min(clock.getDelta(), 0.05);
        elapsed += dt;

        // Smooth explode rails & camera pullback so exploded parts stay inside frame
        if (Math.abs(explodeGoal - explodeProgress) > 0.001) {
            explodeProgress += (explodeGoal - explodeProgress) * Math.min(1, dt * 6.5);
            railMat.opacity = explodeProgress * 0.52;
            explodeTargets.forEach(({ group, base, offset }) => {
                group.position.copy(base).addScaledVector(offset, explodeProgress);
            });
        }
        const curDist = camera.position.length();
        const goalDist = Math.max(targetDist, mount.clientWidth < 460 ? targetDist * 1.18 : targetDist);
        if (Math.abs(goalDist - curDist) > 0.02) {
            camera.position.setLength(curDist + (goalDist - curDist) * Math.min(1, dt * 4.5));
        }

        if (!reducedMotion) {
            spinningFans.forEach((rotor, i) => {
                rotor.rotation.z -= dt * (3.2 + (i % 3) * 0.35);
            });
            if (flowActive) {
                flowDots.forEach(({ mesh, curve, offset }) => {
                    const t = (elapsed * 0.42 + offset) % 1;
                    curve.getPointAt(t, mesh.position);
                });
            }
        } else if (flowActive) {
            flowDots.forEach(({ mesh, curve, offset }) => {
                curve.getPointAt(offset % 1, mesh.position);
            });
        }

        controls.update();
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
    }

    // Pause animation loop completely when hero scrolls offscreen (M-08)
    const io = new IntersectionObserver(entries => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && rafId === null) {
            clock.getDelta();
            rafId = requestAnimationFrame(tick);
        }
    }, { threshold: 0.05 });
    io.observe(stage);

    applyStyle('noyer');
    selectPart(null);
    if (fallback) fallback.hidden = true;
    rafId = requestAnimationFrame(tick);
}
