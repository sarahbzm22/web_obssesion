(() => {
    "use strict";

    /* =========================================================
       CONFIGURACIÓN
       ========================================================= */

    // true  = trabajar sin pantalla de introducción.
    // false = recuperar la introducción y sus animaciones.
    const DEV_MODE = true;


    /* =========================================================
       ELEMENTOS DEL DOM
       ========================================================= */

    const intro = document.getElementById("intro-screen");
    const enterButton = document.getElementById("enter-button");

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

        // Mostrar el icono correcto de reproducción.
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

        // Actualizar el icono de sonido.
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

        // Ocultar por completo la pantalla de introducción.
        intro.style.display = "none";

        // Mostrar cabecera y reproductor.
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

        // La música no empieza automáticamente.
        audio.pause();
        audio.volume = 0.65;

        // Permitir desplazarse por la página.
        if (lenis) {
            lenis.start();
        } else {
            document.body.classList.remove("is-locked");
        }

        updateAudioControls();

        // Actualizar las posiciones de ScrollTrigger.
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

        /*
         * La reproducción se solicita directamente desde el clic
         * del usuario para cumplir las restricciones de autoplay.
         */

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

        // Alternativa si GSAP no está disponible o hay movimiento reducido.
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

        // Secuencia de entrada con GSAP.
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

            // Desaparece la pantalla de entrada.
            .to(intro, {
                autoAlpha: 0,
                duration: 0.85,
                ease: "power2.inOut"
            })

            .set(intro, {
                display: "none"
            })

            // Aparece el pequeño texto superior.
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

            // Aparece el título OBSESSION.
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

            // La música aumenta progresivamente de volumen.
            .to(
                audio,
                {
                    volume: 0.65,
                    duration: 1.5,
                    ease: "power1.out"
                },
                "<"
            )

            // Aparece el subtítulo.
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

            // Aparece la cabecera.
            .to(
                header,
                {
                    autoAlpha: 1,
                    pointerEvents: "auto",
                    duration: 0.65
                },
                "-=0.2"
            )

            // Aparece el reproductor.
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

    if (DEV_MODE) {

        // Modo de trabajo: mostrar directamente la web.
        activateDevMode();

    } else {

        // Modo presentación: esperar al clic del usuario.
        enterButton.addEventListener("click", showWebsite);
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
       SHADER WEBGL: ESTÁTICA ROJA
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


        /* VERTEX SHADER */

        const vertexShader = `
            attribute vec2 a_position;

            void main() {
                gl_Position = vec4(a_position, 0.0, 1.0);
            }
        `;


        /* FRAGMENT SHADER */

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

                /* Distorsión alrededor del cursor. */

                vec2 direction = normalize(delta + vec2(0.0001));

                vec2 displacedUV =
                    uv + direction * influence * 0.045;

                displacedUV.x +=
                    sin(displacedUV.y * 95.0 + u_time * 7.0)
                    * influence * 0.009;

                /* Ruido y grano de televisión. */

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

                /* Efecto de interacción con el puntero. */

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

                /* Color y transparencia de la estática. */

                float alpha = noise * 0.72;

                alpha *=
                    0.78 + 0.22 * random2(
                        vec2(frame, floor(uv.y * 110.0))
                    );

                vec3 red = vec3(0.88, 0.012, 0.035);

                gl_FragColor = vec4(red, alpha);
            }
        `;


        /* COMPILACIÓN DE SHADERS */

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


        /* CREACIÓN DEL PROGRAMA */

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


        /* GEOMETRÍA */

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


        /* UNIFORMS */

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


        /* POSICIÓN DEL RATÓN */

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


        /* RENDIMIENTO Y ANIMACIÓN */

        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let animationFrame = 0;
        let startTime = performance.now();
        let lastFrame = 0;

        const frameInterval = motionQuery.matches
            ? 1000
            : 1000 / 24;


        /* REDIMENSIONAR CANVAS */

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


        /* TRANSPARENCIA */

        gl.clearColor(0, 0, 0, 0);

        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );


        /* DIBUJAR LA ESTÁTICA */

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


        /* CAMBIO DE PREFERENCIAS DE MOVIMIENTO */

        motionQuery.addEventListener?.(
            "change",
            () => {

                lastFrame = 0;

                startTime = performance.now();
            }
        );


        /* LIMPIEZA AL ABANDONAR LA PÁGINA */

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


    /* =========================================================
       INICIAR ESTÁTICA
       ========================================================= */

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


    // POSICIÓN INICIAL DEL MODELO
    gsap.set(willowModel, {
        xPercent: -50,
        yPercent: -50,
        x: -window.innerWidth * 0.75,
        y: -window.innerHeight * 0.65,
        scale: 0.25,
        rotation: 0,
        autoAlpha: 0
    });


    // POSICIÓN INICIAL DEL TEXTO
    gsap.set(willowText, {
        opacity: 0,
        y: 25
    });


    // ÁNGULOS DE LA CÁMARA
    const camera = {
        angle: 0,
        elevation: 75
    };


    // CONFIGURACIÓN INICIAL DE LA CÁMARA
    const setInitialCamera = () => {
        willowModel.cameraOrbit = "0deg 75deg 110%";
    };

    if (customElements.get("model-viewer")) {
        setInitialCamera();
    } else {
        customElements.whenDefined("model-viewer").then(setInitialCamera);
    }


    // ANIMACIÓN DE SCROLL
    // Se registra inmediatamente para que ScrollTrigger conozca
    // su posición antes de registrar las secciones posteriores.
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


    // ENTRADA Y CRECIMIENTO DEL MODELO
    willowTimeline.to(willowModel, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 3.5,
        ease: "none"
    }, 0);


    // GIRO E INCLINACIÓN DE LA CÁMARA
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


    // LADEO FINAL DEL MODELO
    willowTimeline.to(willowModel, {
        rotation: 10,
        duration: 0.6,
        ease: "none"
    }, 3.5);


    // ELEVACIÓN FINAL DEL MODELO
    willowTimeline.to(willowModel, {
        y: -35,
        duration: 0.6,
        ease: "none"
    }, 3.5);


    // APARICIÓN DEL TEXTO
    willowTimeline.to(willowText, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "none"
    }, 3.8);


    // Cuando el modelo termina de cargar, recalcular las posiciones.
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


    // DISTANCIA TOTAL DEL RECORRIDO
    const getScrollDistance = () => {
        return Math.max(
            0,
            polaroidTrack.scrollWidth - polaroidSection.clientWidth
        );
    };


    // OCULTAR LOS ELEMENTOS AL PRINCIPIO
    gsap.set(revealElements, {
        autoAlpha: 0
    });


    // CREAR LA ANIMACIÓN HORIZONTAL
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


    // DESPLAZAMIENTO DEL CONTENEDOR
    polaroidTimeline.to(polaroidTrack, {
        x: () => -getScrollDistance(),
        ease: "none",
        duration: 1
    }, 0);


    // APARICIÓN PROGRESIVA DE LAS FRASES Y LA POLAROID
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


    // ACTUALIZAR LAS POSICIONES CUANDO TODO ESTÉ REGISTRADO
    requestAnimationFrame(() => {
        ScrollTrigger.refresh();
    });

})();

// SCROLL HORIZONTAL BEHIND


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
   (misma navegación en móvil y escritorio)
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


    // Cerrar al elegir una sección.
    menuNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });


    // Cerrar al pulsar Escape.
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuButton.focus();
        }
    });


    // En escritorio la navegación permanece visible y horizontal.
    desktopBreakpoint.addEventListener("change", (event) => {

        if (event.matches) {
            closeMenu();
        }
    });

})();


/* =========================================================
   ACTUALIZACIÓN FINAL DE SCROLLTRIGGER
   ========================================================= */

// Se ejecuta después de registrar Willow y Polaroid.
// Así se calculan las posiciones con todos los pins ya creados.
window.addEventListener("load", () => {

    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }

});