import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

const THREE = (window as any).THREE;

export const MorphStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    useEffect(() => {
        if (!mountRef.current || !THREE) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        mountRef.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8fafc);
        const camera = new THREE.PerspectiveCamera(45, mountRef.current.clientWidth / mountRef.current.clientHeight, 1, 1000);
        camera.position.set(0, 5, 10);
        camera.lookAt(0, 0, 0);

        const light = new THREE.PointLight(0xffffff, 1);
        light.position.set(5, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.4));

        const sphereGeo = new THREE.SphereGeometry(2, 64, 64);
        const cylGeo = new THREE.CylinderGeometry(1.5, 1.5, 4.5, 64, 64);
        
        const material = new THREE.MeshStandardMaterial({ 
            color: 0x4f46e5, 
            roughness: 0.1, 
            metalness: 0.8,
            flatShading: false
        });

        const mesh = new THREE.Mesh(sphereGeo, material);
        scene.add(mesh);

        const animate = () => {
            requestAnimationFrame(animate);
            const melt = (engine.getEntity('melt') as VariableEntity)?.value || 0;
            const factor = melt / 100;
            
            // Simplified morph via scaling and geometry switch for stability
            if (factor < 0.1) {
                mesh.geometry = sphereGeo;
                mesh.scale.set(1, 1, 1);
            } else if (factor > 0.9) {
                mesh.geometry = cylGeo;
                mesh.scale.set(1, 1, 1);
            } else {
                // visual "melting" effect
                mesh.scale.y = 1 - factor * 0.5;
                mesh.scale.x = 1 + factor * 0.2;
                mesh.rotation.y += 0.01;
            }
            
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            renderer.dispose();
            if(mountRef.current) mountRef.current.removeChild(renderer.domElement);
        };
    }, [engine]);

    return <div ref={mountRef} className="w-full h-full" />;
};