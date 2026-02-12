import { useEffect, useRef, useSyncExternalStore } from 'react';
import { MathEngine } from '../MathEngine';
import { VariableEntity } from '../types';

// Use a type assertion for the global THREE object
const THREE = (window as any).THREE;

interface Stage3DProps {
    engine: MathEngine;
}

export const Stage3D: React.FC<Stage3DProps> = ({ engine }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const meshRef = useRef<any>(null);

    // Subscribe to engine updates
    const entities = useSyncExternalStore(engine.subscribe, engine.getSnapshot);

    useEffect(() => {
        if (!mountRef.current || !THREE) return;

        const currentMount = mountRef.current;

        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8fafc);

        // Camera
        const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
        camera.position.set(4, 5, 8);
        camera.lookAt(0, 1, 0);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        currentMount.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7.5);
        scene.add(directionalLight);

        // Grid helper
        const gridHelper = new THREE.GridHelper(20, 20, 0xcbd5e1, 0xf1f5f9);
        scene.add(gridHelper);

        // Materials
        const material = new THREE.MeshStandardMaterial({
            color: 0x6366f1,
            roughness: 0.4,
            metalness: 0.3,
            side: THREE.DoubleSide
        });

        // Update function to be called on engine changes
        const updateGeometry = () => {
            if (meshRef.current) {
                scene.remove(meshRef.current);
                meshRef.current.geometry.dispose();
            }

            const r = (engine.getEntity('r') as VariableEntity)?.value || 1;
            const R_top = (engine.getEntity('R') as VariableEntity)?.value || 0; // Top radius for frustum fallback
            const h = (engine.getEntity('h') as VariableEntity)?.value || 2;
            const shapeType = (engine.getEntity('shapeType') as VariableEntity)?.value || 1;
            
            let geometry;
            // Scaling units for visualization (0.3 factor)
            const scale = 0.3;

            switch(shapeType) {
                case 1: // Cylinder
                    geometry = new THREE.CylinderGeometry(r * scale, r * scale, h * scale, 32);
                    material.color.set(0x3b82f6);
                    break;
                case 2: // Sphere
                    geometry = new THREE.SphereGeometry(r * scale, 32, 32);
                    material.color.set(0xef4444);
                    break;
                case 3: // Cone
                    geometry = new THREE.ConeGeometry(r * scale, h * scale, 32);
                    material.color.set(0x10b981);
                    break;
                case 4: // Frustum
                    geometry = new THREE.CylinderGeometry(R_top * scale, r * scale, h * scale, 32);
                    material.color.set(0x6366f1);
                    break;
                default:
                    geometry = new THREE.BoxGeometry(1, 1, 1);
            }

            const mesh = new THREE.Mesh(geometry, material);
            
            // Offset y so the base sits on the grid
            if (shapeType === 2) { // Sphere centers on origin
                mesh.position.y = r * scale;
            } else {
                mesh.position.y = (h * scale) / 2;
            }
            
            meshRef.current = mesh;
            scene.add(mesh);
        };
        
        // Initial geometry creation
        updateGeometry();

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);
            if (meshRef.current) {
                meshRef.current.rotation.y += 0.005;
            }
            renderer.render(scene, camera);
        };
        animate();

        // Handle resize
        const handleResize = () => {
            if (!currentMount) return;
            camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        };
        window.addEventListener('resize', handleResize);
        
        // Subscribe to engine for updates
        const unsubscribe = engine.subscribe(updateGeometry);

        // Cleanup
        return () => {
            unsubscribe();
            window.removeEventListener('resize', handleResize);
            if (currentMount && renderer.domElement && currentMount.contains(renderer.domElement)) {
                currentMount.removeChild(renderer.domElement);
            }
            renderer.dispose();
            if(meshRef.current) meshRef.current.geometry.dispose();
            material.dispose();
        };
    }, [engine]);

    return <div ref={mountRef} className="w-full h-full" />;
};