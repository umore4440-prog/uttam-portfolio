/* =========================================================
   UTTAM MORE — 2026 PORTFOLIO SCRIPT (FULL ANIMATIONS)
   ========================================================= */

// 1. Typing Animation
try {
    const typingEl = document.querySelector('.typing');
    const phrases = [
        'CSD STUDENT · MIT CSN',
        'FULL-STACK DEVELOPER',
        'PYTHON & ESP32 BUILDER',
        'DESIGN-DRIVEN CODER'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function runTyping() {
        if (!typingEl) return;
        const current = phrases[phraseIndex];

        if (!isDeleting) {
            typingEl.textContent = current.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(runTyping, 1600);
                return;
            }
        } else {
            typingEl.textContent = current.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        setTimeout(runTyping, isDeleting ? 45 : 85);
    }
    runTyping();
} catch (err) {
    console.warn('Typing error:', err.message);
}


// 2. Scroll Progress Bar & Active Nav Link
try {
    const progressBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    function updateScrollUI() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        let currentId = '';
        sections.forEach((sec) => {
            if (scrollTop >= sec.offsetTop - 220) {
                currentId = sec.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
} catch (err) {
    console.warn('Scroll UI error:', err.message);
}


// 3. Lenis Smooth Scrolling
try {
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.95
        });

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId && targetId.length > 1) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        lenis.scrollTo(targetEl, { offset: -20 });
                    }
                }
            });
        });

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        } else {
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    }
} catch (err) {
    console.warn('Lenis disabled:', err.message);
}


// 4. Three.js Moving Particle Background with Glowing Orange Lights
try {
    const canvas = document.getElementById('background-canvas');

    if (canvas && typeof THREE !== 'undefined') {
        function createGlowTexture(inner, mid, outer) {
            const texCanvas = document.createElement('canvas');
            texCanvas.width = 64;
            texCanvas.height = 64;
            const ctx = texCanvas.getContext('2d');

            const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
            grad.addColorStop(0, inner);
            grad.addColorStop(0.3, mid);
            grad.addColorStop(1, outer);

            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 64, 64);
            return new THREE.CanvasTexture(texCanvas);
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 55;

        const renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Drifting particles
        const particleCount = 650;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const palette = [
            new THREE.Color('#ff4935'),
            new THREE.Color('#ff7b3a'),
            new THREE.Color('#ffa260'),
            new THREE.Color('#8ab4f8'),
            new THREE.Color('#ffffff')
        ];

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 140;
            positions[i3 + 1] = (Math.random() - 0.5) * 100;
            positions[i3 + 2] = (Math.random() - 0.5) * 80;

            const roll = Math.random();
            const color =
                roll < 0.45 ? palette[0] :
                roll < 0.70 ? palette[1] :
                roll < 0.85 ? palette[2] :
                roll < 0.94 ? palette[3] : palette[4];

            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMat = new THREE.PointsMaterial({
            size: 1.5,
            map: createGlowTexture(
                'rgba(255, 255, 255, 1)',
                'rgba(255, 140, 80, 0.45)',
                'rgba(0, 0, 0, 0)'
            ),
            transparent: true,
            opacity: 0.85,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // Glowing orange light orbs
        const orbCount = 22;
        const orbPositions = new Float32Array(orbCount * 3);
        const orbBaseY = [];
        const orbSpeeds = [];

        for (let i = 0; i < orbCount; i++) {
            const i3 = i * 3;
            orbPositions[i3] = (Math.random() - 0.5) * 120;
            orbPositions[i3 + 1] = (Math.random() - 0.5) * 80;
            orbPositions[i3 + 2] = (Math.random() - 0.5) * 50 - 10;
            orbBaseY.push(orbPositions[i3 + 1]);
            orbSpeeds.push(0.4 + Math.random() * 0.6);
        }

        const orbGeo = new THREE.BufferGeometry();
        orbGeo.setAttribute('position', new THREE.BufferAttribute(orbPositions, 3));

        const orbMat = new THREE.PointsMaterial({
            size: 15,
            map: createGlowTexture(
                'rgba(255, 110, 60, 0.75)',
                'rgba(255, 73, 53, 0.22)',
                'rgba(255, 73, 53, 0)'
            ),
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const orbs = new THREE.Points(orbGeo, orbMat);
        scene.add(orbs);

        let targetMouseX = 0;
        let targetMouseY = 0;

        window.addEventListener('mousemove', (e) => {
            targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const clock = new THREE.Clock();

        function animateBg() {
            const elapsed = clock.getElapsedTime();
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
            const scrollRatio = window.scrollY / maxScroll;

            particles.rotation.y = elapsed * 0.03 + targetMouseX * 0.08;
            particles.rotation.x = Math.sin(elapsed * 0.08) * 0.05 + targetMouseY * 0.05;
            particles.position.y = scrollRatio * 12;

            const orbAttr = orbGeo.getAttribute('position');
            for (let i = 0; i < orbCount; i++) {
                orbAttr.array[i * 3 + 1] = orbBaseY[i] + Math.sin(elapsed * orbSpeeds[i] + i) * 3.5;
            }
            orbAttr.needsUpdate = true;

            orbs.rotation.y = -elapsed * 0.015 + targetMouseX * 0.05;
            camera.position.x += (targetMouseX * 3 - camera.position.x) * 0.04;
            camera.position.y += (-targetMouseY * 2.5 - camera.position.y) * 0.04;
            camera.position.z = 55 - scrollRatio * 10;

            renderer.render(scene, camera);
            requestAnimationFrame(animateBg);
        }
        animateBg();
    }
} catch (err) {
    console.warn('Three.js background disabled:', err.message);
}


// 5. Custom Cursor (Desktop Mouse Only)
try {
    const cursorDot = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (
        cursorDot &&
        cursorFollower &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
        document.body.classList.add('custom-cursor-active');

        let mouseX = -100;
        let mouseY = -100;
        let followerX = -100;
        let followerY = -100;
        let cursorVisible = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!cursorVisible) {
                cursorDot.style.opacity = '1';
                cursorFollower.style.opacity = '1';
                followerX = mouseX;
                followerY = mouseY;
                cursorVisible = true;
            }

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorFollower.style.opacity = '0';
            cursorVisible = false;
        });

        function followMouse() {
            followerX += (mouseX - followerX) * 0.14;
            followerY += (mouseY - followerY) * 0.14;
            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;
            requestAnimationFrame(followMouse);
        }
        followMouse();

        const hoverTargets = 'a, button, .exp-card, .offer-card, .status-card, .step-pill, .pill-btn';
        document.querySelectorAll(hoverTargets).forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('cursor-hover');
                cursorFollower.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('cursor-hover');
                cursorFollower.classList.remove('cursor-hover');
            });
        });
    }
} catch (err) {
    console.warn('Custom cursor disabled:', err.message);
}


// 6. GSAP Scroll & Entrance Animations
try {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Intro Entrance
        const heroLeft = document.querySelector('.hero-left');
        const heroCards = document.querySelector('.hero-cards');

        if (heroLeft) {
            gsap.from(heroLeft.children, {
                opacity: 0,
                y: 32,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out',
                clearProps: 'transform'
            });
        }

        if (heroCards) {
            gsap.from(heroCards.children, {
                opacity: 0,
                y: 36,
                scale: 0.95,
                duration: 0.8,
                stagger: 0.15,
                delay: 0.2,
                ease: 'power3.out',
                clearProps: 'transform'
            });
        }

        // Project Cards Stagger
        gsap.from('.exp-card', {
            opacity: 0,
            y: 45,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: '.exp-grid',
                start: 'top 88%',
                once: true
            }
        });

        // Process Ladder Steps
        gsap.from('.step-pill', {
            opacity: 0,
            x: -36,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: '.steps-ladder',
                start: 'top 88%',
                once: true
            }
        });

        // Skills / What I Build Cards
        gsap.from('.offer-card', {
            opacity: 0,
            y: 40,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: '.offer-grid',
                start: 'top 88%',
                once: true
            }
        });

        // Skill Pills Pop-In
        gsap.from('.skill-pills span', {
            opacity: 0,
            scale: 0.8,
            y: 14,
            duration: 0.5,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: '.skill-pills',
                start: 'top 90%',
                once: true
            }
        });

        // All Other .reveal Elements (Section Headers, About, etc.)
        const handled = '.hero-left, .hero-cards, .exp-card, .step-pill, .offer-card';
        document.querySelectorAll('.reveal').forEach((el) => {
            if (el.matches(handled)) return;

            gsap.from(el, {
                opacity: 0,
                y: 35,
                duration: 0.8,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    once: true
                }
            });
        });

        // Footer Mega Title Scroll Parallax
        const megaTitle = document.querySelector('.mega-title');
        if (megaTitle) {
            gsap.from(megaTitle, {
                y: 40,
                opacity: 0.4,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.footer-hero',
                    start: 'top 92%',
                    end: 'top 45%',
                    scrub: true
                }
            });
        }

        window.addEventListener('load', () => ScrollTrigger.refresh());
    }
} catch (err) {
    console.warn('GSAP animations error:', err.message);
}


// 7. 3D Tilt Hover on Cards
try {
    document.querySelectorAll('.exp-card, .offer-card, .status-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y / rect.height) - 0.5) * -12;
            const rotateY = ((x / rect.width) - 0.5) * 12;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
} catch (err) {
    console.warn('3D tilt disabled:', err.message);
}