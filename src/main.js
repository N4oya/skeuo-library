import * as THREE from 'three';
import { ButtonExhibit } from './ButtonExhibit';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'; 
import gsap from 'gsap';

// --- Web Audio API：合成物理音效 ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playHeavyClunk() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator(); 
    const gainNode = audioCtx.createGain();
    
    osc.type = 'square'; 
    osc.frequency.setValueAtTime(150, audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.15); 
    
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); 
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    
    osc.connect(gainNode); 
    gainNode.connect(audioCtx.destination); 
    osc.start(); 
    osc.stop(audioCtx.currentTime + 0.3);
}

function playLiquidDrop() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator(); 
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine'; 
    osc.frequency.setValueAtTime(800, audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.15); 
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime); 
    gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.02); 
    gainNode.gain.exponentialRampToValueAtTime(0.003, audioCtx.currentTime + 0.4); 
    
    osc.connect(gainNode); 
    gainNode.connect(audioCtx.destination); 
    osc.start(); 
    osc.stop(audioCtx.currentTime + 0.4);
}

function playMuffledThud() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator(); 
    const gainNode = audioCtx.createGain(); 
    const filter = audioCtx.createBiquadFilter(); 
    
    osc.type = 'triangle'; 
    osc.frequency.setValueAtTime(60, audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(20, audioCtx.currentTime + 0.5); 
    
    filter.type = 'lowpass'; 
    filter.frequency.value = 150; 
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime); 
    gainNode.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.05); 
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.2); 
    
    osc.connect(filter); 
    filter.connect(gainNode); 
    gainNode.connect(audioCtx.destination); 
    osc.start(); 
    osc.stop(audioCtx.currentTime + 1.2);
}

function playGlassShatter() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const bufferSize = audioCtx.sampleRate * 0.5; 
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate); 
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = audioCtx.createBufferSource(); 
    noiseSource.buffer = buffer;
    
    const filter = audioCtx.createBiquadFilter(); 
    filter.type = 'highpass'; 
    filter.frequency.value = 6000; 
    
    const gainNode = audioCtx.createGain(); 
    gainNode.gain.setValueAtTime(0.8, audioCtx.currentTime); 
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4); 
    
    noiseSource.connect(filter); 
    filter.connect(gainNode); 
    gainNode.connect(audioCtx.destination); 
    noiseSource.start();
}

function playHeavySquash() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const thudOsc = audioCtx.createOscillator(); 
    const thudGain = audioCtx.createGain();
    
    thudOsc.type = 'sine'; 
    thudOsc.frequency.setValueAtTime(100, audioCtx.currentTime); 
    thudOsc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.3);
    
    thudGain.gain.setValueAtTime(1.0, audioCtx.currentTime); 
    thudGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    
    thudOsc.connect(thudGain); 
    thudGain.connect(audioCtx.destination); 
    thudOsc.start(); 
    thudOsc.stop(audioCtx.currentTime + 0.5);
    
    const bufferSize = audioCtx.sampleRate * 0.3; 
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate); 
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = audioCtx.createBufferSource(); 
    noiseSource.buffer = buffer;
    
    const filter = audioCtx.createBiquadFilter(); 
    filter.type = 'lowpass'; 
    filter.frequency.setValueAtTime(1500, audioCtx.currentTime); 
    filter.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
    
    const noiseGain = audioCtx.createGain(); 
    noiseGain.gain.setValueAtTime(0.8, audioCtx.currentTime); 
    noiseGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    
    noiseSource.connect(filter); 
    filter.connect(noiseGain); 
    noiseGain.connect(audioCtx.destination); 
    noiseSource.start();
}

function playPowerOverload() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    
    const humOsc = audioCtx.createOscillator(); 
    const humGain = audioCtx.createGain(); 
    humOsc.type = 'sawtooth';
    humOsc.frequency.setValueAtTime(50, t); 
    humOsc.frequency.exponentialRampToValueAtTime(10, t + 1.5); 
    
    humGain.gain.setValueAtTime(0.4, t); 
    humGain.gain.linearRampToValueAtTime(0, t + 1.5); 
    
    humOsc.connect(humGain); 
    humGain.connect(audioCtx.destination); 
    humOsc.start(t); 
    humOsc.stop(t + 1.5);
    
    const whineOsc = audioCtx.createOscillator(); 
    const whineGain = audioCtx.createGain(); 
    whineOsc.type = 'sine';
    whineOsc.frequency.setValueAtTime(400, t); 
    whineOsc.frequency.exponentialRampToValueAtTime(5000, t + 2.8); 
    
    whineGain.gain.setValueAtTime(0, t); 
    whineGain.gain.exponentialRampToValueAtTime(0.6, t + 2.6); 
    whineGain.gain.linearRampToValueAtTime(0, t + 2.9); 
    
    whineOsc.connect(whineGain); 
    whineGain.connect(audioCtx.destination); 
    whineOsc.start(t); 
    whineOsc.stop(t + 2.9);
    
    const noiseBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.5, audioCtx.sampleRate); 
    const output = noiseBuffer.getChannelData(0);
    
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    
    const noiseSrc = audioCtx.createBufferSource(); 
    noiseSrc.buffer = noiseBuffer; 
    const noiseGain = audioCtx.createGain();
    
    noiseGain.gain.setValueAtTime(0, t + 2.8); 
    noiseGain.gain.setValueAtTime(1.0, t + 2.85); 
    noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 3.2); 
    
    noiseSrc.connect(noiseGain); 
    noiseGain.connect(audioCtx.destination); 
    noiseSrc.start(t + 2.85);
}

function playDialClick() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator(); 
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle'; 
    osc.frequency.setValueAtTime(1200, audioCtx.currentTime); 
    osc.frequency.linearRampToValueAtTime(100, audioCtx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime); 
    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.05);
    
    osc.connect(gain); 
    gain.connect(audioCtx.destination); 
    osc.start(); 
    osc.stop(audioCtx.currentTime + 0.05);
}

function playSaveLatch() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(); 
    const gain = audioCtx.createGain();
    
    osc.type = 'square'; 
    osc.frequency.setValueAtTime(100, t); 
    osc.frequency.exponentialRampToValueAtTime(20, t + 0.4);
    
    gain.gain.setValueAtTime(0.5, t); 
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
    
    osc.connect(gain); 
    gain.connect(audioCtx.destination); 
    osc.start(); 
    osc.stop(t + 0.4);
}

function playCrystalClear() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator(); 
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine'; 
    osc.frequency.setValueAtTime(2000, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(8000, audioCtx.currentTime + 1.5);
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime); 
    gainNode.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.0);
    
    osc.connect(gainNode); 
    gainNode.connect(audioCtx.destination);
    
    osc.start(); 
    osc.stop(audioCtx.currentTime + 2.0);
}

function playRustyGrind() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(); 
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth'; 
    osc.frequency.setValueAtTime(150, t); 
    osc.frequency.linearRampToValueAtTime(40, t + 1.5);
    
    gain.gain.setValueAtTime(0.5, t); 
    gain.gain.exponentialRampToValueAtTime(0.01, t + 1.5);
    
    osc.connect(gain); 
    gain.connect(audioCtx.destination); 
    osc.start(t); 
    osc.stop(t + 1.5);
}

function playCeramicPing() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2500, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.3);

    gain.gain.setValueAtTime(0.6, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.5);
}

function playScannerHum() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, t);
    osc.frequency.linearRampToValueAtTime(120, t + 1.0);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.2);
    gain.gain.linearRampToValueAtTime(0, t + 2.0);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 2.0);
}

function playAbsorbSink() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, t);
    osc.frequency.exponentialRampToValueAtTime(10, t + 4.0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(50, t + 4.0);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.8, t + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 4.0);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(t);
    osc.stop(t + 4.0);
}

function playDigitalScreenScreech() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(4000, t);
    for(let i = 1; i < 30; i++) {
        const timeOffset = i * 0.1;
        const randomFreq = 50 + Math.random() * 8000;
        osc.frequency.setValueAtTime(randomFreq, t + timeOffset);
    }

    filter.type = 'highpass';
    filter.frequency.value = 1000;

    gain.gain.setValueAtTime(0.5, t);
    gain.gain.linearRampToValueAtTime(1.0, t + 2.5);
    gain.gain.setValueAtTime(0, t + 2.9);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(t);
    osc.stop(t + 3.0);
}

const styles = document.createElement('style');
styles.innerHTML = `
    #crash-static {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: repeating-linear-gradient(
            0deg,
            rgba(0,0,0,0.05),
            rgba(0,0,0,0.05) 1px,
            transparent 1px,
            transparent 2px
        );
        pointer-events: none;
        z-index: 9998;
        display: none;
        opacity: 0.15;
    }

    #glitch-overlay {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: transparent;
        pointer-events: none;
        z-index: 9999; 
        mix-blend-mode: overlay; 
        display: none;
    }

    #glitch-overlay::after {
        content: "";
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        background: url('https://upload.wikimedia.org/wikipedia/commons/e/ed/Static_CRT_noise_%28frame%29.png');
        background-size: cover;
        opacity: 0.15;
        animation: staticMove 0.05s infinite;
    }

    @keyframes rgbGlitchFilter {
        0%   { backdrop-filter: none; background: transparent; transform: translate(0, 0); }
        15%  { backdrop-filter: hue-rotate(90deg); background: rgba(0, 255, 255, 0.15); transform: translate(-8px, 4px); } 
        30%  { backdrop-filter: none; background: transparent; transform: translate(0, 0); }
        45%  { backdrop-filter: hue-rotate(-90deg); background: rgba(255, 0, 255, 0.15); transform: translate(8px, -4px); } 
        60%  { backdrop-filter: none; background: transparent; transform: translate(0, 0); }
        75%  { backdrop-filter: invert(0.15); background: rgba(255, 255, 0, 0.15); transform: translate(-4px, -8px); } 
        90%  { backdrop-filter: none; background: transparent; transform: translate(0, 0); }
        100% { backdrop-filter: blur(1px) contrast(1.2); background: rgba(255, 0, 0, 0.15); transform: translate(4px, 8px); } 
    }
    
    @keyframes staticMove {
        0% { background-position: 0 0; }
        100% { background-position: 10px 10px; }
    }

    .glitching {
        display: block !important;
        animation: rgbGlitchFilter 0.25s infinite steps(1); 
    }
`;
document.head.appendChild(styles);

const crashStatic = document.createElement('div');
crashStatic.id = 'crash-static';
document.body.appendChild(crashStatic);

const glitchOverlay = document.createElement('div');
glitchOverlay.id = 'glitch-overlay';
document.body.appendChild(glitchOverlay);

// --- UI 与遮罩 ---
const crosshair = document.createElement('div');
crosshair.style.position = 'fixed'; 
crosshair.style.top = '50%'; 
crosshair.style.left = '50%';
crosshair.style.width = '8px'; 
crosshair.style.height = '8px';
crosshair.style.backgroundColor = 'white'; 
crosshair.style.borderRadius = '50%';
crosshair.style.transform = 'translate(-50%, -50%)'; 
crosshair.style.mixBlendMode = 'difference';
crosshair.style.pointerEvents = 'none'; 
crosshair.style.zIndex = '100';
document.body.appendChild(crosshair);

const uiOverlay = document.createElement('div');
uiOverlay.style.position = 'fixed'; 
uiOverlay.style.bottom = '40px'; 
uiOverlay.style.right = '40px';
uiOverlay.style.textAlign = 'right'; 
uiOverlay.style.color = '#fff'; 
uiOverlay.style.fontFamily = 'monospace';
uiOverlay.style.pointerEvents = 'none'; 
uiOverlay.style.opacity = '0'; 
uiOverlay.style.zIndex = '100';
uiOverlay.innerHTML = `
    <div id="ui-label" style="font-size: 24px; font-weight: bold; margin-bottom: 5px; text-shadow: 0 0 5px #000;"></div>
    <div id="ui-desc" style="font-size: 14px; color: #ddd; max-width: 300px; line-height: 1.4; text-shadow: 0 0 5px #000;"></div>
`;
document.body.appendChild(uiOverlay);

const fadeScreen = document.createElement('div');
fadeScreen.style.position = 'absolute'; 
fadeScreen.style.width = '100%'; 
fadeScreen.style.height = '100%';
fadeScreen.style.backgroundColor = '#000000'; 
fadeScreen.style.opacity = '0';
fadeScreen.style.pointerEvents = 'none'; 
fadeScreen.style.zIndex = '50';
document.body.appendChild(fadeScreen);

const blocker = document.createElement('div');
blocker.style.position = 'absolute'; 
blocker.style.width = '100%'; 
blocker.style.height = '100%';
blocker.style.backgroundColor = 'rgba(0,0,0,0.8)'; 
blocker.style.display = 'flex';
blocker.style.flexDirection = 'column'; 
blocker.style.justifyContent = 'center'; 
blocker.style.alignItems = 'center';
blocker.style.color = 'white'; 
blocker.style.fontFamily = 'monospace'; 
blocker.style.zIndex = '200';
blocker.innerHTML = `
    <h1 style="font-size:40px; margin-bottom: 10px;">THE SKEUOMORPHIC BACKROOMS</h1>
    <p style="font-size:18px;">Click anywhere to enter</p>
`;
document.body.appendChild(blocker);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);
scene.fog = new THREE.FogExp2(0x1a1a1a, 0.015);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; 
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const controls = new PointerLockControls(camera, document.body);
blocker.addEventListener('click', () => { controls.lock(); });
controls.addEventListener('lock', () => { blocker.style.display = 'none'; });
controls.addEventListener('unlock', () => { blocker.style.display = 'flex'; });

let moveForward = false, moveBackward = false, moveLeft = false, moveRight = false;
const velocity = new THREE.Vector3(); 
const direction = new THREE.Vector3();
let prevTime = performance.now();

document.addEventListener('keydown', (e) => { 
    switch (e.code) { 
        case 'ArrowUp': case 'KeyW': moveForward = true; break; 
        case 'ArrowLeft': case 'KeyA': moveLeft = true; break; 
        case 'ArrowDown': case 'KeyS': moveBackward = true; break; 
        case 'ArrowRight': case 'KeyD': moveRight = true; break; 
    } 
});

document.addEventListener('keyup', (e) => { 
    switch (e.code) { 
        case 'ArrowUp': case 'KeyW': moveForward = false; break; 
        case 'ArrowLeft': case 'KeyA': moveLeft = false; break; 
        case 'ArrowDown': case 'KeyS': moveBackward = false; break; 
        case 'ArrowRight': case 'KeyD': moveRight = false; break; 
    } 
});

const corridorGroup = new THREE.Group(); 
scene.add(corridorGroup);

const activeRoomGroup = new THREE.Group(); 
scene.add(activeRoomGroup);

let currentLocation = 'CORRIDOR'; 
let activeRoomType = ''; 
let isStarted = false; 
let isTrapped = false; 

let roomPool = ['LOCK', 'FLOW', 'ABSORB', 'DELETE', 'SQUISH', 'POWER', 'TUNE', 'SAVE', 'CLEAR', 'OVERRIDE', 'VERIFY'];

const spotLight = new THREE.SpotLight(0xffffff, 3.0); 
spotLight.angle = Math.PI / 3; 
spotLight.penumbra = 0.5;
scene.add(spotLight); 
scene.add(spotLight.target);

function buildCorridor() { 
    const floorGeo = new THREE.PlaneGeometry(20, 200); 
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.7 }); 
    const floor = new THREE.Mesh(floorGeo, floorMat); 
    floor.rotation.x = -Math.PI / 2; 
    floor.receiveShadow = true; 
    corridorGroup.add(floor); 
    
    const grid = new THREE.GridHelper(200, 100, 0x444444, 0x222222); 
    grid.position.y = 0.01; 
    corridorGroup.add(grid); 
    
    const ambient = new THREE.AmbientLight(0xffffff, 1.2); 
    corridorGroup.add(ambient); 
    
    for (let i = 0; i < 8; i++) { 
        const overheadLight = new THREE.PointLight(0xfff5e6, 2.5, 25); 
        overheadLight.position.set(0, 4.5, 5 - i * 15); 
        corridorGroup.add(overheadLight); 
    } 
}

const entryButton = new ButtonExhibit(scene, 0, 0, { 
    color: 0x000000, 
    label: "START", 
    type: 'heavy', 
    textColor: "#FFFFFF", 
    description: "The Gateway: Initiate the corridor protocol." 
}); 
entryButton.group.position.set(0, 2.0, -2); 
entryButton.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,-1,0))); 
corridorGroup.add(entryButton.group);

const presets = [ 
    { label: "DELETE", type: 'shatter', color: 0xaaccff, metalness: 1.0, roughness: 0.05, clearcoat: 1.0, isMirror: true, textColor: "#FFFFFF", description: "Shattered Mirror: Glass cracking upon impact." },
    { label: "LOCK", type: 'lock', color: 0xdddddd, metalness: 0.9, roughness: 0.4, description: "Brushed Aluminum: High-friction self-locking mechanism." }, 
    { label: "FLOW", type: 'liquid', color: 0xffffff, metalness: 1.0, roughness: 0.0, transmission: 0.3, textColor: "#FFFFFF", description: "Liquid Mercury: Mimics surface tension." },
    { label: "SQUISH", type: 'soft', color: 0xffb6c1, roughness: 0.6, description: "Silicone Rubber: Soft-body room scale simulation." }, 
    { label: "TUNE", type: 'kinetic', color: 0x3b2414, roughness: 0.3, clearcoat: 0.6, textColor: "#dcb35c", description: "Vintage Bakelite: Reproduces tactile radio knob clicks." },
    { label: "POWER", type: 'vacuum', color: 0x221100, transmission: 0.9, emissive: 0xff4400, description: "Vacuum Tube: Features thermal glow inertia." },
    { label: "SAVE", type: 'heavy', color: 0xffffff, roughness: 0.2, clearcoat: 1.0, description: "Polished Marble: Dense stone mass." },
    { label: "CLEAR", type: 'ghost', color: 0xffffff, roughness: 0.6, transmission: 0.8, description: "Frosted Glass: Subsurface light scattering." },
    { label: "OVERRIDE", type: 'heavy', color: 0x8b4513, roughness: 0.95, description: "Rusted Iron: Oxidized mechanical linkage." },
    { label: "VERIFY", type: 'standard', color: 0xfffff0, roughness: 0.1, clearcoat: 0.8, description: "Glazed Ceramic: Brittle with high-frequency spring-back." },
    { label: "ABSORB", type: 'soft', color: 0x550022, roughness: 1.0, description: "Memory Foam: Absorbs energy with extreme latency." },
    { label: "CRASH", type: 'faulty', color: 0x000000, roughness: 0.5, description: "Corrupted Pixel: Irreversible structural failure." } 
]; 

presets.forEach((params, i) => { 
    const isLeft = i % 2 === 0; 
    const x = isLeft ? -4.5 : 4.5; 
    const z = -10 - (Math.floor(i / 2) * 8); 
    const item = new ButtonExhibit(scene, x, z, params); 
    item.group.position.y = 2.0; 
    
    const matrix = new THREE.Matrix4(); 
    if (isLeft) {
        matrix.makeBasis(new THREE.Vector3(0,0,-1), new THREE.Vector3(1,0,0), new THREE.Vector3(0,-1,0)); 
    } else {
        matrix.makeBasis(new THREE.Vector3(0,0,1), new THREE.Vector3(-1,0,0), new THREE.Vector3(0,-1,0)); 
    }
    item.group.quaternion.setFromRotationMatrix(matrix); 
    corridorGroup.add(item.group); 
}); 

buildCorridor();

let currentRoomButton = null; 
let lockShackle = null; 
let liquidSphere = null; 
let absorbRoomShell = null; 
let absorbTopLight = null; 
let absorbAssembly = null; 
let absorbAmbient = null; 
let shatterPieces = []; 
let squishAssembly = null; 
let squishFatPedestal = null; 
let squishTopLight = null;
let powerFilaments = []; 
let powerRoomLight = null;
let tuneClickCount = 0; 
let saveBoxLid = null; 
let saveBoxAssembly = null;
let clearRoomMesh = null; 
let overrideGearLeft = null;
let overrideGearRight = null;
let verifyScannerPlane = null; 
let crashCore = null; 
let crashRoomLight = null; 
let crashGlitchInterval = null; 

function buildClosedRoom(roomType) {
    activeRoomType = roomType;
    
    while(activeRoomGroup.children.length > 0) { 
        activeRoomGroup.remove(activeRoomGroup.children[0]); 
    }
    
    activeRoomGroup.scale.set(1, 1, 1);
    activeRoomGroup.position.set(0, 0, 0);
    activeRoomGroup.rotation.set(0, 0, 0);
    
    shatterPieces = []; 
    powerFilaments = []; 
    tuneClickCount = 0; 
    saveBoxLid = null; 
    saveBoxAssembly = null;
    clearRoomMesh = null;
    overrideGearLeft = null;
    overrideGearRight = null;
    verifyScannerPlane = null;
    absorbAmbient = null;
    crashCore = null;
    crashRoomLight = null;
    if(crashGlitchInterval) clearInterval(crashGlitchInterval);

    if (roomType === 'LOCK') {
        const roomGeo = new THREE.BoxGeometry(16, 10, 16); 
        const roomMat = new THREE.MeshStandardMaterial({ color: 0x222222, side: THREE.BackSide, roughness: 0.6, metalness: 0.8 }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 5; 
        activeRoomGroup.add(roomShell); 
        
        const roomLight = new THREE.PointLight(0xffffff, 2.0, 20); 
        roomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(roomLight); 
        
        const lockBodyGeo = new THREE.BoxGeometry(6, 4, 2); 
        const lockBodyMat = new THREE.MeshPhysicalMaterial({ color: 0x888888, metalness: 0.9, roughness: 0.3 }); 
        const lockBody = new THREE.Mesh(lockBodyGeo, lockBodyMat); 
        lockBody.position.set(0, 3, -4); 
        activeRoomGroup.add(lockBody); 
        
        const shackleGeo = new THREE.TorusGeometry(2, 0.6, 16, 100, Math.PI); 
        const shackleMat = new THREE.MeshPhysicalMaterial({ color: 0xcccccc, metalness: 1.0, roughness: 0.2 }); 
        lockShackle = new THREE.Mesh(shackleGeo, shackleMat); 
        lockShackle.position.set(-1.5, 5, -4); 
        shackleGeo.translate(1.5, 0, 0); 
        lockShackle.rotation.z = 0.4; 
        activeRoomGroup.add(lockShackle); 
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'lock', color: 0xdddddd, label: "LOCK", textColor: "#000000" }); 
        currentRoomButton.group.position.set(0, 3, -2.9); 
        const mBtn = new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,-1,0)); 
        currentRoomButton.group.quaternion.setFromRotationMatrix(mBtn); 
        activeRoomGroup.add(currentRoomButton.group);
        
    } else if (roomType === 'FLOW') {
        const voidGeo = new THREE.SphereGeometry(40, 32, 32); 
        const voidMat = new THREE.MeshBasicMaterial({ color: 0xcccccc, side: THREE.BackSide }); 
        const voidShell = new THREE.Mesh(voidGeo, voidMat); 
        voidShell.position.y = 5; 
        activeRoomGroup.add(voidShell); 
        
        const mirrorGeo = new THREE.PlaneGeometry(80, 80); 
        const mirror = new Reflector(mirrorGeo, { clipBias: 0.003, textureWidth: window.innerWidth * window.devicePixelRatio, textureHeight: window.innerHeight * window.devicePixelRatio, color: 0xaaaaaa }); 
        mirror.rotation.x = -Math.PI / 2; 
        activeRoomGroup.add(mirror); 
        
        const roomLight = new THREE.PointLight(0xffffff, 1.5, 40); 
        roomLight.position.set(0, 10, 0); 
        activeRoomGroup.add(roomLight); 
        
        const sphereGeo = new THREE.SphereGeometry(2.5, 64, 64); 
        const sphereMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.0, clearcoat: 1.0, transmission: 0.2 }); 
        liquidSphere = new THREE.Mesh(sphereGeo, sphereMat); 
        liquidSphere.position.set(0, 3.5, -5); 
        activeRoomGroup.add(liquidSphere); 
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'liquid', color: 0xffffff, label: "FLOW", textColor: "#FFFFFF", metalness: 1.0, roughness: 0.0, clearcoat: 1.0 }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 3.5, -2.6); 
        const mBtn = new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,-1,0)); 
        currentRoomButton.group.quaternion.setFromRotationMatrix(mBtn); 
        activeRoomGroup.add(currentRoomButton.group);
        
    } else if (roomType === 'ABSORB') {
        const roomGeo = new THREE.BoxGeometry(16, 12, 16); 
        const roomMat = new THREE.MeshStandardMaterial({ color: 0x1a0511, side: THREE.BackSide, roughness: 1.0 }); 
        absorbRoomShell = new THREE.Mesh(roomGeo, roomMat); 
        absorbRoomShell.position.y = 6; 
        activeRoomGroup.add(absorbRoomShell); 
        
        absorbAmbient = new THREE.AmbientLight(0x6a0022, 1.2);
        activeRoomGroup.add(absorbAmbient);
        
        absorbAssembly = new THREE.Group(); 
        
        const pedestalGeo = new THREE.CylinderGeometry(2, 2.5, 3, 32); 
        const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x4a001a, roughness: 1.0 }); 
        const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat); 
        pedestal.position.set(0, -1.5, 0); 
        absorbAssembly.add(pedestal); 
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'soft', color: 0xff1155, label: "ABSORB", textColor: "#FFFFFF", roughness: 0.9, metalness: 0.1 }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 0, 0); 
        absorbAssembly.add(currentRoomButton.group); 
        
        absorbAssembly.position.set(0, 1.2, -3.5); 
        absorbAssembly.rotation.x = Math.PI / 5; 
        activeRoomGroup.add(absorbAssembly); 
        
        absorbTopLight = new THREE.SpotLight(0xffdddd, 8.0, 15, Math.PI / 4, 0.5, 1); 
        absorbTopLight.position.set(0, 6, -1); 
        absorbTopLight.target.position.set(0, 1.2, -3.5); 
        activeRoomGroup.add(absorbTopLight); 
        activeRoomGroup.add(absorbTopLight.target);
        
    } else if (roomType === 'DELETE') {
        const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.1, roughness: 0.05, transmission: 0.95, ior: 1.5, thickness: 0.5, transparent: true, opacity: 1, side: THREE.DoubleSide }); 
        const platformGeo = new THREE.BoxGeometry(8, 0.1, 8); 
        const glassPlatform = new THREE.Mesh(platformGeo, glassMat); 
        glassPlatform.position.set(0, 0, 0); 
        activeRoomGroup.add(glassPlatform); 
        shatterPieces.push(glassPlatform); 
        
        for (let i = 0; i < 25; i++) { 
            const shardGeo = new THREE.TetrahedronGeometry(Math.random() * 1.5 + 0.5); 
            const shard = new THREE.Mesh(shardGeo, glassMat); 
            shard.position.set((Math.random() - 0.5) * 15, Math.random() * 10 + 1, (Math.random() - 0.5) * 15 - 3); 
            shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0); 
            activeRoomGroup.add(shard); 
            shatterPieces.push(shard); 
        } 
        
        const brightLight = new THREE.PointLight(0xeef7ff, 5.0, 40); 
        brightLight.position.set(0, 8, -2); 
        activeRoomGroup.add(brightLight); 
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'shatter', color: 0xaaccff, label: "DELETE", textColor: "#FFFFFF", metalness: 1.0, roughness: 0.05, clearcoat: 1.0, isMirror: true }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 0.06, -3); 
        currentRoomButton.group.rotation.set(0, 0, 0); 
        activeRoomGroup.add(currentRoomButton.group);
        
    } else if (roomType === 'SQUISH') {
        squishAssembly = new THREE.Group(); 
        squishAssembly.position.y = 5; 
        activeRoomGroup.add(squishAssembly); 
        
        const jellyMat = new THREE.MeshPhysicalMaterial({ color: 0xffb6c1, emissive: 0x220011, roughness: 0.1, metalness: 0.0, transmission: 0.9, opacity: 0.6, transparent: true, clearcoat: 1.0, side: THREE.BackSide }); 
        const roomGeo = new THREE.SphereGeometry(15, 32, 32); 
        const squishRoom = new THREE.Mesh(roomGeo, jellyMat); 
        squishAssembly.add(squishRoom);
        
        const bumpMat = new THREE.MeshPhysicalMaterial({ color: 0xffaacc, emissive: 0x110005, roughness: 0.1, transmission: 0.8, opacity: 0.5, transparent: true, clearcoat: 1.0 });
        
        for (let i = 0; i < 60; i++) { 
            const visceralGeo = new THREE.SphereGeometry(2 + Math.random() * 3, 32, 16); 
            const bump = new THREE.Mesh(visceralGeo, bumpMat); 
            let px = (Math.random() - 0.5) * 20; 
            let py = (Math.random() - 0.5) * 10; 
            let pz = (Math.random() - 0.5) * 20; 
            if (px > -5 && px < 5 && pz > -8 && pz < 0) { px += 8; } 
            bump.position.set(px, py, pz); 
            bump.scale.set(Math.random() * 1.5 + 0.5, Math.random() * 1.5 + 0.5, Math.random() * 1.5 + 0.5); 
            squishAssembly.add(bump); 
        }
        
        const roomLight = new THREE.PointLight(0xffdddd, 2.5, 40); 
        roomLight.position.set(0, 3, 0); 
        activeRoomGroup.add(roomLight);
        
        const fatPedestalGeo = new THREE.SphereGeometry(2.5, 64, 64); 
        const fatPedestalMat = new THREE.MeshPhysicalMaterial({ 
            color: 0xdd6688, 
            roughness: 0.2, 
            transmission: 0.5, 
            opacity: 0.9, 
            transparent: true, 
            clearcoat: 1.0, 
            clearcoatRoughness: 0.1
        }); 
        squishFatPedestal = new THREE.Mesh(fatPedestalGeo, fatPedestalMat); 
        squishFatPedestal.scale.set(1.8, 0.15, 1.5); 
        squishFatPedestal.position.set(0, 0.2, -4); 
        activeRoomGroup.add(squishFatPedestal); 
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'soft', color: 0xff1155, label: "SQUISH", textColor: "#FFFFFF", roughness: 0.2, clearcoat: 1.0 }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 0.6, -3.5); 
        const mBtn = new THREE.Matrix4().makeRotationX(Math.PI / 6); 
        currentRoomButton.group.quaternion.setFromRotationMatrix(mBtn); 
        activeRoomGroup.add(currentRoomButton.group);
        
        squishTopLight = new THREE.SpotLight(0xffffff, 8.0, 15, Math.PI / 4, 0.5, 1); 
        squishTopLight.position.set(0, 6, -1); 
        squishTopLight.target.position.set(0, 0.6, -3.5); 
        activeRoomGroup.add(squishTopLight); 
        activeRoomGroup.add(squishTopLight.target);
        
    } else if (roomType === 'POWER') {
        const roomGeo = new THREE.BoxGeometry(16, 12, 16); 
        const roomMat = new THREE.MeshStandardMaterial({ color: 0x111111, side: THREE.BackSide, roughness: 0.8, metalness: 0.7 }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 6; 
        activeRoomGroup.add(roomShell);
        
        powerRoomLight = new THREE.PointLight(0xffaa55, 1.5, 20); 
        powerRoomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(powerRoomLight);
        
        const tubeGeo = new THREE.CylinderGeometry(1.2, 1.2, 8, 32); 
        const tubeGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, opacity: 1, transparent: true, roughness: 0.05, metalness: 0.2, clearcoat: 1.0 }); 
        const filamentGeo = new THREE.CylinderGeometry(0.2, 0.2, 7, 8); 
        const filamentMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff4400, emissiveIntensity: 2.0 });
        
        const positions = [ [-5, 4, -5], [5, 4, -5], [-5, 4, 5], [5, 4, 5] ];
        
        positions.forEach(pos => { 
            const tube = new THREE.Mesh(tubeGeo, tubeGlassMat); 
            tube.position.set(...pos); 
            const filament = new THREE.Mesh(filamentGeo, filamentMat.clone()); 
            tube.add(filament); 
            activeRoomGroup.add(tube); 
            powerFilaments.push(filament); 
        });
        
        const deskGeo = new THREE.BoxGeometry(4, 2, 3); 
        const deskMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5, metalness: 0.8 }); 
        const desk = new THREE.Mesh(deskGeo, deskMat); 
        desk.position.set(0, 1, -4); 
        activeRoomGroup.add(desk);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'vacuum', color: 0x110500, label: "POWER", textColor: "#ffaa00", transmission: 0.8, emissive: 0xff4400 }); 
        currentRoomButton.group.children[0].visible = false; 
        // 💡 修复：去除了导致文字朝下的 180度旋转。稍微提升高度至 2.1，确保按钮不会穿模嵌在工作台内部
        currentRoomButton.group.position.set( desk.position.x, 2.1, desk.position.z );
        activeRoomGroup.add(currentRoomButton.group);
        
    } else if (roomType === 'TUNE') {
        const roomGeo = new THREE.BoxGeometry(14, 10, 14); 
        const roomMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, side: THREE.BackSide, roughness: 0.7 }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 5; 
        activeRoomGroup.add(roomShell);
        
        activeRoomGroup.add(new THREE.AmbientLight(0xfff5e6, 0.8)); 
        
        const tuneRoomLight = new THREE.PointLight(0xffffff, 3.0, 30); 
        tuneRoomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(tuneRoomLight);
        
        const baseGeo = new THREE.BoxGeometry(4, 3, 2); 
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.5 }); 
        const base = new THREE.Mesh(baseGeo, baseMat); 
        base.position.set(0, 1.5, -4); 
        activeRoomGroup.add(base);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'kinetic', color: 0x050505, label: "TUNE", textColor: "#dcb35c", roughness: 0.1, clearcoat: 1.0 });
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 2, -3.1); 
        activeRoomGroup.add(currentRoomButton.group);
        
        const dialLight = new THREE.SpotLight(0xffffff, 5.0, 10, Math.PI / 6); 
        dialLight.position.set(0, 5, -2); 
        dialLight.target = currentRoomButton.group; 
        activeRoomGroup.add(dialLight);
        
    } else if (roomType === 'SAVE') {
        const roomGeo = new THREE.BoxGeometry(16, 12, 16); 
        const roomMat = new THREE.MeshStandardMaterial({ color: 0x333333, side: THREE.BackSide, metalness: 0.6, roughness: 0.5 }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 6; 
        activeRoomGroup.add(roomShell);
        
        activeRoomGroup.add(new THREE.AmbientLight(0xffffff, 1.2));
        
        const roomLight = new THREE.PointLight(0xffffff, 5.0, 40);
        roomLight.position.set(0, 8, -2);
        activeRoomGroup.add(roomLight);
        
        saveBoxAssembly = new THREE.Group(); 
        saveBoxAssembly.position.set(0, 1.0, -4); 
        activeRoomGroup.add(saveBoxAssembly);
        
        const pedestalGeo = new THREE.BoxGeometry(4.5, 1.5, 4.5);
        const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9, roughness: 0.2 });
        const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat); 
        saveBoxAssembly.add(pedestal);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'heavy', color: 0xffffff, label: "SAVE", roughness: 0.2, clearcoat: 1.0 }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 0.8, 0); 
        saveBoxAssembly.add(currentRoomButton.group);
        
        const hingeGroup = new THREE.Group();
        hingeGroup.position.set(0, 0.75, -2.25);
        saveBoxAssembly.add(hingeGroup);
        
        const lidGeo = new THREE.BoxGeometry(4.5, 0.5, 4.5); 
        const lidMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8, roughness: 0.1 });
        const lidMesh = new THREE.Mesh(lidGeo, lidMat);
        lidMesh.position.set(0, 0.25, 2.25); 
        hingeGroup.add(lidMesh);
        
        saveBoxLid = hingeGroup;
        saveBoxLid.rotation.x = -Math.PI / 2.2; 

        const saveSpotLight = new THREE.SpotLight(0xffffff, 8.0, 15, Math.PI / 4, 0.5, 1);
        saveSpotLight.position.set(0, 4.0, -3);
        saveSpotLight.target = currentRoomButton.group;
        activeRoomGroup.add(saveSpotLight);
        activeRoomGroup.add(saveSpotLight.target);

    } else if (roomType === 'CLEAR') {
        const roomGeo = new THREE.BoxGeometry(16, 12, 16); 
        const roomMat = new THREE.MeshPhysicalMaterial({ 
            color: 0xffffff, 
            side: THREE.BackSide, 
            transmission: 1.0, 
            roughness: 0.45, 
            thickness: 2.0, 
            ior: 1.5, 
            transparent: true, 
            opacity: 1.0 
        });
        clearRoomMesh = new THREE.Mesh(roomGeo, roomMat); 
        clearRoomMesh.position.y = 6; 
        activeRoomGroup.add(clearRoomMesh);
        
        const roomLight = new THREE.PointLight(0xeef7ff, 3.0, 40); 
        roomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(roomLight);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'ghost', color: 0xffffff, label: "CLEAR", roughness: 0.6, transmission: 0.8 }); 
        currentRoomButton.group.position.set(0, 2.5, -4); 
        const mBtn = new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,-1,0)); 
        currentRoomButton.group.quaternion.setFromRotationMatrix(mBtn); 
        activeRoomGroup.add(currentRoomButton.group);

    } else if (roomType === 'OVERRIDE') {
        const roomGeo = new THREE.BoxGeometry(18, 12, 18); 
        const roomMat = new THREE.MeshStandardMaterial({ 
            color: 0x3a2010, 
            side: THREE.BackSide, 
            roughness: 0.95, 
            metalness: 0.3 
        }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 6; 
        activeRoomGroup.add(roomShell);
        
        activeRoomGroup.add(new THREE.AmbientLight(0x551111, 1.5));
        const roomLight = new THREE.PointLight(0xff3300, 3.0, 40); 
        roomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(roomLight);
        
        const pillarGeo = new THREE.CylinderGeometry(1.5, 1.5, 1.0, 16);
        const rustyMat = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 1.0, metalness: 0.2 });
        const pillar = new THREE.Mesh(pillarGeo, rustyMat);
        pillar.position.set(0, 0.5, -4);
        activeRoomGroup.add(pillar);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'heavy', color: 0x8b4513, label: "OVERRIDE", roughness: 0.95 }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 1.0, -4); 
        activeRoomGroup.add(currentRoomButton.group);
        
        const gearGeo = new THREE.TorusGeometry(3, 0.8, 8, 12);
        overrideGearLeft = new THREE.Mesh(gearGeo, rustyMat);
        overrideGearLeft.position.set(-6, 1.5, -4);
        overrideGearLeft.rotation.x = Math.PI / 2;
        activeRoomGroup.add(overrideGearLeft);

        overrideGearRight = new THREE.Mesh(gearGeo, rustyMat);
        overrideGearRight.position.set(6, 1.5, -4);
        overrideGearRight.rotation.x = Math.PI / 2;
        activeRoomGroup.add(overrideGearRight);

        const overrideSpot = new THREE.SpotLight(0xffffff, 5.0, 15, Math.PI / 6, 0.5, 1);
        overrideSpot.position.set(0, 5, -2);
        overrideSpot.target = currentRoomButton.group;
        activeRoomGroup.add(overrideSpot);
        activeRoomGroup.add(overrideSpot.target);

    } else if (roomType === 'VERIFY') {
        const roomGeo = new THREE.BoxGeometry(16, 12, 16); 
        const roomMat = new THREE.MeshStandardMaterial({ 
            color: 0xeeeeee, 
            side: THREE.BackSide, 
            roughness: 0.2, 
            metalness: 0.1 
        }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 6; 
        activeRoomGroup.add(roomShell);
        
        activeRoomGroup.add(new THREE.AmbientLight(0xffffff, 0.8));
        const roomLight = new THREE.PointLight(0xeef5ff, 4.0, 40); 
        roomLight.position.set(0, 8, 0); 
        activeRoomGroup.add(roomLight);
        
        const pedestalGeo = new THREE.CylinderGeometry(1.2, 1.5, 1.0, 32);
        const pedestalMat = new THREE.MeshPhysicalMaterial({ 
            color: 0xfffff0, 
            roughness: 0.05, 
            clearcoat: 1.0 
        });
        const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
        pedestal.position.set(0, 0.5, -4);
        activeRoomGroup.add(pedestal);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { 
            type: 'standard', 
            color: 0xfffff0, 
            label: "VERIFY", 
            textColor: "#000000", 
            roughness: 0.1, 
            clearcoat: 0.8 
        }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 1.0, -4); 
        activeRoomGroup.add(currentRoomButton.group);
        
        const scannerGeo = new THREE.BoxGeometry(4, 0.05, 4);
        const scannerMat = new THREE.MeshBasicMaterial({ 
            color: 0x00ffcc, 
            transparent: true, 
            opacity: 0.4, 
            blending: THREE.AdditiveBlending 
        });
        verifyScannerPlane = new THREE.Mesh(scannerGeo, scannerMat);
        verifyScannerPlane.position.set(0, 3.0, -4);
        activeRoomGroup.add(verifyScannerPlane);

        const verifySpotLight = new THREE.SpotLight(0xffffff, 5.0, 15, Math.PI / 4, 0.5, 1);
        verifySpotLight.position.set(0, 6, -2);
        verifySpotLight.target = currentRoomButton.group;
        activeRoomGroup.add(verifySpotLight);
        activeRoomGroup.add(verifySpotLight.target);

    } else if (roomType === 'CRASH') {
        const roomGeo = new THREE.BoxGeometry(20, 20, 20); 
        const roomMat = new THREE.MeshStandardMaterial({ 
            color: 0x000000, 
            side: THREE.BackSide, 
            roughness: 0.5, 
            metalness: 0 
        }); 
        const roomShell = new THREE.Mesh(roomGeo, roomMat); 
        roomShell.position.y = 8; 
        activeRoomGroup.add(roomShell);
        
        activeRoomGroup.add(new THREE.AmbientLight(0xffffff, 0.01));
        
        crashRoomLight = new THREE.SpotLight(0xeef7ff, 2.0, 30, Math.PI / 4, 0.5, 2); 
        crashRoomLight.position.set(0, 8, -2); 
        activeRoomGroup.add(crashRoomLight);

        const coreGeo = new THREE.TetrahedronGeometry(2);
        const coreMat = new THREE.MeshStandardMaterial({ 
            color: 0xffffff, 
            emissive: 0xffffff, 
            emissiveIntensity: 1.0, 
            roughness: 0.1, 
            metalness: 0 
        });
        crashCore = new THREE.Mesh(coreGeo, coreMat);
        crashCore.position.set(0, 1.5, -6);
        activeRoomGroup.add(crashCore);
        crashRoomLight.target = crashCore;
        activeRoomGroup.add(crashRoomLight.target);
        
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { 
            type: 'faulty', 
            color: 0x000000, 
            label: "CRASH", 
            textColor: "#FF0000",
            roughness: 0.5, 
            metalness: 0.1
        }); 
        currentRoomButton.group.children[0].visible = false; 
        currentRoomButton.group.position.set(0, 1.0, -4); 
        activeRoomGroup.add(currentRoomButton.group);

        crashStatic.style.display = 'block';

    } else {
        currentRoomButton = new ButtonExhibit(scene, 0, 0, { type: 'standard', color: 0x555555, label: roomType }); 
        currentRoomButton.group.position.set(0, 2.5, -4); 
        const mBtn = new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,-1,0)); 
        currentRoomButton.group.quaternion.setFromRotationMatrix(mBtn); 
        activeRoomGroup.add(currentRoomButton.group);
    }
}

function teleportToRoom(label) { 
    gsap.to(fadeScreen, { 
        opacity: 1, 
        duration: 1.0, 
        ease: "power2.inOut", 
        onComplete: () => { 
            corridorGroup.visible = false; 
            currentLocation = 'ROOM'; 
            buildClosedRoom(label); 
            activeRoomGroup.visible = true; 
            
            spotLight.intensity = 3.0; 
            
            if (label === 'DELETE' || label === 'CLEAR') {
                scene.fog.density = 0.002; 
            } else if (label === 'CRASH') {
                scene.fog.density = 0; 
                scene.background.set(0x000000); 
            } else {
                scene.fog.density = 0.015;
                scene.background.set(0x1a1a1a);
            }
            
            if (label === 'POWER') { 
                camera.position.set(1.5, 3.0, 6.0); 
                camera.lookAt(0, 1.5, -4.0); 
            } else { 
                camera.position.set(0, 2.5, 4); 
                camera.lookAt(0, 2.5, -4); 
            }
            
            velocity.set(0, 0, 0); 
            gsap.to(fadeScreen, { opacity: 0, duration: 1.0, ease: "power2.inOut" }); 
        }
    }); 
}

function updateUI(label, desc) { 
    gsap.to(uiOverlay, { 
        opacity: 0, 
        duration: 0.2, 
        onComplete: () => { 
            document.getElementById('ui-label').innerText = label; 
            document.getElementById('ui-desc').innerText = desc; 
            gsap.to(uiOverlay, { opacity: 1, duration: 0.5 }); 
        }
    }); 
}

function progressToNextRoom(message, isWhiteout = false) { 
    updateUI("SYSTEM", message); 
    
    crashStatic.style.display = 'none';

    const isAlreadyFaded = fadeScreen.style.backgroundColor === 'rgb(255, 255, 255)' || fadeScreen.style.backgroundColor === '#ffffff' || fadeScreen.style.backgroundColor === 'white';
    
    const transitionAction = () => { 
        activeRoomGroup.visible = false; 
        
        let nextRoom = 'CRASH'; 
        if (roomPool.length > 0) {
            const nextIndex = Math.floor(Math.random() * roomPool.length);
            nextRoom = roomPool[nextIndex];
            roomPool.splice(nextIndex, 1); 
        }

        buildClosedRoom(nextRoom); 
        activeRoomGroup.visible = true;
        
        spotLight.intensity = 3.0; 
        if (nextRoom === 'DELETE' || nextRoom === 'CLEAR') {
            scene.fog.density = 0.002; 
            scene.background.set(0x1a1a1a);
        } else if (nextRoom === 'CRASH') {
            scene.fog.density = 0; 
            scene.background.set(0x000000); 
        } else {
            scene.fog.density = 0.015;
            scene.background.set(0x1a1a1a);
        }
        
        camera.fov = 60;
        camera.updateProjectionMatrix();
        if (nextRoom === 'POWER') { 
            camera.position.set(1.5, 3.0, 6.0); 
            camera.lookAt(0, 1.5, -4.0); 
        } else { 
            camera.position.set(0, 2.5, 4); 
            camera.lookAt(0, 2.5, -4); 
        }
        
        velocity.set(0, 0, 0); 
        isTrapped = false; 
        
        if (isWhiteout || isAlreadyFaded) { 
            gsap.to(fadeScreen, { opacity: 0, duration: 2.5, ease: "power1.inOut", onComplete: () => { fadeScreen.style.backgroundColor = '#000000'; }}); 
        } else { 
            gsap.to(fadeScreen, { opacity: 0, duration: 1.0 }); 
        }
    };
    
    if (isAlreadyFaded) { 
        setTimeout(transitionAction, 1000); 
    } else { 
        gsap.to(fadeScreen, { opacity: 1, duration: 1.5, onComplete: transitionAction }); 
    }
}

const raycaster = new THREE.Raycaster();

window.addEventListener('mousedown', () => { 
    if (!controls.isLocked) return; 
    
    raycaster.setFromCamera(new THREE.Vector2(0, 0), camera); 
    const targetGroup = currentLocation === 'CORRIDOR' ? corridorGroup.children : activeRoomGroup.children; 
    const intersects = raycaster.intersectObjects(targetGroup, true); 
    
    if (intersects.length > 0) { 
        let obj = intersects[0].object; 
        let target = null; 
        
        while (obj) { 
            if (obj.userData.parentClass) { 
                target = obj.userData.parentClass; 
                break; 
            } 
            obj = obj.parent; 
        } 
        
        if (target) { 
            const distance = camera.position.distanceTo(target.group.position); 
            if (distance > 6.0) return; 
            
            if (currentLocation === 'CORRIDOR' && target === entryButton && !isStarted) { 
                isStarted = true; 
                target.press(); 
                updateUI(target.params.label, target.params.description); 
                gsap.to(entryButton.group.position, { y: -5, duration: 1.5, ease: "power2.in" }); 
                return; 
            } 
            
            if (currentLocation === 'CORRIDOR' && target !== entryButton) { 
                target.press(); 
                updateUI(target.params.label, target.params.description); 
                
                let firstRoom = target.params.label;
                
                if (firstRoom === 'CRASH' && roomPool.length > 0) {
                    firstRoom = roomPool[Math.floor(Math.random() * roomPool.length)];
                }
                
                const roomIndex = roomPool.indexOf(firstRoom);
                if (roomIndex > -1) {
                    roomPool.splice(roomIndex, 1); 
                }
                
                setTimeout(() => { teleportToRoom(firstRoom); }, 800); 
                return; 
            } 
            
            if (currentLocation === 'ROOM' && target === currentRoomButton) { 
                target.press(); 
                
                if (activeRoomType === 'LOCK' && lockShackle) { 
                    gsap.to(lockShackle.rotation, { 
                        z: 0, 
                        duration: 0.3, 
                        delay: 0.1, 
                        ease: "power4.in", 
                        onComplete: () => { 
                            playHeavyClunk(); 
                            gsap.to(camera.position, { y: "+=0.1", duration: 0.05, yoyo: true, repeat: 3 }); 
                        }
                    }); 
                    setTimeout(() => { progressToNextRoom("Space collapsing..."); }, 2500); 
                } 
                else if (activeRoomType === 'FLOW') { 
                    playLiquidDrop(); 
                    if (liquidSphere) { 
                        gsap.to(liquidSphere.scale, { x: 3.5, y: 0.01, z: 3.5, duration: 1.2, ease: "power2.inOut" }); 
                        gsap.to(liquidSphere.position, { y: 0.01, duration: 1.2, ease: "power2.inOut" }); 
                    } 
                    gsap.to(currentRoomButton.group.scale, { x: 2.5, y: 0.01, z: 2.5, duration: 1.2, ease: "power2.inOut" }); 
                    gsap.to(currentRoomButton.group.position, { y: -0.5, duration: 1.2, ease: "power2.inOut" }); 
                    gsap.to(currentRoomButton.labelMesh.material, { opacity: 0, duration: 0.8 }); 
                    setTimeout(() => { progressToNextRoom("Surface tension lost..."); }, 2000); 
                } 
                else if (activeRoomType === 'ABSORB' && absorbAssembly) { 
                    playMuffledThud(); 
                    playAbsorbSink();
                    const absorbDuration = 4.0; 
                    isTrapped = true; 
                    
                    gsap.to(currentRoomButton.group.position, { y: -1.0, duration: absorbDuration, ease: "power2.in" });
                    gsap.to(currentRoomButton.group.scale, { x: 0.8, y: 0.1, z: 0.8, duration: absorbDuration, ease: "power2.in" });

                    gsap.to(absorbAssembly.position, { y: -4, duration: absorbDuration, ease: "power2.in" }); 
                    
                    gsap.to(camera.position, { y: -1.0, duration: absorbDuration, ease: "power2.in" }); 
                    
                    gsap.to(camera, { fov: 30, duration: absorbDuration, ease: "power2.in", onUpdate: () => camera.updateProjectionMatrix() }); 
                    
                    if (absorbTopLight) {
                        gsap.to(absorbTopLight, { intensity: 0, duration: 1.0, delay: 3.0, ease: "power1.inOut" }); 
                        gsap.to(absorbTopLight.position, { y: -2, duration: absorbDuration, ease: "power2.in" });
                    }
                    if (absorbAmbient) gsap.to(absorbAmbient, { intensity: 0, duration: 1.0, delay: 3.0, ease: "power1.inOut" }); 
                    gsap.to(spotLight, { intensity: 0, duration: 1.0, delay: 3.0, ease: "power1.inOut" }); 
                    
                    setTimeout(() => { progressToNextRoom("Sunk into the void..."); }, absorbDuration * 1000 + 500); 
                }
                else if (activeRoomType === 'DELETE') { 
                    playGlassShatter(); 
                    isTrapped = true; 
                    shatterPieces.forEach(piece => { 
                        gsap.to(piece.position, { x: piece.position.x + (Math.random() - 0.5) * 20, y: piece.position.y + (Math.random() - 0.5) * 20, z: piece.position.z + (Math.random() - 0.5) * 20, duration: 1.5, ease: "expo.out" }); 
                        gsap.to(piece.rotation, { x: piece.rotation.x + Math.random() * Math.PI * 4, y: piece.rotation.y + Math.random() * Math.PI * 4, duration: 1.5, ease: "expo.out" }); 
                        gsap.to(piece.scale, { x: 0, y: 0, z: 0, duration: 1.0, delay: 0.3, ease: "power2.in" }); 
                    }); 
                    gsap.to(currentRoomButton.group.scale, { x: 0, y: 0, z: 0, duration: 0.5, ease: "back.in(2)" }); 
                    gsap.to(camera.position, { y: -10, duration: 1.5, ease: "power2.in" }); 
                    setTimeout(() => { progressToNextRoom("File corrupted..."); }, 2000); 
                }
                else if (activeRoomType === 'SQUISH' && squishAssembly) { 
                    isTrapped = true; 
                    gsap.to(squishAssembly.scale, { x: 0.9, y: 1.1, z: 0.9, duration: 0.4, ease: "power1.inOut" }); 
                    gsap.to(camera, { fov: 50, duration: 0.4, ease: "power1.inOut", onUpdate: () => camera.updateProjectionMatrix() }); 
                    setTimeout(() => { 
                        playHeavySquash(); 
                        gsap.to(camera.position, { x: "+=0.3", y: "+=0.3", z: "+=0.3", duration: 0.05, yoyo: true, repeat: 5, ease: "rough.ease" }); 
                        gsap.to(squishAssembly.scale, { 
                            x: 3.0, y: 0.02, z: 3.0, 
                            duration: 0.15, 
                            ease: "expo.in", 
                            onComplete: () => { 
                                gsap.to(squishAssembly.scale, { x: 0, y: 0, z: 0, duration: 0.3, ease: "power4.in" }); 
                                gsap.to(squishFatPedestal.scale, { x: 0, y: 0, z: 0, duration: 0.3, ease: "power4.in" }); 
                                gsap.to(currentRoomButton.group.scale, { x: 0, y: 0, z: 0, duration: 0.3, ease: "power4.in" }); 
                            } 
                        }); 
                        gsap.to(camera.position, { y: 0.1, duration: 0.15, ease: "expo.in" }); 
                        gsap.to(camera, { fov: 120, duration: 0.15, ease: "expo.in", onUpdate: () => camera.updateProjectionMatrix() }); 
                        if (squishTopLight) gsap.to(squishTopLight, { intensity: 0, duration: 0.2 }); 
                        setTimeout(() => { progressToNextRoom("Lethal compression detected."); }, 1500); 
                    }, 400); 
                }
                else if (activeRoomType === 'POWER') { 
                    playPowerOverload(); 
                    isTrapped = true; 
                    gsap.to(spotLight, { intensity: 0, duration: 1.5, ease: "power2.out" }); 
                    if (powerRoomLight) gsap.to(powerRoomLight, { intensity: 0, duration: 1.5, ease: "power2.out" }); 
                    powerFilaments.forEach(f => gsap.to(f.material, { emissiveIntensity: 0, duration: 1.5, ease: "power2.out" })); 
                    gsap.to(currentRoomButton.btnMesh.material, { emissiveIntensity: 150, duration: 2.8, ease: "expo.in" }); 
                    setTimeout(() => { 
                        fadeScreen.style.backgroundColor = '#ffffff'; 
                        gsap.to(fadeScreen, { opacity: 1, duration: 0.1, onComplete: () => { progressToNextRoom("System reset.", true); }}); 
                    }, 2800); 
                }
                else if (activeRoomType === 'TUNE') { 
                    tuneClickCount++; 
                    playDialClick(); 
                    gsap.to(currentRoomButton.btnMesh.rotation, { z: `+=${Math.PI / 4}`, duration: 0.2, ease: "back.out(2)" }); 
                    gsap.to(scene.background, { r: Math.random(), g: Math.random(), b: Math.random(), duration: 0.1 }); 
                    if (tuneClickCount >= 6) { 
                        isTrapped = true; 
                        gsap.to(activeRoomGroup.scale, { x: 2, y: 0.001, duration: 0.5, ease: "expo.in", onComplete: () => { progressToNextRoom("Frequency lost."); } }); 
                    } 
                }
                else if (activeRoomType === 'SAVE' && saveBoxLid) {
                    playSaveLatch(); 
                    isTrapped = true;
                    gsap.to(saveBoxLid.rotation, { 
                        x: 0, 
                        duration: 0.4, 
                        ease: "expo.in", 
                        onComplete: () => { 
                            playHeavyClunk(); 
                            gsap.to(camera.position, { y: "+=0.05", duration: 0.05, yoyo: true, repeat: 2 }); 
                        }
                    });
                    gsap.to(spotLight, { intensity: 0, duration: 0.3, delay: 0.2 });
                    setTimeout(() => { progressToNextRoom("State locked in vault."); }, 1200);
                }
                else if (activeRoomType === 'CLEAR' && clearRoomMesh) {
                    playCrystalClear(); 
                    isTrapped = true;
                    gsap.to(clearRoomMesh.material, { 
                        roughness: 0, 
                        opacity: 0, 
                        duration: 1.5, 
                        ease: "power1.inOut" 
                    });
                    gsap.to(currentRoomButton.group.scale, { 
                        x: 0, y: 0, z: 0, 
                        duration: 1.0, 
                        ease: "back.in(2)" 
                    });
                    setTimeout(() => { progressToNextRoom("Atmosphere cleared."); }, 1800);
                }
                else if (activeRoomType === 'OVERRIDE' && overrideGearLeft && overrideGearRight) {
                    playRustyGrind();
                    isTrapped = true;
                    
                    gsap.to(overrideGearLeft.position, { x: -1.8, duration: 2.0, ease: "power1.inOut" });
                    gsap.to(overrideGearLeft.rotation, { z: Math.PI, duration: 2.0, ease: "power1.inOut" });
                    
                    gsap.to(overrideGearRight.position, { x: 1.8, duration: 2.0, ease: "power1.inOut" });
                    gsap.to(overrideGearRight.rotation, { z: -Math.PI, duration: 2.0, ease: "power1.inOut" });
                    
                    gsap.to(camera.position, { 
                        x: "+=0.1", y: "+=0.1", 
                        duration: 0.05, 
                        yoyo: true, 
                        repeat: 40, 
                        ease: "rough.ease" 
                    });
                    
                    setTimeout(() => { progressToNextRoom("System override forced."); }, 2200);
                }
                else if (activeRoomType === 'VERIFY' && verifyScannerPlane) {
                    playCeramicPing();
                    playScannerHum();
                    isTrapped = true;

                    gsap.to(currentRoomButton.group.position, {
                        y: "-=0.1",
                        duration: 0.6,
                        ease: "elastic.out(1.5, 0.2)"
                    });

                    gsap.to(verifyScannerPlane.position, {
                        y: 0.5,
                        duration: 1.0,
                        ease: "power2.inOut",
                        yoyo: true,
                        repeat: 1,
                        onComplete: () => {
                            gsap.to(scene.background, { r: 0, g: 1, b: 0.5, duration: 0.1, yoyo: true, repeat: 1 });
                            gsap.to(spotLight.color, { r: 0, g: 1, b: 0.5, duration: 0.1 });
                            playCeramicPing(); 
                            setTimeout(() => { progressToNextRoom("Identity Verified."); }, 800);
                        }
                    });
                }
                else if (activeRoomType === 'CRASH' && crashCore) {
                    updateUI("SYSTEM", "CRITICAL HARDWARE FAILURE.");
                    playDigitalScreenScreech();
                    isTrapped = true;

                    glitchOverlay.classList.add('glitching');

                    const glitchColors = [0x00ffff, 0xff00ff, 0xffff00, 0xff0000, 0x00ff00, 0x0000ff, 0xffffff];
                    let colorIdx = 0;
                    crashCore.material.emissiveIntensity = 2.0; 
                    
                    crashGlitchInterval = setInterval(() => {
                        crashCore.material.emissive.setHex(glitchColors[colorIdx % glitchColors.length]);
                        crashCore.position.x = (Math.random() - 0.5) * 0.8;
                        crashCore.position.y = 1.5 + (Math.random() - 0.5) * 0.8;
                        colorIdx++;
                    }, 80);

                    gsap.to(camera.position, { 
                        x: "+=0.2", y: "+=0.2", z: "+=0.2", 
                        duration: 0.05, 
                        yoyo: true, 
                        repeat: 60, 
                        ease: "steps(1)" 
                    });
                    
                    gsap.to(camera, { 
                        fov: 90, 
                        duration: 0.1, 
                        yoyo: true, 
                        repeat: 30, 
                        ease: "steps(1)",
                        onUpdate: () => camera.updateProjectionMatrix()
                    });

                    gsap.to(currentRoomButton.group.scale, { x: 0, y: 0, z: 0, duration: 0.1 });

                    setTimeout(() => { 
                        clearInterval(crashGlitchInterval);
                        
                        gsap.to(scene.background, { r: 0, g: 0, b: 0, duration: 0.1 });
                        gsap.to(glitchOverlay, { opacity: 0, duration: 0.1 });
                        
                        fadeScreen.style.backgroundColor = '#000000'; 
                        gsap.to(fadeScreen, { 
                            opacity: 1, duration: 0.1, 
                            onComplete: () => { 
                                updateUI("SYSTEM", "SIGNAL LOST.");
                                setTimeout(() => { window.location.reload(); }, 2000);
                            }
                        }); 
                    }, 3000); 
                }
                else { 
                    setTimeout(() => { progressToNextRoom("Simulation ended."); }, 1500); 
                }
            } 
        } 
    } 
});

window.addEventListener('resize', () => { 
    camera.aspect = window.innerWidth / window.innerHeight; 
    camera.updateProjectionMatrix(); 
    renderer.setSize(window.innerWidth, window.innerHeight); 
}); 

camera.position.set(0, 2.0, 5); 

function animate() { 
    requestAnimationFrame(animate); 
    const time = performance.now(); 
    
    if (controls.isLocked === true) { 
        const delta = (time - prevTime) / 1000; 
        velocity.x -= velocity.x * 10.0 * delta; 
        velocity.z -= velocity.z * 10.0 * delta; 
        
        if (!isTrapped) { 
            direction.z = Number(moveForward) - Number(moveBackward); 
            direction.x = Number(moveRight) - Number(moveLeft); 
            direction.normalize(); 
            const speed = 40.0; 
            
            if (moveForward || moveBackward) velocity.z -= direction.z * speed * delta; 
            if (moveLeft || moveRight) velocity.x -= direction.x * speed * delta; 
        }
        
        controls.moveRight(-velocity.x * delta); 
        controls.moveForward(-velocity.z * delta); 
        
        if (currentLocation === 'CORRIDOR') { 
            if (camera.position.x < -3.5) camera.position.x = -3.5; 
            if (camera.position.x > 3.5) camera.position.x = 3.5; 
            if (!isStarted && camera.position.z < 0) camera.position.z = 0; 
        } else if (currentLocation === 'ROOM') { 
            const bound = 12; 
            if (camera.position.x < -bound) camera.position.x = -bound; 
            if (camera.position.x > bound) camera.position.x = bound; 
            if (camera.position.z < -4) camera.position.z = -4; 
            if (camera.position.z > bound) camera.position.z = bound; 
        } 
        
        spotLight.position.copy(camera.position); 
        spotLight.target.position.copy(camera.position).add(controls.getDirection(new THREE.Vector3())); 
    } 
    
    prevTime = time; 
    renderer.render(scene, camera); 
} 

animate();