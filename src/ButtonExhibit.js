import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export class ButtonExhibit {
  constructor(scene, x, z, params = {}) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.position.set(x, 0, z);
    
    this.type = params.type || 'standard';
    this.pressedCount = 0;
    this.isLocked = false; // 用于专属的锁死逻辑

    this.params = {
      color: params.color || 0xffffff,
      roughness: params.roughness ?? 0.4,
      metalness: params.metalness ?? 0.1,
      clearcoat: params.clearcoat ?? 0.5,
      transmission: params.transmission ?? 0,
      emissive: params.emissive || 0x000000,
      label: params.label || "ITEM",
      isMirror: params.isMirror || false,
      description: params.description || "Standard physical interaction."
    };

    if (params.textColor) {
      this.textColor = params.textColor;
    } else {
      const color = new THREE.Color(this.params.color);
      const brightness = (color.r * 299 + color.g * 587 + color.b * 114) / 1000;
      this.textColor = brightness > 0.5 ? "#000000" : "#FFFFFF";
    }

    this.isShattered = false;
    this.init();
    this.scene.add(this.group);
  }

  createLabelTexture(text, textColor) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = 512;
    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 90px Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text.toUpperCase(), size / 2, size / 2);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  init() {
    const baseGeo = new THREE.BoxGeometry(2, 0.4, 2);
    const baseMat = new THREE.MeshPhysicalMaterial({ color: 0x111111, roughness: 0.8 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.2;
    base.receiveShadow = true;
    this.group.add(base);

    const btnGeo = new RoundedBoxGeometry(1.4, 0.5, 1.4, 8, 0.1);
    this.btnMat = new THREE.MeshPhysicalMaterial({ 
      color: this.params.color,
      roughness: this.params.roughness,
      metalness: this.params.metalness,
      clearcoat: this.params.clearcoat,
      transmission: this.params.transmission,
      emissive: this.params.emissive,
      emissiveIntensity: this.params.emissive !== 0x000000 ? 1 : 0,
      transparent: this.params.transmission > 0,
      thickness: 1.0
    });
    this.btnMesh = new THREE.Mesh(btnGeo, this.btnMat);
    this.btnMesh.position.y = 0.25;
    this.btnMesh.castShadow = true;
    this.btnMesh.userData.parentClass = this;
    this.group.add(this.btnMesh);

    const labelTexture = this.createLabelTexture(this.params.label, this.textColor);
    const labelGeo = new THREE.PlaneGeometry(1.2, 1.2);
    const labelMat = new THREE.MeshBasicMaterial({ map: labelTexture, transparent: true, polygonOffset: true, polygonOffsetFactor: -4 });
    this.labelMesh = new THREE.Mesh(labelGeo, labelMat);
    this.labelMesh.rotation.x = -Math.PI / 2;
    this.labelMesh.position.y = 0.251;
    this.btnMesh.add(this.labelMesh);
  }

  applyShatter() {
    if (this.isShattered) return;
    this.isShattered = true;
    this.btnMat.color.set(0x333333);
    this.labelMesh.visible = false;
    gsap.to(this.group.rotation, { z: 0.1, x: 0.1, duration: 0.05, yoyo: true, repeat: 5 });
  }

  press() {
    // 单次交互逻辑锁
    if (this.type === 'faulty' && this.pressedCount >= 1) return;
    if (this.type === 'lock' && this.isLocked) return;

    this.pressedCount++;

    gsap.killTweensOf(this.btnMesh.position);
    gsap.killTweensOf(this.btnMesh.scale);
    gsap.killTweensOf(this.btnMesh.rotation);

    if (this.type === 'vacuum') gsap.to(this.btnMat, { emissiveIntensity: 5.0, duration: 0.2, yoyo: true, repeat: 1 });

    switch(this.type) {
      // 绝对锁死：砸到底部，颜色变暗，不反弹
      case 'lock': 
        this.isLocked = true;
        gsap.to(this.btnMesh.position, { y: -0.05, duration: 0.15, ease: "power4.in" });
        gsap.to(this.btnMat.color, { r: 0.3, g: 0.3, b: 0.3, duration: 0.2 });
        break;

      case 'standard': gsap.to(this.btnMesh.position, { y: 0.05, duration: 0.1, onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 0.5, ease: "back.out(2)" }) }); break;
      case 'heavy': gsap.to(this.btnMesh.position, { y: 0.02, duration: 0.5, ease: "power4.out", onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 0.8, ease: "power2.inOut" }) }); break;
      case 'liquid': gsap.to(this.btnMesh.scale, { x: 1.4, z: 1.4, y: 0.2, duration: 0.15, onComplete: () => gsap.to(this.btnMesh.scale, { x: 1, z: 1, y: 1, duration: 1, ease: "elastic.out(1, 0.4)" }) }); break;
      case 'sticky': gsap.to(this.btnMesh.position, { y: 0.02, duration: 0.1, onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 1.8, ease: "back.in(4)" }) }); break;
      case 'shatter': gsap.to(this.btnMesh.position, { y: 0.05, duration: 0.05, onComplete: () => { if(this.params.isMirror) this.applyShatter(); gsap.to(this.btnMesh.position, { y: 0.25, duration: 0.5 }); } }); break;
      case 'magnetic': gsap.to(this.btnMesh.position, { y: 0.01, duration: 0.03, onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 0.8, delay: 0.5, ease: "expo.out" }) }); break;
      case 'ghost': gsap.to(this.btnMat, { opacity: 0.3, duration: 0.1, yoyo: true, repeat: 3 }); break;
      case 'pneumatic': gsap.to(this.btnMesh.position, { y: 0.05, duration: 0.3, ease: "none", onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 2.0, ease: "none" }) }); break;
      case 'kinetic': gsap.to(this.btnMesh.rotation, { y: "+=" + Math.PI*0.5, duration: 0.5, ease: "back.out(1.2)" }); break;
      case 'faulty': gsap.to(this.btnMesh.position, { y: 0.15, duration: 0.03, yoyo: true, repeat: 15, onComplete: () => { gsap.to(this.btnMesh.position, { y: 0.1 }); this.btnMat.color.set(0x330000); }}); break;
      case 'toggle': gsap.to(this.btnMesh.rotation, { z: 0.4, duration: 0.2, yoyo: true, repeat: 1 }); break;
      case 'soft': gsap.to(this.btnMesh.position, { y: -0.15, duration: 0.2, onComplete: () => gsap.to(this.btnMesh.position, { y: 0.25, duration: 3.0, ease: "sine.inOut" }) }); break;
    }
  }
}