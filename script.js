
// REWIND '12 — THE ULTIMATE THROWBACK

const botonAbrir = document.getElementById("abrirSobre");
const sobre = document.getElementById("sobre");
const bienvenida = document.getElementById("bienvenida");
const invitacion = document.getElementById("invitacion");

// SISTEMA DE AUDIO

const motor = document.getElementById("sonidoMotor");
const whoosh = document.getElementById("sonidoWhoosh");
const musica = document.getElementById("musicaFondo");
const controlMusica = document.getElementById("controlMusica");

let sobreAbierto = false;

// VOLUMEN DE LOS SONIDOS

motor.volume = 0.85;
whoosh.volume = 0.65;
musica.volume = 0;

// REPRODUCCIÓN SEGURA

function reproducir(audio) {
    return audio.play().catch(function (error) {
        console.warn("Audio no disponible:", error);
    });
}

// ABRIR LA INVITACIÓN

botonAbrir.addEventListener("click", function () {

    if (sobreAbierto) return;

    sobreAbierto = true;
    botonAbrir.disabled = true;

    // INICIAR AUDIO CON LA INTERACCIÓN

    reproducir(motor);

    musica.muted = true;
    reproducir(musica);

    // GIRO DE LA LLANTA

    sobre.classList.add("abriendo");

    document.querySelector(".instruccion").textContent =
        "PREPÁRATE PARA VIAJAR EN EL TIEMPO...";

    // EFECTO CINEMATOGRÁFICO

    setTimeout(function () {

        reproducir(whoosh);
        bienvenida.classList.add("salida");

    }, 3000);

    // MOSTRAR INVITACIÓN

    setTimeout(function () {

        bienvenida.hidden = true;
        invitacion.hidden = false;

        invitacion.classList.add("entrada");

        window.scrollTo(0, 0);

        // INICIAR LIFE IS A HIGHWAY

        musica.currentTime = 0;
        musica.muted = false;

        reproducir(musica);

        controlMusica.hidden = false;

        // SUBIR EL VOLUMEN PROGRESIVAMENTE

        let volumen = 0;

        const aumento = setInterval(function () {

            volumen += 0.025;

            musica.volume = Math.min(volumen, 0.45);

            if (volumen >= 0.45) {
                clearInterval(aumento);
            }

        }, 100);

    }, 4000);

});

// ACTUALIZAR BOTÓN SEGÚN ESTADO DEL AUDIO

function actualizarControl() {

    controlMusica.textContent =
        musica.paused ? "▶" : "Ⅱ";

    controlMusica.setAttribute(
        "aria-label",
        musica.paused
            ? "Reproducir música"
            : "Pausar música"
    );

}

musica.addEventListener("play", actualizarControl);
musica.addEventListener("pause", actualizarControl);
musica.addEventListener("error", actualizarControl);

// PAUSAR Y REANUDAR MÚSICA

controlMusica.addEventListener("click", function () {

    if (musica.paused) {

        reproducir(musica);

    } else {

        musica.pause();

    }

});

// =====================================
// FASE 8 — RECUERDO DE 2012
// =====================================

const verRecuerdo =
    document.getElementById("verRecuerdo");

const modalRecuerdo =
    document.getElementById("modalRecuerdo");

const cerrarRecuerdo =
    document.getElementById("cerrarRecuerdo");

verRecuerdo.addEventListener("click", function () {

    modalRecuerdo.showModal();

});

cerrarRecuerdo.addEventListener("click", function () {

    modalRecuerdo.close();

});

modalRecuerdo.addEventListener("click", function (evento) {

    if (evento.target === modalRecuerdo) {

        modalRecuerdo.close();

    }

});

// =====================================
// FASE 9 — COUNTDOWN TO RACE DAY
// =====================================

// FECHA OFICIAL DEL CUMPLEAÑOS
// HORARIO PERUANO UTC-5

const fechaRace = new Date(
    "2027-01-23T15:00:00-05:00"
).getTime();

const diasRace =
    document.getElementById("diasRace");

const horasRace =
    document.getElementById("horasRace");

const minutosRace =
    document.getElementById("minutosRace");

const segundosRace =
    document.getElementById("segundosRace");

const estadoCarrera =
    document.getElementById("estadoCarrera");

const agujaRace =
    document.getElementById("agujaVelocimetro");

const marcasRace =
    document.getElementById("marcasVelocimetro");

// CREAR MARCAS DEL VELOCÍMETRO

for (let i = 0; i <= 24; i++) {

    const angulo =
        Math.PI + (i / 24) * Math.PI;

    const radioInterior =
        i % 4 === 0 ? 98 : 105;

    const radioExterior = 115;

    const marca = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line"
    );

    marca.setAttribute(
        "x1",
        160 + radioInterior * Math.cos(angulo)
    );

    marca.setAttribute(
        "y1",
        155 + radioInterior * Math.sin(angulo)
    );

    marca.setAttribute(
        "x2",
        160 + radioExterior * Math.cos(angulo)
    );

    marca.setAttribute(
        "y2",
        155 + radioExterior * Math.sin(angulo)
    );

    marca.setAttribute(
        "stroke",
        i >= 19 ? "#ff263d" : "#c5cbd5"
    );

    marca.setAttribute(
        "stroke-width",
        i % 4 === 0 ? 3 : 1.5
    );

    marcasRace.appendChild(marca);

}

// ACTUALIZAR CUENTA REGRESIVA

function actualizarRace() {

    const diferencia = Math.max(
        0,
        fechaRace - Date.now()
    );

    const dias = Math.floor(
        diferencia / 86400000
    );

    const horas = Math.floor(
        (diferencia / 3600000) % 24
    );

    const minutos = Math.floor(
        (diferencia / 60000) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    diasRace.textContent =
        String(dias).padStart(2, "0");

    horasRace.textContent =
        String(horas).padStart(2, "0");

    minutosRace.textContent =
        String(minutos).padStart(2, "0");

    segundosRace.textContent =
        String(segundos).padStart(2, "0");

    // AVANCE DEL VELOCÍMETRO
    // DURANTE LOS ÚLTIMOS 30 DÍAS

    const periodo = 30 * 86400000;

    const progreso = Math.max(
        0,
        Math.min(1, 1 - diferencia / periodo)
    );

    const rotacion = -90 + progreso * 180;

    agujaRace.style.transform =
        `rotate(${rotacion}deg)`;

    // MENSAJE AL LLEGAR EL DÍA

    if (diferencia === 0) {

        estadoCarrera.textContent =
            "IT'S RACE DAY! KA-CHOW!";

    }

}

// INICIAR CONTADOR

actualizarRace();

setInterval(actualizarRace, 1000);

// ========================================
// LIFE IS A HIGHWAY - INTERACTIVIDAD
// ========================================

(function () {

    const memoryRoad = document.getElementById("memoryRoad");
    const viewer = document.getElementById("memoryViewer");
    const fullImage = document.getElementById("memoryFullImage");
    const closeButton = document.getElementById("closeMemory");

    if (!memoryRoad || !viewer || !fullImage || !closeButton) {
        return;
    }

    const photos = memoryRoad.querySelectorAll(
        ".memory-photo, .memory-hero-photo"
    );

    photos.forEach(function (photo) {

        photo.addEventListener("click", function () {

            const image = photo.querySelector("img");

            if (!image) return;

            fullImage.src = image.src;
            fullImage.alt = image.alt;

            viewer.showModal();

        });

    });

    closeButton.addEventListener("click", function () {

        viewer.close();

    });

    viewer.addEventListener("click", function (event) {

        if (event.target === viewer) {
            viewer.close();
        }

    });

    // ANIMACIONES AL DESPLAZARSE

    const memorySections = memoryRoad.querySelectorAll(
        ".memory-header, .memory-stage, .memory-hero, .memory-highway"
    );

    if ("IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        const memoryObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("memory-visible");

                        memoryObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.1
            }
        );

        memorySections.forEach(function (section) {

            section.classList.add("memory-reveal");

            memoryObserver.observe(section);

        });

    }

})();
// ==================================
// FASE 11 - VIP PASS Y WHATSAPP
// ==================================

const formularioVip =
    document.getElementById("formVip");

const campoInvitadoVip =
    document.getElementById("invitadoVip");

const ticketVip =
    document.getElementById("vipTicket");

const nombreTicketVip =
    document.getElementById("nombreVip");

const estadoTicketVip =
    document.getElementById("estadoVip");

const botonDescargarVip =
    document.getElementById("descargarVip");

const whatsappFabrix = "51956134104";

formularioVip.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = campoInvitadoVip.value.trim();

    if (!nombre) {
        alert("Escribe tu nombre completo.");
        return;
    }

    nombreTicketVip.textContent =
        nombre.toUpperCase();

    estadoTicketVip.textContent =
        "VIP PASS GENERATED";

    ticketVip.classList.add("generado");

    botonDescargarVip.hidden = false;

    const mensaje =
        `🏎️ ¡Hola, Fabrix! ⚡

Soy ${nombre} y confirmo mi asistencia a tu cumpleaños.

🏆 REWIND '12 — THE ULTIMATE THROWBACK
🎂 Fabricio's 18th Birthday
📅 23 de enero de 2027
⏰ 3:00 p. m.
🎟️ VIP PASS GENERADO

¡Nos vemos en la pista! 🏁`;

    const enlaceWhatsapp =
        "https://wa.me/" +
        whatsappFabrix +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(
        enlaceWhatsapp,
        "_blank",
        "noopener,noreferrer"
    );

});

// FIN FASE 11
// =======================================
// FASE 13.4 - MODO CINEMATICO AUTOMATICO
// =======================================

const cineVideo =
    document.getElementById("videoFinalCars");

const cineMusica =
    document.getElementById("musicaFondo");

let cineIniciado = false;
let cineActivo = false;
let cineVisible = false;
let cineReanudarMusica = false;
let cineVolumenOriginal = 1;
let cineTemporizador;

// Disminuir o aumentar el volumen

function cineCambiarVolumen(destino, duracion, finalizar) {

    clearInterval(cineTemporizador);

    const inicio = cineMusica.volume;
    const pasos = 20;
    let paso = 0;

    cineTemporizador = setInterval(() => {

        paso++;

        cineMusica.volume = Math.max(
            0,
            Math.min(
                1,
                inicio + (destino - inicio) * paso / pasos
            )
        );

        if (paso >= pasos) {

            clearInterval(cineTemporizador);

            if (finalizar) {
                finalizar();
            }

        }

    }, duracion / pasos);

}

// Recuperar la musica de fondo

function cineRestaurarMusica() {

    clearInterval(cineTemporizador);

    if (!cineActivo) return;

    cineActivo = false;

    if (cineReanudarMusica) {

        cineMusica.volume = 0;

        cineMusica.play()
            .then(() => {
                cineCambiarVolumen(
                    cineVolumenOriginal,
                    1000
                );
            })
            .catch(() => {
                cineMusica.volume = cineVolumenOriginal;
            });

    } else {

        cineMusica.volume = cineVolumenOriginal;

    }

}

// Iniciar la experiencia cinematografica

function cineReproducir() {

    if (cineActivo) return;

    cineActivo = true;
    cineReanudarMusica = !cineMusica.paused;
    cineVolumenOriginal = cineMusica.volume;

    cineCambiarVolumen(0, 800, () => {

        if (!cineActivo || !cineVisible) {
            cineRestaurarMusica();
            return;
        }

        cineMusica.pause();

        cineVideo.muted = false;

        cineVideo.play().catch(() => {

            cineRestaurarMusica();

            // Si el navegador bloquea el video,
            // quedan disponibles los controles manuales.

            cineVideo.controls = true;

        });

    });

}

// Detectar cuando el video aparece en pantalla

const cineObservador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            cineVisible = entrada.isIntersecting
                && entrada.intersectionRatio >= 0.6;

            if (cineVisible && !cineIniciado) {

                cineIniciado = true;

                cineReproducir();

            } else if (!cineVisible && cineActivo) {

                cineVideo.pause();

                cineRestaurarMusica();

            }

        });

    },

    {
        threshold: [0, 0.6]
    }

);

if (cineVideo && cineMusica) {

    cineObservador.observe(cineVideo);

    // Si el invitado reproduce el video manualmente

    cineVideo.addEventListener("play", () => {

        if (!cineActivo) {

            clearInterval(cineTemporizador);

            cineActivo = true;
            cineIniciado = true;

            cineReanudarMusica = !cineMusica.paused;
            cineVolumenOriginal = cineMusica.volume;

        }

        cineMusica.pause();

    });

    // Cuando termina o se pausa el video

    cineVideo.addEventListener(
        "ended",
        cineRestaurarMusica
    );

    cineVideo.addEventListener(
        "pause",
        cineRestaurarMusica
    );

    // Si ocurre un error de reproduccion

    cineVideo.addEventListener(
        "error",
        cineRestaurarMusica
    );

}

// FIN MODO CINEMATICO
// ======================================
// FASE 12 - DESCARGAR VIP PASS COMO PNG
// ======================================

const vipBotonGuardar =
    document.getElementById("descargarVip");

if (vipBotonGuardar) {

    vipBotonGuardar.addEventListener("click", async () => {

        const pase =
            document.getElementById("vipTicket");

        const nombre =
            document.getElementById("nombreVip")
                .textContent.trim();

        vipBotonGuardar.textContent =
            "GENERATING YOUR PASS...";

        vipBotonGuardar.disabled = true;

        try {

            await document.fonts.ready;

            const imagen = await html2canvas(pase, {

                scale: 3,
                backgroundColor: "#101318",
                useCORS: true,
                logging: false

            });

            const enlace =
                document.createElement("a");

            const nombreArchivo = nombre
                .replace(/[^\p{L}\p{N}]+/gu, "-");

            enlace.download =
                `VIP-PASS-REWIND12-${nombreArchivo}.png`;

            enlace.href =
                imagen.toDataURL("image/png");

            document.body.appendChild(enlace);

            enlace.click();

            enlace.remove();

            vipBotonGuardar.textContent =
                "VIP PASS READY!";

        } catch (error) {

            console.error(error);

            alert(
                "No se pudo generar el pase. Intenta nuevamente."
            );

        } finally {

            setTimeout(() => {

                vipBotonGuardar.textContent =
                    "SAVE MY VIP PASS";

                vipBotonGuardar.disabled = false;

            }, 2000);

        }

    });

}

// FIN FASE 12