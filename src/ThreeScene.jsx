import { useRef, useEffect } from "react";
import * as THREE from "three";
import fragmentShader from "./shaders/fragment.glsl";
import vertexShader from "./shaders/vertex.glsl";
import gsap from "gsap";

const ThreeScene = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        // Scene
        const scene = new THREE.Scene();

        // Camera
        const distance = 20;
        const fov = Math.atan((window.innerHeight / 2) / distance) * (180 / Math.PI) * 2;
        const camera = new THREE.PerspectiveCamera(
            fov,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = distance;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

         const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        if (mountRef.current) {
            mountRef.current.appendChild(renderer.domElement);
        }

        const images = document.querySelectorAll('img');
        const planes = [];
        const loader = new THREE.TextureLoader();

        images.forEach((image, idx) => {
            loader.load(
                image.src,
                (texture) => {
                    const imgbounds = image.getBoundingClientRect();
                    const material = new THREE.ShaderMaterial({
                        vertexShader,
                        fragmentShader,
                        uniforms: {
                            uTexture: { value: texture },
                            uMouse: { value: new THREE.Vector2(0.5, 0.5) },
                            uHover: { value: 0 }
                        }
                    });
                    const geometry = new THREE.PlaneGeometry(imgbounds.width, imgbounds.height);
                    const plane = new THREE.Mesh(geometry, material);
                    plane.position.set(
                        imgbounds.left - window.innerWidth / 2 + imgbounds.width / 2,
                        -imgbounds.top + window.innerHeight / 2 - imgbounds.height / 2,
                        0
                    );
                    planes[idx] = plane;
                    scene.add(plane);
                },
                undefined,
                (err) => {
                    console.error('Texture loading error for', image.src, err);
                }
            );
        });

        function updatePlanePositions() {
            planes.forEach((plane, index) => {
                const image = images[index];
                const imgbounds = image.getBoundingClientRect();
                plane.position.set(
                    imgbounds.left - window.innerWidth / 2 + imgbounds.width / 2,
                    -imgbounds.top + window.innerHeight / 2 - imgbounds.height / 2,
                    0
                );
            });
        }


        

        // Handle resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            updatePlanePositions();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);


        // Raycaster and mouse
       

       window.addEventListener('mousemove', (event) => {
             mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(planes);

            planes.forEach(plane => {
                gsap.to(plane.material.uniforms.uHover, { value: 0, duration: 0.5 });
            });

            if (intersects.length > 0) {
                const intersect = intersects[0];
                const uv = intersect.uv;
                
                gsap.to(intersect.object.material.uniforms.uHover, { value: 1, duration: 0.5 });
                intersect.object.material.uniforms.uMouse.value.set(uv.x, uv.y);
                
            }
        });


        // Animation loop
        const animate = () => {
            renderer.render(scene, camera);
            updatePlanePositions();
            requestAnimationFrame(animate);
        };
        animate();

        
        

        // Cleanup
        return () => {
            window.removeEventListener("resize", handleResize);
            renderer.dispose();
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="fixed top-0 left-0 z-[-1] w-screen h-screen overflow-hidden"
        />
    );
};

export default ThreeScene;