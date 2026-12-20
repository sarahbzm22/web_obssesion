
(() => {
    "use strict";

    /* =========================================================
       CONFIGURACIÓN
       ========================================================= */

    const DEV_MODE = false;

    /* =========================================================
       ELEMENTOS DEL DOM
       ========================================================= */

    const intro = document.getElementById("intro-screen");
    const enterButton = document.getElementById("enter-button");

    // Detectar si estamos en Home.
    // Home tiene la sección con id="obsession".
    const isHomePage = Boolean(
        document.getElementById("obsession")
    );

    const heroTitle = document.getElementById("hero-title");
    const heroKicker = document.querySelector(".hero-kicker");
    const heroSubtitle = document.querySelector(".hero-subtitle");

    const header = document.getElementById("site-header");
    const audioPlayer = document.getElementById("audio-player");

    const audio = document.getElementById("background-audio");
    const playButton = document.getElementById("audio-play-button");
    const muteButton = document.getElementById("audio-mute-button");

    const pauseSymbol = document.querySelector(".pause-symbol");
    const playSymbol = document.querySelector(".play-symbol");
    const muteSlash = document.querySelector(".mute-slash");

    const canvas = document.getElementById("tv-static");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis = null;
    let introStarted = false;

    /* =========================================================
       LENIS + SCROLLTRIGGER
       ========================================================= */

    if (window.Lenis && window.gsap && window.ScrollTrigger) {

        gsap.registerPlugin(ScrollTrigger);

        lenis = new Lenis({
            autoRaf: false,
            anchors: true
        });

        lenis.stop();

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

    } else {
        document.body.classList.add("is-locked");
    }

    /* =========================================================
       CONTROLES DE AUDIO
       ========================================================= */

    function updateAudioControls() {

        const paused = audio.paused;

        pauseSymbol.classList.toggle("hidden", paused);
        playSymbol.classList.toggle("hidden", !paused);

        playButton.setAttribute(
            "aria-label",
            paused ? "Play music" : "Pause music"
        );

        playButton.setAttribute(
            "title",
            paused ? "Play music" : "Pause music"
        );

        muteSlash.classList.toggle("opacity-0", !audio.muted);
        muteSlash.classList.toggle("opacity-100", audio.muted);

        muteButton.setAttribute(
            "aria-pressed",
            String(audio.muted)
        );

        muteButton.setAttribute(
            "aria-label",
            audio.muted ? "Unmute sound" : "Mute sound"
        );

        muteButton.setAttribute(
            "title",
            audio.muted ? "Unmute sound" : "Mute sound"
        );
    }

    /* =========================================================
       MOSTRAR LA WEB DIRECTAMENTE (MODO DESARROLLO)
       ========================================================= */

    function activateDevMode() {

        if (intro) {
            intro.style.display = "none";
        }

        if (window.gsap) {

            gsap.set([header, audioPlayer], {
                autoAlpha: 1,
                pointerEvents: "auto"
            });

            gsap.set(heroTitle, {
                autoAlpha: 1,
                textShadow:
                    "0 0 18px rgba(220,0,18,.7), 0 0 55px rgba(220,0,18,.45)"
            });

        } else {

            header.style.visibility = "visible";
            header.style.opacity = "1";
            header.style.pointerEvents = "auto";

            audioPlayer.style.visibility = "visible";
            audioPlayer.style.opacity = "1";
            audioPlayer.style.pointerEvents = "auto";

            heroTitle.style.opacity = "1";

            heroTitle.style.textShadow =
                "0 0 18px rgba(220,0,18,.7), 0 0 55px rgba(220,0,18,.45)";
        }

        audio.pause();
        audio.volume = 0.65;

        if (lenis) {
            lenis.start();
        } else {
            document.body.classList.remove("is-locked");
        }

        updateAudioControls();

        if (window.ScrollTrigger) {
            ScrollTrigger.refresh();
        }
    }

    /* =========================================================
       ACTIVAR DIRECTAMENTE CHARACTERS Y BEHIND
       ========================================================= */

    function activateSecondaryPage() {

        // Ocultar la introducción si existe.
        if (intro) {
            intro.style.display = "none";
        }

        // Mostrar directamente el header y el reproductor.
        if (window.gsap) {

            gsap.set([header, audioPlayer], {
                autoAlpha: 1,
                pointerEvents: "auto"
            });

            gsap.set(heroTitle, {
                autoAlpha: 1,
                textShadow:
                    "0 0 18px rgba(220,0,18,.7), 0 0 55px rgba(220,0,18,.45)"
            });

        } else {

            header.style.visibility = "visible";
            header.style.opacity = "1";
            header.style.pointerEvents = "auto";

            audioPlayer.style.visibility = "visible";
            audioPlayer.style.opacity = "1";
            audioPlayer.style.pointerEvents = "auto";

            heroTitle.style.opacity = "1";

            heroTitle.style.textShadow =
                "0 0 18px rgba(220,0,18,.7), 0 0 55px rgba(220,0,18,.45)";
        }

        // Mantener la música pausada al entrar.
        audio.pause();
        audio.volume = 0.65;

        // Desbloquear el scroll y arrancar Lenis.
        if (lenis) {
            lenis.start();
        } else {
            document.body.classList.remove("is-locked");
        }

        updateAudioControls();

        // Actualizar las medidas de las animaciones.
        if (window.ScrollTrigger) {
            ScrollTrigger.refresh();
        }
    }

    /* =========================================================
       INTRODUCCIÓN ORIGINAL
       ========================================================= */

    function showWebsite() {

        if (introStarted) return;

        introStarted = true;
        enterButton.disabled = true;

        audio.volume = 0;

        const playRequest = audio.play();

        if (playRequest && typeof playRequest.catch === "function") {

            playRequest.catch((error) => {
                console.warn(
                    "The background audio could not start:",
                    error
                );

                updateAudioControls();
            });
        }

        if (!window.gsap || reducedMotion) {

            intro.style.display = "none";

            header.style.visibility = "visible";
            header.style.opacity = "1";
            header.style.pointerEvents = "auto";

            audioPlayer.style.visibility = "visible";
            audioPlayer.style.opacity = "1";
            audioPlayer.style.pointerEvents = "auto";

            heroTitle.style.opacity = "1";

            heroTitle.style.textShadow =
                "0 0 18px rgba(220,0,18,.7), 0 0 55px rgba(220,0,18,.45)";

            audio.volume = 0.65;

            if (lenis) {
                lenis.start();
            } else {
                document.body.classList.remove("is-locked");
            }

            updateAudioControls();

            return;
        }

        const timeline = gsap.timeline({

            defaults: {
                ease: "power2.out"
            },

            onComplete: () => {

                intro.style.display = "none";

                if (lenis) {
                    lenis.start();
                } else {
                    document.body.classList.remove("is-locked");
                }

                updateAudioControls();

                if (window.ScrollTrigger) {
                    ScrollTrigger.refresh();
                }
            }
        });

        timeline

            .to(intro, {
                autoAlpha: 0,
                duration: 0.85,
                ease: "power2.inOut"
            })

            .set(intro, {
                display: "none"
            })

            .fromTo(
                heroKicker,
                {
                    autoAlpha: 0,
                    y: 12
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.65
                },
                "-=0.1"
            )

            .fromTo(
                heroTitle,
                {
                    autoAlpha: 0,
                    scale: 0.94,
                    textShadow: "0 0 0 rgba(220,0,18,0)"
                },
                {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1.45,
                    textShadow:
                        "0 0 16px rgba(220,0,18,.85), 0 0 42px rgba(220,0,18,.55), 0 0 90px rgba(220,0,18,.25)",
                    ease: "power3.out"
                },
                "-=0.2"
            )

            .to(
                audio,
                {
                    volume: 0.65,
                    duration: 1.5,
                    ease: "power1.out"
                },
                "<"
            )

            .fromTo(
                heroSubtitle,
                {
                    autoAlpha: 0,
                    y: 12
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7
                },
                "-=0.55"
            )

            .to(
                header,
                {
                    autoAlpha: 1,
                    pointerEvents: "auto",
                    duration: 0.65
                },
                "-=0.2"
            )

            .to(
                audioPlayer,
                {
                    autoAlpha: 1,
                    pointerEvents: "auto",
                    duration: 0.5
                },
                "<"
            );
    }

    /* =========================================================
       ACTIVACIÓN DEL MODO CORRESPONDIENTE
       ========================================================= */

    if (isHomePage) {

        // HOME: conservar la introducción original.
        if (DEV_MODE) {
            activateDevMode();
        } else if (enterButton) {
            enterButton.addEventListener("click", showWebsite);
        }

    } else {

        // CHARACTERS Y BEHIND: entrar directamente.
        activateSecondaryPage();
    }

    /* =========================================================
       BOTONES DEL REPRODUCTOR
       ========================================================= */

    playButton.addEventListener("click", () => {

        if (audio.paused) {

            const playRequest = audio.play();

            if (playRequest && typeof playRequest.catch === "function") {
                playRequest.catch(console.warn);
            }

        } else {
            audio.pause();
        }

        updateAudioControls();
    });

    muteButton.addEventListener("click", () => {

        audio.muted = !audio.muted;

        updateAudioControls();
    });

    audio.addEventListener("play", updateAudioControls);
    audio.addEventListener("pause", updateAudioControls);
    audio.addEventListener("volumechange", updateAudioControls);

    updateAudioControls();

    /* =========================================================
       SHADER WEBGL: ESTÁTICA ROJA DE LA PORTADA
       ========================================================= */

    function initStaticShader() {

        if (!canvas) return;

        const gl = canvas.getContext("webgl", {
            alpha: true,
            antialias: false,
            premultipliedAlpha: false
        });

        if (!gl) {
            canvas.style.display = "none";
            return;
        }

        const vertexShader = `
            attribute vec2 a_position;

            void main() {
                gl_Position = vec4(a_position, 0.0, 1.0);
            }
        `;

        const fragmentShader = `
            precision highp float;

            uniform vec2 u_resolution;
            uniform vec2 u_mouse;
            uniform float u_time;
            uniform float u_active;

            float random2(vec2 p) {
                return fract(
                    sin(dot(p, vec2(127.1, 311.7)))
                    * 43758.5453123
                );
            }

            void main() {

                vec2 uv = gl_FragCoord.xy / u_resolution.xy;

                vec2 aspectUV = uv;
                aspectUV.x *= u_resolution.x / u_resolution.y;

                vec2 mouse = u_mouse;
                mouse.x *= u_resolution.x / u_resolution.y;

                vec2 delta = aspectUV - mouse;

                float distanceToMouse = length(delta);

                float influence =
                    (1.0 - smoothstep(0.0, 0.24, distanceToMouse))
                    * u_active;

                vec2 direction = normalize(delta + vec2(0.0001));

                vec2 displacedUV =
                    uv + direction * influence * 0.045;

                displacedUV.x +=
                    sin(displacedUV.y * 95.0 + u_time * 7.0)
                    * influence * 0.009;

                float frame = floor(u_time * 24.0);

                vec2 pixel =
                    floor(displacedUV * u_resolution.xy * 0.42);

                float grain = random2(
                    pixel + vec2(frame, frame * 0.37)
                );

                float fineGrain = random2(
                    floor(displacedUV * u_resolution.xy * 0.9)
                    + frame * 1.7
                );

                float scan =
                    sin(displacedUV.y * u_resolution.y * 0.72
                    + u_time * 4.0) * 0.5 + 0.5;

                float bandNoise = step(
                    0.985,
                    random2(vec2(floor(displacedUV.y * 42.0), frame))
                );

                float noise = grain * 0.72 + fineGrain * 0.28;

                noise = smoothstep(0.28, 0.94, noise);
                noise *= 0.62 + scan * 0.38;
                noise = max(noise, bandNoise * 0.8);

                float clearArea =
                    smoothstep(0.035, 0.17, distanceToMouse);

                float ring =
                    1.0 - smoothstep(
                        0.0,
                        0.035,
                        abs(distanceToMouse - 0.19)
                    );

                noise *= mix(
                    1.0,
                    0.16,
                    influence * (1.0 - clearArea)
                );

                noise = min(
                    1.0,
                    noise + ring * influence * 0.42
                );

                float alpha = noise * 0.72;

                alpha *=
                    0.78 + 0.22 * random2(
                        vec2(frame, floor(uv.y * 110.0))
                    );

                vec3 red = vec3(0.88, 0.012, 0.035);

                gl_FragColor = vec4(red, alpha);
            }
        `;

        function compileShader(type, source) {

            const shader = gl.createShader(type);

            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {

                console.error(
                    "TV static shader compilation error:",
                    gl.getShaderInfoLog(shader)
                );

                gl.deleteShader(shader);

                return null;
            }

            return shader;
        }

        const vertex = compileShader(
            gl.VERTEX_SHADER,
            vertexShader
        );

        const fragment = compileShader(
            gl.FRAGMENT_SHADER,
            fragmentShader
        );

        if (!vertex || !fragment) {
            canvas.style.display = "none";
            return;
        }

        const program = gl.createProgram();

        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {

            console.error(
                "TV static shader link error:",
                gl.getProgramInfoLog(program)
            );

            canvas.style.display = "none";

            return;
        }

        gl.useProgram(program);

        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([
                -1, -1,
                 1, -1,
                -1,  1,
                 1,  1
            ]),
            gl.STATIC_DRAW
        );

        const position = gl.getAttribLocation(
            program,
            "a_position"
        );

        gl.enableVertexAttribArray(position);

        gl.vertexAttribPointer(
            position,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );

        const resolutionLocation = gl.getUniformLocation(
            program,
            "u_resolution"
        );

        const mouseLocation = gl.getUniformLocation(
            program,
            "u_mouse"
        );

        const timeLocation = gl.getUniformLocation(
            program,
            "u_time"
        );

        const activeLocation = gl.getUniformLocation(
            program,
            "u_active"
        );

        const pointer = {
            x: 0.5,
            y: 0.5,
            active: 0
        };

        const target = {
            x: 0.5,
            y: 0.5,
            active: 0
        };

        const hero = canvas.parentElement;

        hero.addEventListener(
            "pointermove",
            (event) => {

                const rect = canvas.getBoundingClientRect();

                target.x =
                    (event.clientX - rect.left) / rect.width;

                target.y =
                    1 - (event.clientY - rect.top) / rect.height;

                target.active =
                    event.pointerType === "mouse" ? 1 : 0;
            },
            { passive: true }
        );

        hero.addEventListener(
            "pointerleave",
            () => {
                target.active = 0;
            },
            { passive: true }
        );

        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let animationFrame = 0;
        let startTime = performance.now();
        let lastFrame = 0;

        const frameInterval = motionQuery.matches
            ? 1000
            : 1000 / 24;

        function resize() {

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            const width = Math.max(
                1,
                Math.floor(canvas.clientWidth * pixelRatio)
            );

            const height = Math.max(
                1,
                Math.floor(canvas.clientHeight * pixelRatio)
            );

            if (
                canvas.width !== width ||
                canvas.height !== height
            ) {
                canvas.width = width;
                canvas.height = height;
            }

            gl.viewport(
                0,
                0,
                canvas.width,
                canvas.height
            );
        }

        const resizeObserver = new ResizeObserver(resize);

        resizeObserver.observe(hero);

        window.addEventListener(
            "resize",
            resize,
            { passive: true }
        );

        resize();

        gl.clearColor(0, 0, 0, 0);

        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );

        function render(now) {

            if (
                !motionQuery.matches &&
                now - lastFrame >= frameInterval
            ) {

                lastFrame = now;

                pointer.x +=
                    (target.x - pointer.x) * 0.09;

                pointer.y +=
                    (target.y - pointer.y) * 0.09;

                pointer.active +=
                    (target.active - pointer.active) * 0.08;

                gl.clear(gl.COLOR_BUFFER_BIT);

                gl.uniform2f(
                    resolutionLocation,
                    canvas.width,
                    canvas.height
                );

                gl.uniform2f(
                    mouseLocation,
                    pointer.x,
                    pointer.y
                );

                gl.uniform1f(
                    timeLocation,
                    (now - startTime) / 1000
                );

                gl.uniform1f(
                    activeLocation,
                    pointer.active
                );

                gl.drawArrays(
                    gl.TRIANGLE_STRIP,
                    0,
                    4
                );

            } else if (
                motionQuery.matches &&
                !lastFrame
            ) {

                gl.clear(gl.COLOR_BUFFER_BIT);

                gl.uniform2f(
                    resolutionLocation,
                    canvas.width,
                    canvas.height
                );

                gl.uniform2f(
                    mouseLocation,
                    0.5,
                    0.5
                );

                gl.uniform1f(
                    timeLocation,
                    0.15
                );

                gl.uniform1f(
                    activeLocation,
                    0.0
                );

                gl.drawArrays(
                    gl.TRIANGLE_STRIP,
                    0,
                    4
                );

                lastFrame = now;
            }

            animationFrame = requestAnimationFrame(render);
        }

        animationFrame = requestAnimationFrame(render);

        motionQuery.addEventListener?.(
            "change",
            () => {
                lastFrame = 0;
                startTime = performance.now();
            }
        );

        window.addEventListener(
            "pagehide",
            () => {

                cancelAnimationFrame(animationFrame);

                resizeObserver.disconnect();

                window.removeEventListener(
                    "resize",
                    resize
                );
            },
            { once: true }
        );
    }

    initStaticShader();

})();


/* =========================================================
   SECCIÓN ONE WISH WILLOW CON 3D
   ========================================================= */

(() => {

    const willowModel = document.querySelector("#willow-model");
    const willowText = document.querySelector(".willow-text");

    if (!willowModel || !willowText || !window.gsap || !window.ScrollTrigger) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.set(willowModel, {
        xPercent: -50,
        yPercent: -50,
        x: -window.innerWidth * 0.75,
        y: -window.innerHeight * 0.65,
        scale: 0.25,
        rotation: 0,
        autoAlpha: 0
    });

    gsap.set(willowText, {
        opacity: 0,
        y: 25
    });

    const camera = {
        angle: 0,
        elevation: 75
    };

    const setInitialCamera = () => {
        willowModel.cameraOrbit = "0deg 75deg 110%";
    };

    if (customElements.get("model-viewer")) {
        setInitialCamera();
    } else {
        customElements.whenDefined("model-viewer").then(setInitialCamera);
    }

    const willowTimeline = gsap.timeline({

        scrollTrigger: {
            trigger: ".willow-story",
            start: "top top",
            end: "+=2400",
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true
        }

    });

    willowTimeline.to(willowModel, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 3.5,
        ease: "none"
    }, 0);

    willowTimeline.to(camera, {
        angle: 450,
        elevation: 10,
        duration: 3.5,
        ease: "none",

        onUpdate: () => {
            willowModel.cameraOrbit =
                `${camera.angle}deg ${camera.elevation}deg 110%`;
        }

    }, 0);

    willowTimeline.to(willowModel, {
        rotation: 10,
        duration: 0.6,
        ease: "none"
    }, 3.5);

    willowTimeline.to(willowModel, {
        y: -35,
        duration: 0.6,
        ease: "none"
    }, 3.5);

    willowTimeline.to(willowText, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "none"
    }, 3.8);

    willowModel.addEventListener("load", () => {
        requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
    }, { once: true });

})();


/* =========================================================
   SECCIÓN POLAROID - SCROLL HORIZONTAL
   ========================================================= */

(() => {

    const polaroidSection = document.querySelector("#polaroid");
    const polaroidTrack = document.querySelector(".polaroid-scroll");

    if (
        !polaroidSection ||
        !polaroidTrack ||
        !window.gsap ||
        !window.ScrollTrigger
    ) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const phrases = gsap.utils.toArray(".polaroid-phrase");
    const polaroidImage = document.querySelector(".polaroid-image");

    const revealElements = [...phrases, polaroidImage].filter(Boolean);

    const getScrollDistance = () => {
        return Math.max(
            0,
            polaroidTrack.scrollWidth - polaroidSection.clientWidth
        );
    };

    gsap.set(revealElements, {
        autoAlpha: 0
    });

    const polaroidTimeline = gsap.timeline({

        scrollTrigger: {
            trigger: polaroidSection,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }

    });

    polaroidTimeline.to(polaroidTrack, {
        x: () => -getScrollDistance(),
        ease: "none",
        duration: 1
    }, 0);

    revealElements.forEach((element) => {

        const revealPosition = () => {

            const distance = getScrollDistance();

            if (distance <= 0) return 0;

            const elementPosition = element.offsetLeft;

            return Math.max(
                0,
                Math.min(
                    0.94,
                    (elementPosition - polaroidSection.clientWidth * 0.65) / distance
                )
            );
        };

        polaroidTimeline.to(element, {
            autoAlpha: 1,
            duration: 0.035,
            ease: "none"
        }, revealPosition());

    });

    requestAnimationFrame(() => {
        ScrollTrigger.refresh();
    });

})();


/* =========================================================
   SCROLL HORIZONTAL BEHIND
   ========================================================= */

(() => {

    const gallerySection = document.querySelector("#photo-gallery");
    const galleryTrack = document.querySelector(".gallery-scroll");

    if (!gallerySection || !galleryTrack || !window.gsap || !window.ScrollTrigger) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const galleryPhotos = gsap.utils.toArray(
        gallerySection.querySelectorAll(".gallery-photo")
    );

    // CALCULAR EL RECORRIDO
    const getScrollDistance = () => {
        return galleryTrack.scrollWidth - gallerySection.clientWidth;
    };

    // OCULTAR FOTOGRAFÍAS
    gsap.set(galleryPhotos, {
        autoAlpha: 0
    });

    // ANIMACIÓN PRINCIPAL
    const galleryTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: gallerySection,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    // MOVIMIENTO HORIZONTAL
    galleryTimeline.to(galleryTrack, {
        x: () => -getScrollDistance(),
        ease: "none",
        duration: 1
    }, 0);

    // APARICIÓN DE LAS FOTOGRAFÍAS
    galleryPhotos.forEach((photo) => {

        const revealPosition = () => {

            const distance = getScrollDistance();

            if (distance <= 0) return 0;

            const photoPosition = photo.offsetLeft;

            return Math.max(
                0,
                Math.min(
                    0.94,
                    (photoPosition - gallerySection.clientWidth * 0.8) / distance
                )
            );
        };

        galleryTimeline.to(photo, {
            autoAlpha: 1,
            duration: 0.035,
            ease: "none"
        }, revealPosition());

    });

    // ACTUALIZAR MEDIDAS
    requestAnimationFrame(() => {
        ScrollTrigger.refresh();
    });

})();


/* =========================================================
   MENÚ RESPONSIVE
   ========================================================= */

(() => {

    const menuButton = document.getElementById("boton-menu");
    const menuNav = document.getElementById("nav-principal");

    if (!menuButton || !menuNav) return;

    const menuIcon = menuButton.querySelector("i");
    const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

    function openMenu() {

        menuNav.classList.remove("max-h-0", "opacity-0");
        menuNav.classList.add("max-h-[500px]", "opacity-100");

        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close menu");

        if (menuIcon) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        }
    }

    function closeMenu() {

        menuNav.classList.remove("max-h-[500px]", "opacity-100");
        menuNav.classList.add("max-h-0", "opacity-0");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    }

    menuButton.addEventListener("click", () => {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        isOpen ? closeMenu() : openMenu();
    });

    menuNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuButton.focus();
        }
    });

    desktopBreakpoint.addEventListener("change", (event) => {

        if (event.matches) {
            closeMenu();
        }
    });

})();


/* =========================================================
   ACTUALIZACIÓN FINAL DE SCROLLTRIGGER
   ========================================================= */

window.addEventListener("load", () => {

    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }

});


/* =========================================================
   SECCIÓN NO — ESTÁTICA ROJA + FRANJAS + NIKKI OSCURA
   ========================================================= */

(() => {
    "use strict";

    const section = document.querySelector("#no");
    const stage = section?.querySelector(".no-stage");
    const goodNikki = section?.querySelector(".nikki-1");
    const canvas = section?.querySelector("#no-static");
    const staticCells = section?.querySelector("#no-static-cells");

    if (
        !section ||
        !stage ||
        !goodNikki ||
        !canvas ||
        !staticCells
    ) {
        return;
    }

    /* =====================================================
       CONFIGURACIÓN DEL EFECTO
       ===================================================== */

    const SETTINGS = {

        // Número de franjas horizontales.
        stripeCount: 10,

        // Menor separación entre las franjas.
        minGap: 0.008,

        // Amplitud del grupo alrededor del cursor.
        attractionSpread: 0.14,

        // Velocidad con la que las franjas siguen al cursor.
        attractionSpeed: 0.075,

        // Velocidad de recuperación del movimiento autónomo.
        releaseSpeed: 0.035,

        // Movimiento autónomo más rápido.
        movementSpeed: 1.8,

        // Frecuencia de actualización.
        fps: 24,

        // Intensidad de la atracción del cursor.
        attractionStrength: 0.88,

        // Área vertical en la que pueden moverse.
        verticalLimit: 0.98,

        // Cantidad de fragmentos de estática por fotograma.
        staticAmount: 115
    };

    /* =====================================================
       CANVAS 2D
       ===================================================== */

    const ctx = canvas.getContext("2d", {
        alpha: true,
        desynchronized: true
    });

    if (!ctx) {
        canvas.style.display = "none";
        return;
    }

    /* =====================================================
       MÁSCARA DE LA IMAGEN SUPERIOR
       ===================================================== */

    goodNikki.style.webkitMask = "url(#no-glitch-mask)";
    goodNikki.style.mask = "url(#no-glitch-mask)";

    goodNikki.style.webkitMaskRepeat = "no-repeat";
    goodNikki.style.maskRepeat = "no-repeat";

    goodNikki.style.willChange = "mask-image";

    /* =====================================================
       ESTADO GENERAL
       ===================================================== */

    const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let reducedMotion = reducedMotionQuery.matches;

    let canvasWidth = 1;
    let canvasHeight = 1;
    let pixelRatio = 1;

    let animationFrame = 0;
    let startTime = performance.now();
    let lastFrame = 0;

    let previousMarkup = "";

    const pointer = {
        y: 0.5,
        targetY: 0.5,
        active: false,
        lastMove: 0
    };

    /* =====================================================
       FUNCIONES AUXILIARES
       ===================================================== */

    const clamp = (value, min, max) => {
        return Math.min(max, Math.max(min, value));
    };

    const lerp = (a, b, t) => {
        return a + (b - a) * t;
    };

    const random = (min = 0, max = 1) => {
        return min + Math.random() * (max - min);
    };

    /* =====================================================
       CREAR LAS FRANJAS
       ===================================================== */

    const stripes = [];

    function createStripes() {

        stripes.length = 0;

        const count = SETTINGS.stripeCount;

        for (let i = 0; i < count; i++) {

            // ⭐ GROSOR DE LAS BANDAS DE LA MÁSCARA.
            // Aumenta estos valores para que se vea más la imagen inferior.
            // El primer número es el grosor mínimo y el segundo el máximo.
            const height = random(0.012, 0.028);

            // Posición inicial distribuida por toda la imagen.
            const initialY = (i + 0.5) / count;

            stripes.push({

                y: initialY,
                targetY: initialY,

                // Posición de referencia para el movimiento autónomo.
                baseY: initialY,

                height,

                // Diferentes velocidades para evitar sincronía.
                speed: random(0.75, 1.9),

                // Fase individual.
                phase: random(0, Math.PI * 2),

                // Amplitud independiente.
                amplitude: random(0.055, 0.14),

                // Dirección inicial.
                direction: Math.random() > 0.5 ? 1 : -1,

                // Pequeña variación individual.
                offset: random(-0.025, 0.025)
            });
        }

        stripes.sort((a, b) => a.y - b.y);
    }

    createStripes();

    /* =====================================================
       ACTUALIZAR POSICIÓN DEL CURSOR
       ===================================================== */

    function updatePointer(event) {

        if (event.pointerType === "touch") return;

        const rect = goodNikki.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

        if (!inside) return;

        pointer.targetY = clamp(
            (event.clientY - rect.top) / rect.height,
            0.04,
            0.96
        );

        pointer.active = true;
        pointer.lastMove = performance.now();
    }

    stage.addEventListener(
        "pointermove",
        updatePointer,
        { passive: true }
    );

    stage.addEventListener(
        "pointerdown",
        updatePointer,
        { passive: true }
    );

    stage.addEventListener(
        "pointerleave",
        () => {
            pointer.active = false;
        },
        { passive: true }
    );

    /* =====================================================
       MOVIMIENTO AUTÓNOMO DE LAS FRANJAS
       ===================================================== */

    function getAmbientPosition(stripe, index, time) {

        const waveA = Math.sin(
            time * stripe.speed + stripe.phase
        ) * stripe.amplitude;

        const waveB = Math.sin(
            time * stripe.speed * 0.63 + stripe.phase * 1.7
        ) * 0.045;

        const drift = Math.cos(
            time * stripe.speed * 0.9 + index
        ) * 0.022;

        const irregularity = Math.sin(
            time * stripe.speed * 1.8 + stripe.phase * 2.4
        ) * 0.012;

        return clamp(
            stripe.baseY +
            waveA +
            waveB +
            drift +
            irregularity +
            stripe.offset,
            0.025,
            SETTINGS.verticalLimit
        );
    }

    /* =====================================================
       MANTENER LA SEPARACIÓN ENTRE FRANJAS
       ===================================================== */

    function keepStripeSeparation() {

        stripes.sort((a, b) => a.y - b.y);

        for (let i = 1; i < stripes.length; i++) {

            const previous = stripes[i - 1];
            const current = stripes[i];

            const requiredGap =
                (previous.height + current.height) / 2 +
                SETTINGS.minGap;

            const actualGap = current.y - previous.y;

            if (actualGap < requiredGap) {
                current.y = previous.y + requiredGap;
            }
        }

        const lastStripe = stripes[stripes.length - 1];

        if (lastStripe) {

            const overflow =
                lastStripe.y + lastStripe.height / 2 - 1;

            if (overflow > 0) {
                stripes.forEach((stripe) => {
                    stripe.y -= overflow;
                });
            }
        }

        for (let i = stripes.length - 2; i >= 0; i--) {

            const current = stripes[i];
            const next = stripes[i + 1];

            const requiredGap =
                (current.height + next.height) / 2 +
                SETTINGS.minGap;

            const actualGap = next.y - current.y;

            if (actualGap < requiredGap) {
                current.y = next.y - requiredGap;
            }
        }

        const firstStripe = stripes[0];

        if (firstStripe && firstStripe.y - firstStripe.height / 2 < 0) {

            const overflow =
                -(firstStripe.y - firstStripe.height / 2);

            stripes.forEach((stripe) => {
                stripe.y += overflow;
            });
        }
    }

    /* =====================================================
       ATRAER LAS FRANJAS HACIA EL CURSOR
       ===================================================== */

    function updateStripePositions(time, now) {

        const pointerIsRecent =
            pointer.active &&
            now - pointer.lastMove < 700;

        const attraction = pointerIsRecent
            ? SETTINGS.attractionStrength
            : 0;

        const center = pointerIsRecent
            ? pointer.targetY
            : 0.5;

        const count = stripes.length;

        stripes.forEach((stripe, index) => {

            const ambientY = getAmbientPosition(
                stripe,
                index,
                time
            );

            const lanePosition =
                (index - (count - 1) / 2) *
                (SETTINGS.attractionSpread / count);

            const cursorTarget = clamp(
                center + lanePosition,
                0.025,
                SETTINGS.verticalLimit
            );

            const finalTarget = lerp(
                ambientY,
                cursorTarget,
                attraction
            );

            stripe.targetY = finalTarget;

            const followSpeed = pointerIsRecent
                ? SETTINGS.attractionSpeed
                : SETTINGS.releaseSpeed;

            stripe.y = lerp(
                stripe.y,
                stripe.targetY,
                reducedMotion ? 0.025 : followSpeed
            );
        });

        keepStripeSeparation();
    }

    /* =====================================================
       CONSTRUIR LA MÁSCARA SVG
       ===================================================== */

    function updateMask() {

        let markup = "";

        stripes.forEach((stripe) => {

            const y = stripe.y - stripe.height / 2;

            markup += `
                <rect
                    x="0"
                    y="${y.toFixed(4)}"
                    width="1"
                    height="${stripe.height.toFixed(4)}"
                    fill="black"
                />
            `;
        });

        if (markup !== previousMarkup) {

            staticCells.innerHTML = markup;

            previousMarkup = markup;
        }
    }

    /* =====================================================
       DIBUJAR FRAGMENTOS DE ESTÁTICA
       ===================================================== */

    function drawStaticFragments() {

        for (let i = 0; i < SETTINGS.staticAmount; i++) {

            const x = random(0, canvasWidth);
            const y = random(0, canvasHeight);

            const isHorizontal = Math.random() > 0.35;

            const width = isHorizontal
                ? random(2, canvasWidth * 0.075)
                : random(1, 4) * pixelRatio;

            const height = isHorizontal
                ? random(1, 2.5) * pixelRatio
                : random(2, 8) * pixelRatio;

            const tone = Math.random();

            if (tone < 0.42) {

                ctx.fillStyle = `rgba(192,0,0,${random(0.16, 0.48)})`;

            } else if (tone < 0.68) {

                ctx.fillStyle = `rgba(101,9,9,${random(0.2, 0.55)})`;

            } else if (tone < 0.86) {

                ctx.fillStyle = `rgba(35,0,0,${random(0.18, 0.5)})`;

            } else {

                ctx.fillStyle = `rgba(245,190,190,${random(0.08, 0.24)})`;
            }

            ctx.fillRect(x, y, width, height);
        }
    }

    /* =====================================================
       DIBUJAR GRANO FINO
       ===================================================== */

    function drawFineGrain() {

        const grainCount = Math.floor(
            canvasWidth * canvasHeight * 0.000025
        );

        for (let i = 0; i < grainCount; i++) {

            const x = random(0, canvasWidth);
            const y = random(0, canvasHeight);

            const size = random(0.5, 1.3) * pixelRatio;

            const tone = Math.random();

            if (tone < 0.55) {

                ctx.fillStyle = `rgba(192,0,0,${random(0.08, 0.22)})`;

            } else if (tone < 0.85) {

                ctx.fillStyle = `rgba(0,0,0,${random(0.1, 0.3)})`;

            } else {

                ctx.fillStyle = `rgba(245,190,190,${random(0.04, 0.12)})`;
            }

            ctx.fillRect(x, y, size, size);
        }
    }

    /* =====================================================
       DIBUJAR BANDAS DE INTERFERENCIA
       ===================================================== */

    function drawInterferenceBands(time) {

        const bandCount = reducedMotion ? 1 : 4;

        for (let i = 0; i < bandCount; i++) {

            if (Math.random() > 0.35) continue;

            const y = random(0, canvasHeight);
            const height = random(1, 4) * pixelRatio;

            const opacity = random(0.08, 0.25);

            ctx.fillStyle = `rgba(101,9,9,${opacity})`;

            ctx.fillRect(
                0,
                y,
                canvasWidth,
                height
            );

            if (Math.random() > 0.45) {

                const cutX = random(0, canvasWidth * 0.8);
                const cutWidth = random(
                    canvasWidth * 0.05,
                    canvasWidth * 0.3
                );

                ctx.fillStyle = `rgba(192,0,0,${random(0.15, 0.38)})`;

                ctx.fillRect(
                    cutX,
                    y,
                    cutWidth,
                    height
                );
            }
        }

        const scanY = (
            (time * 95) % canvasHeight
        );

        ctx.fillStyle = "rgba(192,0,0,0.12)";

        ctx.fillRect(
            0,
            scanY,
            canvasWidth,
            Math.max(1, pixelRatio)
        );
    }

    /* =====================================================
       DIBUJAR CORTES ROJOS DE SEÑAL
       ===================================================== */

    function drawRedGlitches() {

        if (reducedMotion || Math.random() < 0.55) return;

        const glitchCount = Math.floor(random(1, 4));

        for (let i = 0; i < glitchCount; i++) {

            const y = random(0, canvasHeight);
            const height = random(2, 8) * pixelRatio;

            const x = random(
                -canvasWidth * 0.15,
                canvasWidth * 0.25
            );

            const width = random(
                canvasWidth * 0.15,
                canvasWidth * 0.75
            );

            ctx.fillStyle = `rgba(192,0,0,${random(0.16, 0.38)})`;

            ctx.fillRect(
                x,
                y,
                width,
                height
            );

            if (Math.random() > 0.5) {

                ctx.fillStyle = `rgba(101,9,9,${random(0.2, 0.45)})`;

                ctx.fillRect(
                    x + random(-20, 20) * pixelRatio,
                    y + height,
                    width * random(0.3, 0.8),
                    Math.max(1, height * 0.3)
                );
            }
        }
    }

    /* =====================================================
       DIBUJAR LA ESTÁTICA EN EL CANVAS
       ===================================================== */

    function drawStatic(time) {

        ctx.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );

        const stageRect = stage.getBoundingClientRect();
        const imageRect = goodNikki.getBoundingClientRect();

        if (!stageRect.width || !stageRect.height) return;

        const offsetX =
            (imageRect.left - stageRect.left) * pixelRatio;

        const offsetY =
            (imageRect.top - stageRect.top) * pixelRatio;

        const imageWidth = imageRect.width * pixelRatio;
        const imageHeight = imageRect.height * pixelRatio;

        drawStaticFragments();

        stripes.forEach((stripe, index) => {

            const y =
                offsetY + stripe.y * imageHeight;

            const height = Math.max(
                1,
                stripe.height * imageHeight
            );

            const flicker = Math.sin(
                time * 22 * stripe.speed + stripe.phase
            );

            const opacity = 0.1 + (flicker + 1) * 0.055;

            ctx.fillStyle = `rgba(192,0,0,${opacity})`;

            ctx.fillRect(
                offsetX,
                y - height * 0.5,
                imageWidth,
                height
            );

            if (index % 3 === 0) {

                ctx.fillStyle = `rgba(101,9,9,${opacity * 1.3})`;

                ctx.fillRect(
                    offsetX,
                    y - height * 0.5,
                    imageWidth,
                    Math.max(1, height * 0.35)
                );
            }
        });

        drawInterferenceBands(time);
        drawRedGlitches();
        drawFineGrain();
    }

    /* =====================================================
       REDIMENSIONAR EL CANVAS
       ===================================================== */

    function resizeCanvas() {

        const rect = stage.getBoundingClientRect();

        pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            1.5
        );

        canvasWidth = Math.max(
            1,
            Math.round(rect.width * pixelRatio)
        );

        canvasHeight = Math.max(
            1,
            Math.round(rect.height * pixelRatio)
        );

        if (
            canvas.width !== canvasWidth ||
            canvas.height !== canvasHeight
        ) {
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
        }
    }

    /* =====================================================
       ANIMACIÓN PRINCIPAL
       ===================================================== */

    function render(now) {

        const frameInterval = 1000 / SETTINGS.fps;

        if (now - lastFrame < frameInterval) {

            animationFrame = requestAnimationFrame(render);

            return;
        }

        lastFrame = now;

        const elapsed = (now - startTime) / 1000;

        updateStripePositions(
            elapsed * SETTINGS.movementSpeed,
            now
        );

        updateMask();

        drawStatic(elapsed);

        animationFrame = requestAnimationFrame(render);
    }

    /* =====================================================
       INICIAR
       ===================================================== */

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
    });

    resizeObserver.observe(stage);

    window.addEventListener(
        "resize",
        resizeCanvas,
        { passive: true }
    );

    reducedMotionQuery.addEventListener?.(
        "change",
        (event) => {
            reducedMotion = event.matches;
        }
    );

    animationFrame = requestAnimationFrame(render);

    /* =====================================================
       LIMPIEZA
       ===================================================== */

    window.addEventListener(
        "pagehide",
        () => {

            cancelAnimationFrame(animationFrame);

            resizeObserver.disconnect();

            window.removeEventListener(
                "resize",
                resizeCanvas
            );
        },
        { once: true }
    );

})();


// SECCIÓN COCHE

(() => {

    "use strict";

    const carSection = document.querySelector("#car");
    const phoneContainer = document.querySelector(".phone-container");
    const phoneModel = document.querySelector("#mi-modelo");

    if (
        !carSection ||
        !phoneContainer ||
        !phoneModel ||
        !window.gsap ||
        !window.ScrollTrigger
    ) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const mobileTexts = gsap.utils.toArray(
        "#car .mobile-line"
    );

    /* =====================================================
       CONFIGURATION
       ===================================================== */

    phoneModel.removeAttribute("camera-controls");
    phoneModel.style.pointerEvents = "none";

    phoneModel.setAttribute("loading", "eager");
    phoneModel.setAttribute("reveal", "auto");

    /* =====================================================
       WAIT FOR MODEL
       ===================================================== */

    function waitForModel() {

        return new Promise((resolve, reject) => {

            if (phoneModel.loaded) {
                resolve();
                return;
            }

            phoneModel.addEventListener("load", resolve, {
                once: true
            });

            phoneModel.addEventListener("error", () => {
                reject(new Error("No se ha podido cargar el teléfono 3D."));
            }, {
                once: true
            });

        });

    }

    /* =====================================================
       INITIALIZE
       ===================================================== */

    async function initCarAnimation() {

        await customElements.whenDefined("model-viewer");
        await waitForModel();

        /* =================================================
           INITIAL POSITION
           ================================================= */

        // Tailwind conserva el centrado vertical y horizontal.
        // GSAP controla únicamente el desplazamiento horizontal.

        gsap.set(phoneContainer, {
            translateX: () => window.innerWidth * 1.2
        });

        /* =================================================
           INITIAL TEXT STATE
           ================================================= */

        gsap.set(mobileTexts, {
            opacity: 0,
            y: 8,
            filter: "blur(12px)"
        });

        /* =================================================
           MAIN TIMELINE
           ================================================= */

        const carTimeline = gsap.timeline({

            scrollTrigger: {
                trigger: carSection,
                start: "top top",
                end: "+=4000",

                pin: true,
                pinSpacing: true,

                scrub: 1,
                anticipatePin: 1,

                invalidateOnRefresh: true
            }

        });

        /* =================================================
           1. PHONE ENTRANCE
           ================================================= */

        carTimeline.to(phoneContainer, {

            translateX: 0,

            duration: 4.5,
            ease: "none"

        }, 0);

        /* =================================================
           2. FIRST TEXT
           ================================================= */

        carTimeline.to(mobileTexts[0], {

            opacity: 1,
            y: 0,
            filter: "blur(0px)",

            duration: 0.7,
            ease: "none"

        }, 4.8);

        /* =================================================
           3. SECOND TEXT
           ================================================= */

        carTimeline.to(mobileTexts[1], {

            opacity: 1,
            y: 0,
            filter: "blur(0px)",

            duration: 0.7,
            ease: "none"

        }, 6);

        /* =================================================
           4. FINAL HOLD
           ================================================= */

        carTimeline.to({}, {
            duration: 1.5
        });

        /* =================================================
           REFRESH
           ================================================= */

        ScrollTrigger.refresh();

    }

    initCarAnimation().catch((error) => {

        console.error(
            "Error en la sección del teléfono:",
            error
        );

    });

})();

/* =========================================================
   WHY DON'T YOU LOVE ME
   ========================================================= */

(() => {
    "use strict";

    const section = document.querySelector("#love");
    const textContainer = document.querySelector("#love-text");

    if (!section || !textContainer || !window.gsap || !window.ScrollTrigger) {
        return;
    }

    /* ---------------------------------------------------------
       TEXTO
       --------------------------------------------------------- */

    const words = ["Why", "don't", "you", "love", "me???"];

    textContainer.innerHTML = "";

    const letters = [];

    words.forEach((word, wordIndex) => {

        const wordContainer = document.createElement("span");

        wordContainer.className = "love-word inline-block whitespace-nowrap";

        [...word].forEach((character) => {

            const letter = document.createElement("span");

            letter.className = "love-letter inline-block";
            letter.textContent = character;

            wordContainer.appendChild(letter);
            letters.push(letter);

        });

        textContainer.appendChild(wordContainer);

        // Espacio inseparable entre palabras
        if (wordIndex < words.length - 1) {
            textContainer.appendChild(
                document.createTextNode("\u00A0")
            );
        }

    });

    /* ---------------------------------------------------------
       AUDIO
       --------------------------------------------------------- */

    const loveAudio = new Audio("media/audio/nikki.mp3");

    loveAudio.preload = "auto";
    loveAudio.volume = 0.8;

    let audioStarted = false;

    function startAudio() {

        if (audioStarted) return;

        audioStarted = true;

        loveAudio.play().catch((error) => {
            audioStarted = false;
            console.warn("No se ha podido reproducir el audio:", error);
        });

    }

    /* ---------------------------------------------------------
       ESTADO INICIAL
       --------------------------------------------------------- */

    gsap.set(letters, {
        opacity: 0
    });

    /* ---------------------------------------------------------
       ANIMACIÓN
       --------------------------------------------------------- */

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=2200",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,

            onUpdate: (self) => {
                if (self.progress > 0.01) {
                    startAudio();
                }
            },

            onLeaveBack: () => {
                loveAudio.pause();
                loveAudio.currentTime = 0;
                audioStarted = false;
            }
        }
    });

    timeline.to(letters, {
        opacity: 1,
        duration: 0.08,
        stagger: 0.18,
        ease: "none"
    });

    /* ---------------------------------------------------------
       REFRESH
       --------------------------------------------------------- */

    requestAnimationFrame(() => {
        ScrollTrigger.refresh();
    });

})();
