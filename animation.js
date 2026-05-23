/**
 * WisMarket Architectural Engine For Immersive Visuals
 * Hooks Three.js Canvas and registers GSAP parameters.
 */

document.addEventListener('DOMContentLoaded', () => {
    initThreeBackground();
    initGSAPTransitions();
});

function initThreeBackground() {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    // Build scene, camera setup & pipeline renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Populate spatial multi-vertex system matrix
    const particleCount = window.innerWidth < 768 ? 400 : 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 12;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Material node definition mapping glowing vectors
    const material = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    camera.position.z = 5;

    // Track mouse coordinates for frame shifting
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    // Render loop orchestration
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Rotate point arrays inside global layout space
        particles.rotation.y = elapsedTime * 0.05;
        particles.rotation.x = elapsedTime * 0.02;

        // Apply interactive micro camera tracking transformations
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Catch responsive window size mutations
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function initGSAPTransitions() {
    // Register structural components for landing hero text animations
    if (document.querySelector('.hero-title-trigger')) {
        gsap.from('.hero-title-trigger', {
            duration: 1.2,
            y: 60,
            opacity: 0,
            ease: 'power4.out',
            stagger: 0.2
        });
    }

    // Bind analytical scroll engine trigger to stat counters
    const counters = document.querySelectorAll('.stat-counter-value');
    if (counters.length > 0) {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
            gsap.to(counter, {
                scrollTrigger: {
                    trigger: counter,
                    start: 'top 85%'
                },
                innerText: target,
                duration: 2,
                snap: { innerText: 1 },
                ease: 'power1.out'
            });
        });
    }
}