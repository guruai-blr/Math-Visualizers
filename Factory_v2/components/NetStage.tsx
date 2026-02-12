
import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

// Using global THREE object as per architectural patterns in other stage files.
const THREE = (window as any).THREE;

export const NetStage: React.FC<{ engine: MathEngine }> = ({ engine }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<any>(null);
    const rendererRef = useRef<any>(null);

    // Subscribe to engine for re-renders on variable changes (fold, shape).
    useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    useEffect(() => {
        if (!mountRef.current || !THREE) return;
        const mount = mountRef.current;
        
        // --- SCENE SETUP ---
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        const scene = new THREE.Scene();
        sceneRef.current = scene;
        const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.set(5, 5, 5);
        camera.lookAt(0, 0, 0);

        const ambient = new THREE.AmbientLight(0xffffff, 0.9);
        scene.add(ambient);
        const directional = new THREE.DirectionalLight(0xffffff, 0.6);
        directional.position.set(10, 10, 10);
        scene.add(directional);

        let group = new THREE.Group();
        scene.add(group);

        const material = new THREE.MeshPhongMaterial({ 
            color: 0x6366f1, 
            side: THREE.DoubleSide, 
            shininess: 80,
            transparent: true,
            opacity: 0.9
        });
        
        // --- NET BUILDING LOGIC ---
        // FIX: Completed the buildNet implementation and ensured it returns a valid ReactNode.
        const buildNet = () => {
            scene.remove(group);
            group = new THREE.Group();
            scene.add(group);
            
            const fold = (engine.getEntity('fold') as VariableEntity)?.value ?? 0;
            const shape = (engine.getEntity('shape') as VariableEntity)?.value ?? 1;
            
            // Normalize fold value: 0 is flat (unfolded), 100 is vertical (folded).
            // angle = 0 when folded (100), angle = -PI/2 when unfolded (0)
            const angle = -((100 - fold) / 100) * (Math.PI / 2);

            if (shape === 1) { // Cube
                // Bottom face
                const bottom = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                bottom.rotation.x = -Math.PI / 2;
                group.add(bottom);

                // Front face
                const fGrp = new THREE.Group();
                fGrp.position.set(0, 0, 1);
                const front = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                front.position.set(0, 1, 0);
                fGrp.rotation.x = angle;
                fGrp.add(front);
                group.add(fGrp);

                // Back face
                const bGrp = new THREE.Group();
                bGrp.position.set(0, 0, -1);
                const back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                back.position.set(0, 1, 0);
                bGrp.rotation.x = -angle;
                bGrp.add(back);
                group.add(bGrp);

                // Left face
                const lGrp = new THREE.Group();
                lGrp.position.set(-1, 0, 0);
                const left = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                left.rotation.y = Math.PI / 2;
                left.position.set(0, 1, 0);
                lGrp.rotation.z = angle;
                lGrp.add(left);
                group.add(lGrp);

                // Right face
                const rGrp = new THREE.Group();
                rGrp.position.set(1, 0, 0);
                const right = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                right.rotation.y = -Math.PI / 2;
                right.position.set(0, 1, 0);
                rGrp.rotation.z = -angle;
                rGrp.add(right);
                group.add(rGrp);

                // Top face (chained to front)
                const tGrp = new THREE.Group();
                tGrp.position.set(0, 2, 0);
                const top = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                top.position.set(0, 1, 0);
                tGrp.rotation.x = angle;
                tGrp.add(top);
                fGrp.add(tGrp);

            } else { // Square Pyramid
                // Base
                const bottom = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
                bottom.rotation.x = -Math.PI / 2;
                group.add(bottom);

                // Triangle side geometry
                const triGeo = new THREE.BufferGeometry();
                const vertices = new Float32Array([
                    0, 2, 0,   // Top vertex
                    -1, 0, 0,  // Bottom left
                    1, 0, 0    // Bottom right
                ]);
                triGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
                triGeo.computeVertexNormals();

                // 4 triangle sides
                // For a square pyramid with base side 2, folded angle is slightly less than 90 deg.
                const sides = [
                    { pos: [0, 0, 1], rotX: (Math.PI / 2.5) + angle, rotY: 0 },
                    { pos: [0, 0, -1], rotX: -(Math.PI / 2.5) - angle, rotY: Math.PI },
                    { pos: [-1, 0, 0], rotX: (Math.PI / 2.5) + angle, rotY: Math.PI / 2 },
                    { pos: [1, 0, 0], rotX: (Math.PI / 2.5) + angle, rotY: -Math.PI / 2 },
                ];

                sides.forEach(s => {
                    const sGrp = new THREE.Group();
                    sGrp.position.set(s.pos[0], 0, s.pos[2]);
                    sGrp.rotation.y = s.rotY;
                    sGrp.rotation.x = s.rotX;
                    const side = new THREE.Mesh(triGeo, material);
                    sGrp.add(side);
                    group.add(sGrp);
                });
            }
        };

        buildNet();

        // --- ANIMATION LOOP ---
        let animationId: number;
        const animate = () => {
            animationId = requestAnimationFrame(animate);
            group.rotation.y += 0.005;
            renderer.render(scene, camera);
        };
        animate();

        // Sync with engine updates
        const unsubscribe = engine.subscribe(buildNet);

        const handleResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        // --- CLEANUP ---
        return () => {
            unsubscribe();
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
            if (mount && mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
            renderer.dispose();
            material.dispose();
        };
    }, [engine]);

    return (
        <div ref={mountRef} className="w-full h-full bg-slate-50 relative">
            <div className="absolute top-4 left-4 text-[10px] font-black text-slate-400 uppercase tracking-widest pointer-events-none">
                3D Net Visualization
            </div>
        </div>
    );
};
