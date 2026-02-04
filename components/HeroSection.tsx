import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  
  // Interaction State
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const clickCountRef = useRef(0);
  const isEasterEggActiveRef = useRef(false);
  const easterEggTimeRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // Cleanup previous renderer
    if (rendererRef.current) {
        containerRef.current.innerHTML = '';
        rendererRef.current.dispose();
    }

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1e1b4b, 0.02);
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.set(35, 30, 35);
    camera.lookAt(0, 0, 0);

    // Raycaster for interaction
    const raycaster = new THREE.Raycaster();

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Lighting ---
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x2e1065, 0.6); 
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 50, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    const d = 25;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    // Magical Point Lights
    const magicBlue = new THREE.PointLight(0x06b6d4, 5, 60);
    magicBlue.position.set(-15, 20, -15);
    scene.add(magicBlue);

    const magicPink = new THREE.PointLight(0xd946ef, 5, 60);
    magicPink.position.set(15, 15, 15);
    scene.add(magicPink);

    const magicViolet = new THREE.PointLight(0x8b5cf6, 4, 50);
    magicViolet.position.set(0, -15, 0);
    scene.add(magicViolet);

    // The Core Light (Target for Easter Egg)
    const magicCore = new THREE.PointLight(0xf59e0b, 3, 30);
    magicCore.position.set(2, 8, 2);
    scene.add(magicCore);

    // --- Procedural Voxel Generation ---
    const voxels: { x: number; y: number; z: number; color: THREE.Color }[] = [];
    const addVoxel = (x: number, y: number, z: number, hex: number, variation = 0.05) => {
        const color = new THREE.Color(hex);
        const hsl = { h: 0, s: 0, l: 0 };
        color.getHSL(hsl);
        hsl.l += (Math.random() - 0.5) * variation * 2;
        hsl.s += (Math.random() - 0.5) * variation;
        color.setHSL(hsl.h, hsl.s, hsl.l);
        voxels.push({ x, y, z, color });
    };

    // 1. Island Base
    const radius = 12;
    for (let x = -radius; x <= radius; x++) {
        for (let z = -radius; z <= radius; z++) {
            const dist = Math.sqrt(x * x + z * z);
            if (dist <= radius) {
                const height = Math.floor(Math.sin(x * 0.15) * Math.cos(z * 0.15) * 2.5);
                const isEdge = dist > radius - 1;
                const grassColor = isEdge ? 0x34d399 : 0x10b981; 
                addVoxel(x, height, z, grassColor, 0.1); 
                const depth = Math.floor((radius - dist) * 0.9) + 2;
                for (let y = 1; y < depth; y++) {
                   const stoneColor = Math.random() > 0.7 ? 0x94a3b8 : 0x64748b; 
                   addVoxel(x, height - y, z, stoneColor, 0.05);
                }
            }
        }
    }

    // 2. Tree Trunk (Interaction Target)
    for (let y = 0; y < 14; y++) {
        const rad = 1.8 - (y * 0.08);
        for (let x = -2; x <= 2; x++) {
            for (let z = -2; z <= 2; z++) {
                if (x*x + z*z < rad*rad + Math.random() * 0.5) {
                    addVoxel(x, y + 1, z, 0x5d4037, 0.1);
                }
            }
        }
    }

    // 3. Canopy
    const canopyCenterY = 15;
    const canopyRadius = 8;
    for (let x = -canopyRadius; x <= canopyRadius; x++) {
        for (let y = -canopyRadius; y <= canopyRadius; y++) {
            for (let z = -canopyRadius; z <= canopyRadius; z++) {
                const dist = Math.sqrt(x*x + y*y + z*z);
                if (dist < canopyRadius - Math.random() * 1.5) {
                    const ratio = dist / canopyRadius;
                    let color = 0xffffff;
                    if (ratio < 0.4) color = 0xe0f2fe;
                    else if (ratio < 0.7) color = 0x60a5fa;
                    else color = 0xf472b6;
                    if (Math.random() > 0.4) {
                        addVoxel(x, y + canopyCenterY, z, color, 0.05);
                    }
                }
            }
        }
    }

    // 4. Props
    [{ x: 7, z: 6 }, { x: -5, z: 8 }].forEach(pos => {
        for(let y=0; y<5; y++) addVoxel(pos.x, y+2, pos.z, 0xf1f5f9);
        addVoxel(pos.x, 7, pos.z, 0xcbd5e1);
    });

    // --- Instanced Mesh ---
    const geometry = new THREE.BoxGeometry(0.96, 0.96, 0.96);
    const material = new THREE.MeshStandardMaterial({ 
        roughness: 0.4, 
        metalness: 0.1,
        color: 0xffffff 
    });
    
    const instancedMesh = new THREE.InstancedMesh(geometry, material, voxels.length);
    instancedMesh.castShadow = true;
    instancedMesh.receiveShadow = true;

    const dummy = new THREE.Object3D();
    voxels.forEach((voxel, i) => {
        dummy.position.set(voxel.x, voxel.y, voxel.z);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
        instancedMesh.setColorAt(i, voxel.color);
    });
    instancedMesh.instanceMatrix.needsUpdate = true;
    if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;

    const mainGroup = new THREE.Group();
    mainGroup.add(instancedMesh);
    scene.add(mainGroup);

    // --- Standard Particles ---
    const particleCount = 200;
    const particles = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.3, 0.3, 0.3),
        new THREE.MeshBasicMaterial({ color: 0xccfbf1, transparent: true, opacity: 0.9 }),
        particleCount
    );
    const particleData: { pos: THREE.Vector3, speed: number, offset: number, radius: number, phase: number }[] = [];
    
    for(let i=0; i<particleCount; i++) {
        const r = 10 + Math.random() * 12;
        const theta = Math.random() * Math.PI * 2;
        const y = Math.random() * 25;
        const pos = new THREE.Vector3(r * Math.cos(theta), y, r * Math.sin(theta));
        particleData.push({ 
            pos: pos.clone(), 
            speed: 0.01 + Math.random() * 0.02,
            offset: Math.random() * 100,
            radius: r,
            phase: Math.random() * Math.PI * 2
        });
        dummy.position.copy(pos);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
    }
    mainGroup.add(particles);

    // --- EASTER EGG PARTICLES (Golden Feathers) ---
    const eggParticleCount = 100;
    const eggParticles = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.5, 0.5, 0.5),
        new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0 }), // Hidden initially
        eggParticleCount
    );
    // Initialize off-screen/hidden
    for(let i=0; i<eggParticleCount; i++) {
        dummy.position.set(0, -100, 0); 
        dummy.updateMatrix();
        eggParticles.setMatrixAt(i, dummy.matrix);
    }
    mainGroup.add(eggParticles);

    // --- Interaction Handlers ---
    const onMouseMove = (event: MouseEvent) => {
        mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    
    const onTouchMove = (event: TouchEvent) => {
        if(event.touches.length > 0) {
            mouseRef.current.x = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
            mouseRef.current.y = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
        }
    };

    const onClick = (event: MouseEvent) => {
        // Calculate mouse position in normalized device coordinates
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

        // Raycast against the main voxel mesh
        const intersects = raycaster.intersectObject(instancedMesh);

        if (intersects.length > 0) {
            // Get the instance ID that was clicked
            const instanceId = intersects[0].instanceId;
            if (instanceId !== undefined) {
                // Get the matrix of the clicked instance to find its position
                instancedMesh.getMatrixAt(instanceId, dummy.matrix);
                dummy.position.setFromMatrixPosition(dummy.matrix);

                // Check if the clicked voxel is near the center (The Tree Trunk)
                // Radius 3 around X=0, Z=0.
                const distFromCenter = Math.sqrt(dummy.position.x ** 2 + dummy.position.z ** 2);
                
                if (distFromCenter < 3.5 && dummy.position.y > 0) {
                    clickCountRef.current += 1;
                    
                    // Visual Feedback for click (Log to console or slight flash could be added)
                    // console.log("Tree Hit!", clickCountRef.current);

                    if (clickCountRef.current === 3 && !isEasterEggActiveRef.current) {
                        triggerEasterEgg();
                    }
                }
            }
        }
    };

    const triggerEasterEgg = () => {
        isEasterEggActiveRef.current = true;
        easterEggTimeRef.current = 0;
        clickCountRef.current = 0; // Reset
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('click', onClick);

    // --- Animation Loop ---
    let animationId: number;
    const timeRef = { value: 0 };
    
    const animate = () => {
        animationId = requestAnimationFrame(animate);
        timeRef.value += 0.008;
        const t = timeRef.value;

        // 1. Standard Light Animation
        magicBlue.intensity = 4 + Math.sin(t * 1.5) * 1.5;
        magicPink.intensity = 4 + Math.cos(t * 1.2) * 1.5;
        magicViolet.intensity = 3 + Math.sin(t * 0.8) * 1.0;
        magicBlue.position.y = 20 + Math.sin(t) * 3;
        magicPink.position.y = 15 + Math.cos(t * 0.8) * 3;

        // 2. Easter Egg Animation Logic
        if (isEasterEggActiveRef.current) {
            easterEggTimeRef.current += 0.05;
            const et = easterEggTimeRef.current;

            // Flash Core Light: Burst then fade
            // Intensity peaks rapidly then sustains for a bit
            const burst = Math.max(0, Math.sin(et * 2) * 20); 
            if (et < Math.PI * 2) {
                magicCore.intensity = 5 + burst;
                magicCore.color.setHSL(0.1 + (et * 0.1), 1, 0.8); // Shift to bright gold/white
                magicCore.distance = 100; // Expand range
            } else {
                // Reset light slowly
                magicCore.intensity = THREE.MathUtils.lerp(magicCore.intensity, 3, 0.05);
                magicCore.color.lerp(new THREE.Color(0xf59e0b), 0.05);
                magicCore.distance = 30;
                
                // End sequence after some time
                if (et > 10) isEasterEggActiveRef.current = false;
            }

            // Animate Easter Egg Particles (The Spiral Burst)
            const eggMat = eggParticles.material as THREE.MeshBasicMaterial;
            eggMat.opacity = Math.max(0, Math.min(1, 4 - et * 0.5)); // Fade out over time

            for(let i=0; i<eggParticleCount; i++) {
                // Spiral Physics
                const angle = i * 0.5 + et * 2; // Spin fast
                const radius = (i % 5) * 0.5 + et * 2; // Expand out
                const height = (i % 10) + et * 5; // Shoot up

                dummy.position.set(
                    Math.cos(angle) * radius,
                    height,
                    Math.sin(angle) * radius
                );
                
                // Scale down as they go up
                const scale = Math.max(0, 1 - et * 0.1);
                dummy.scale.set(scale, scale, scale);
                dummy.rotation.set(et, et, et);
                dummy.updateMatrix();
                eggParticles.setMatrixAt(i, dummy.matrix);
            }
        } else {
             // Idle Core Light
             magicCore.intensity = 3 + Math.sin(t * 2) * 1;
             // Reset Easter Egg Particles to hidden
             for(let i=0; i<eggParticleCount; i++) {
                dummy.position.set(0, -100, 0);
                dummy.updateMatrix();
                eggParticles.setMatrixAt(i, dummy.matrix);
             }
        }
        eggParticles.instanceMatrix.needsUpdate = true;

        // 3. Object Rotation
        const targetX = mouseRef.current.y * 0.15; 
        const targetY = mouseRef.current.x * 0.15;
        targetRotationRef.current.x += (targetX - targetRotationRef.current.x) * 0.05;
        targetRotationRef.current.y += (targetY - targetRotationRef.current.y) * 0.05;
        mainGroup.rotation.x = Math.sin(timeRef.value * 0.3) * 0.05 + targetRotationRef.current.x; 
        mainGroup.rotation.y = timeRef.value * 0.15 + targetRotationRef.current.y;
        mainGroup.position.y = Math.sin(timeRef.value * 0.8) * 0.8;

        // 4. Standard Particles
        particleData.forEach((p, i) => {
            p.pos.y += Math.sin(timeRef.value + p.offset) * 0.03;
            const angle = timeRef.value * p.speed + p.offset;
            p.pos.x = Math.cos(angle) * p.radius;
            p.pos.z = Math.sin(angle) * p.radius;
            dummy.position.copy(p.pos);
            dummy.rotation.x += 0.02;
            dummy.rotation.z += 0.02;
            const scale = 1 + Math.sin(timeRef.value * 3 + p.phase) * 0.2;
            dummy.scale.set(scale, scale, scale);
            dummy.updateMatrix();
            particles.setMatrixAt(i, dummy.matrix);
            dummy.scale.set(1, 1, 1); 
        });
        particles.instanceMatrix.needsUpdate = true;

        renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
        if (!containerRef.current || !rendererRef.current) return;
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        const aspect = width / height;
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        if (width < 640) camera.position.set(45, 50, 45); 
        else if (width < 1024) camera.position.set(40, 40, 40);
        else camera.position.set(35, 30, 35);
        camera.lookAt(0, 0, 0);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('click', onClick); // Clean up click listener
        cancelAnimationFrame(animationId);
        if (rendererRef.current) {
            rendererRef.current.dispose();
            scene.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    object.geometry.dispose();
                    if (object.material instanceof THREE.Material) object.material.dispose();
                }
            });
        }
    };
  }, []);

  return (
    <div className="relative w-full bg-gradient-to-b from-slate-900 via-indigo-950 to-indigo-900 overflow-hidden min-h-[650px] flex flex-col items-center justify-center pt-8">
      {/* Decorative Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      {/* 3D Scene Container */}
      <div className="absolute inset-0 z-0 cursor-move active:cursor-grabbing">
         <div ref={containerRef} className="w-full h-full outline-none" />
      </div>

      {/* Title Overlay */}
      <div className="relative z-10 text-center mb-8 pointer-events-none select-none px-4">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-[0_0_25px_rgba(99,102,241,0.5)]">
          MyNAO <span className="text-indigo-300 text-3xl md:text-5xl font-light block md:inline mt-2 md:mt-0">我的娜儿</span>
        </h1>
        <p className="text-indigo-100/90 text-lg md:text-xl max-w-2xl mx-auto font-light tracking-wide backdrop-blur-sm py-2 rounded-lg bg-black/10 border border-white/5">
          重铸爱琳荣光，我辈义不容辞。
          <br/>
          <span className="text-sm opacity-75 mt-2 inline-block font-mono text-indigo-200">Mabinogi Fantasy Life Toolkit</span>
        </p>
      </div>

      {/* Decorative Overlay Gradient at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>
    </div>
  );
};

export default HeroSection;