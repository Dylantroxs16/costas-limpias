/* ==========================================================================
   MAIN.JS - JavaScript vanilla para Costas Limpias CR
   Funcionalidades:
   1. Menú hamburguesa (mobile)
   2. Carrusel simple (estilo referencia)
   3. Cards dinámicas (servicios.php)
   4. Acordeón FAQ (contacto.php)
   5. Validación formulario (contacto.php)
   ========================================================================== */

// ============================================================================
// UTILIDADES COMUNES
// ============================================================================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => ctx.querySelectorAll(sel);

// ============================================================================
// 1. MENÚ HAMBURGUESA (MOBILE)
// ============================================================================
function initNavbar() {
    const btnMenu = $("#btnMenu");
    const menu = $(".menu");

    if (!btnMenu || !menu) return;

    btnMenu.addEventListener("click", () => {
        menu.classList.toggle("abierto");
        btnMenu.classList.toggle("activo");
    });

    // Cerrar menú al click en enlace
    $$(".menu a", menu).forEach(enlace => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
            btnMenu.classList.remove("activo");
        });
    });

    // Cerrar menú al redimensionar a desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 992 && menu.classList.contains("abierto")) {
            menu.classList.remove("abierto");
            btnMenu.classList.remove("activo");
        }
    });
}

// ============================================================================
// 2. CARRUSEL SIMPLE (estilo referencia)
// ============================================================================
function initCarrusel() {
    const carrusel = $(".carrusel");
    if (!carrusel) return; // Solo en index.php

    const slides = $$(".slide", carrusel);
    const btnPrev = $("#anterior", carrusel);
    const btnNext = $("#siguiente", carrusel);
    const indicadores = $$(".carrusel-indicador", carrusel);

    if (slides.length === 0) return;

    let actual = 0;
    const total = slides.length;
    let autoPlay = null;

    // Mostrar slide indicado
    function mostrar(i) {
        slides.forEach(s => s.classList.remove("activa"));
        slides[i].classList.add("activa");

        // Actualizar indicadores
        indicadores.forEach((ind, idx) => {
            ind.classList.toggle("activa", idx === i);
            ind.setAttribute("aria-selected", idx === i);
        });
    }

    // Siguiente / Anterior
    function siguiente() {
        actual = (actual + 1) % total;
        mostrar(actual);
    }
    function anterior() {
        actual = (actual - 1 + total) % total;
        mostrar(actual);
    }

    // Auto-play cada 5 segundos
    function iniciarAutoPlay() {
        autoPlay = setInterval(siguiente, 5000);
    }
    function detenerAutoPlay() {
        clearInterval(autoPlay);
        autoPlay = null;
    }
    function reiniciarAutoPlay() {
        detenerAutoPlay();
        iniciarAutoPlay();
    }

    // Event listeners botones
    if (btnNext) btnNext.addEventListener("click", () => { siguiente(); reiniciarAutoPlay(); });
    if (btnPrev) btnPrev.addEventListener("click", () => { anterior(); reiniciarAutoPlay(); });

    // Indicadores clicables
    indicadores.forEach((ind, i) => {
        ind.addEventListener("click", () => { mostrar(i); reiniciarAutoPlay(); });
    });

    // Pausar auto-play en hover/focus
    carrusel.addEventListener("mouseenter", detenerAutoPlay);
    carrusel.addEventListener("mouseleave", iniciarAutoPlay);
    carrusel.addEventListener("focusin", detenerAutoPlay);
    carrusel.addEventListener("focusout", iniciarAutoPlay);

    // Teclado
    carrusel.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") { anterior(); reiniciarAutoPlay(); }
        if (e.key === "ArrowRight") { siguiente(); reiniciarAutoPlay(); }
    });

    // Inicializar
    mostrar(0);
    iniciarAutoPlay();
}

// ============================================================================
// 3. CARDS DINÁMICAS (servicios.php)
// ============================================================================
function initCardsAyuda() {
    const contenedor = $("#contenedor-ayuda");
    if (!contenedor) return; // Solo en servicios.php

    const formasAyuda = [
        {
            titulo: "Voluntariado sabatino",
            descripcion: "Únete a limpiezas semanales los sábados 7-11 AM. Sin experiencia previa, solo ganas de ayudar.",
            modalidad: "Presencial • Sábados 7-11 AM • Pacífico y Caribe",
            impacto: "~15 kg residuos/jornada • 200 m² playa limpia",
            img: "img/impacto-voluntariado.jpg"
        },
        {
            titulo: "Adopción de tramo de playa",
            descripcion: "Tu empresa o grupo adopta 1 km de playa por 1 año. 12 limpiezas + monitoreo + señalética con tu logo.",
            modalidad: "Compromiso anual • 12 jornadas • Señalética inclusiva",
            impacto: "Reducción 70-80% residuos • Custodia continua",
            img: "img/impacto-adopcion.jpg"
        },
        {
            titulo: "Donación de insumos",
            descripcion: "Provee sacos biodegradables, guantes reforzados, bolsas de separación, pinzas, chalecos, botiquines.",
            modalidad: "Donación única o recurrente • Entrega en bodega o envío",
            impacto: "1 kit = equipa 10 voluntarios • ~150 kg capacidad",
            img: "img/impacto-insumos.jpg"
        },
        {
            titulo: "Logística y transporte",
            descripcion: "Facilita vehículos, combustible o conductores para llevar residuos a centros de acopio autorizados.",
            modalidad: "Vehículo propio o patrocinio combustible • Rutas programadas",
            impacto: "Evita vertederos ilegales • Trazabilidad • Economía circular",
            img: "img/impacto-logistica.jpg"
        },
        {
            titulo: "Educación ambiental",
            descripcion: "Patrocina talleres en escuelas costeras: limpieza simulada, charlas de biólogos, kits didácticos.",
            modalidad: "1-2 días por escuela • Grados 4-6 • Material incluido",
            impacto: "30-50 niños/jornada • Familias impactadas • Guardianes futuros",
            img: "img/impacto-educacion.jpg"
        },
        {
            titulo: "Patrocinio corporativo",
            descripcion: "Alianza anual: jornadas corporativas, adopción de tramo, reportes RSE, visibilidad en redes y playas.",
            modalidad: "Convenio 12 meses • KPIs definidos • Informe trimestral",
            impacto: "Impacto medible + reputación + equipo cohesionado",
            img: "img/impacto-patrocinio.jpg"
        }
    ];

    function pintarCardsAyuda(lista) {
        contenedor.innerHTML = "";
        lista.forEach(item => {
            const article = document.createElement("article");
            article.classList.add("tarjeta");
            article.innerHTML = `
                <img src="${item.img}" alt="${item.titulo}" loading="lazy">
                <div class="tarjeta-contenido">
                    <h3>${item.titulo}</h3>
                    <p>${item.descripcion}</p>
                    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
                        <p style="font-size: 0.85rem; color: var(--color-texto-claro); margin-bottom: 0.25rem;"><strong>Modalidad:</strong> ${item.modalidad}</p>
                        <p style="font-size: 0.85rem; color: var(--color-verde-costa); font-weight: 600;"><strong>Impacto:</strong> ${item.impacto}</p>
                    </div>
                    <a href="contacto.php?tipo=${encodeURIComponent(item.titulo)}" class="boton boton-primario" style="align-self: flex-start;">Sumarme a esta acción</a>
                </div>
            `;
            contenedor.appendChild(article);
        });
    }

    pintarCardsAyuda(formasAyuda);
}

// ============================================================================
// 4. ACORDEÓN FAQ (contacto.php)
// ============================================================================
function initAcordeon() {
    const titulos = $$(".accordion .titulo");
    if (titulos.length === 0) return; // Solo en contacto.php

    titulos.forEach(titulo => {
        titulo.addEventListener("click", () => {
            const item = titulo.parentElement;

            // Cerrar los demás (acordeón simple)
            $$(".accordion .item").forEach(otro => {
                if (otro !== item) otro.classList.remove("activa");
            });

            item.classList.toggle("activa");
        });
    });
}

// ============================================================================
// 5. VALIDACIÓN FORMULARIO (contacto.php)
// ============================================================================
function initFormulario() {
    const form = $(".formulario");
    if (!form) return; // Solo en contacto.php

    const btnEnviar = $("#btn-enviar");
    const btnTexto = btnEnviar ? btnEnviar.querySelector(".btn-texto") : null;
    const btnCargando = btnEnviar ? btnEnviar.querySelector(".btn-cargando") : null;

    const campos = {
        nombre: {
            el: form.nombre,
            validar: v => v.trim() ? null : "El nombre es obligatorio."
        },
        correo: {
            el: form.correo,
            validar: v => (v.trim() && v.includes("@") && v.includes(".")) ? null : "Correo inválido."
        },
        telefono: {
            el: form.telefono,
            validar: v => /^\d{8}$/.test(v.trim()) ? null : "Teléfono: 8 dígitos numéricos."
        },
        tipo_ayuda: {
            el: form.tipo_ayuda,
            validar: v => v ? null : "Selecciona una opción."
        },
        motivo: {
            el: form.motivo,
            validar: v => {
                const len = v.trim().length;
                const contador = $("#motivo-longitud");
                if (contador) contador.textContent = len;
                if (len === 0) return "El motivo es obligatorio.";
                if (len < 20) return `Mínimo 20 caracteres (${len}/20).`;
                return null;
            }
        },
        privacidad: {
            el: form.privacidad,
            validar: v => v.checked ? null : "Debes aceptar la política de privacidad."
        }
    };

    function mostrarError(campo, msg) {
        const cfg = campos[campo];
        if (!cfg || !cfg.el) return;
        const errorEl = cfg.el.parentElement.querySelector(".error-msg");
        if (msg) {
            cfg.el.classList.add("error");
            cfg.el.setAttribute("aria-invalid", "true");
            if (errorEl) errorEl.textContent = msg;
        } else {
            cfg.el.classList.remove("error");
            cfg.el.removeAttribute("aria-invalid");
            if (errorEl) errorEl.textContent = "";
        }
    }

    function validarCampo(campo) {
        const cfg = campos[campo];
        if (!cfg || !cfg.el) return true;
        const valor = campo === "privacidad" ? cfg.el.checked : cfg.el.value;
        const error = cfg.validar(valor);
        mostrarError(campo, error);
        return !error;
    }

    // Validación en tiempo real
    Object.keys(campos).forEach(campo => {
        const cfg = campos[campo];
        if (!cfg || !cfg.el) return;
        const evento = campo === "privacidad" ? "change" : "input";
        cfg.el.addEventListener(evento, () => validarCampo(campo));
        if (campo !== "privacidad") cfg.el.addEventListener("blur", () => validarCampo(campo));
    });

    // Envío del formulario con feedback visual
    form.addEventListener("submit", e => {
        console.log("[Formulario] Iniciando validación...");

        let valido = true;
        Object.keys(campos).forEach(c => {
            const resultado = validarCampo(c);
            console.log(`[Formulario] Campo ${c}: ${resultado ? "válido" : "inválido"}`);
            if (!resultado) valido = false;
        });

        if (!valido) {
            e.preventDefault();
            console.log("[Formulario] Validación fallida, enviando prevenido");
            const primerError = form.querySelector(".error");
            if (primerError) {
                primerError.focus();
                primerError.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            return;
        }

        console.log("[Formulario] Validación exitosa, enviando...");

        // Mostrar estado de carga
        if (btnEnviar) {
            btnEnviar.disabled = true;
            if (btnTexto) btnTexto.style.display = "none";
            if (btnCargando) btnCargando.style.display = "inline-flex";
        }

        // Si hay error en el servidor, el PHP redirige de vuelta con errores
        // Si todo va bien, redirige a gracias.php
        // No prevenimos el envío normal
    });

    // Inicializar contador
    const contador = $("#motivo-longitud");
    if (contador && form.motivo) contador.textContent = form.motivo.value.length;

    console.log("[Formulario] Inicializado correctamente");
}

// ============================================================================
// 6. EXPLORADOR VISUAL DE PLAYAS Y COMPARADOR DE RESIDUOS
// ============================================================================
/**
 * initExplorador() - Inicializa toda la interactividad de explorador.php
 * 
 * Funcionalidades:
 * 1. Panel de filtros: buscador (debounce 150ms) + select provincia + select estado + chips estado
 * 2. Grid de tarjetas: renderizado reactivo via PlayasAPI.filtrar()
 * 3. Modal accesible: focus trap, Escape/click overlay para cerrar, inyección HTML dinámica
 * 4. Comparador residuos: radio group navegable teclado, panel detalle con 4 cards + badge toxicidad animado
 * 5. Stats hero: contadores animados 0→valor (requestAnimationFrame + easing cubic-out)
 * 
 * Arquitectura:
 * - Estado único (estadoActual) para filtros: {region, estado, busqueda}
 * - API client-side: window.PlayasAPI (definida en playas-data.js)
 * - Render functions puras: reciben datos, retornan HTML string
 * - Event delegation en grid (click/keydown en cada .playa-card)
 * - Accesibilidad: aria-live, role="list/listitem", focus trap, aria-checked
 */
function initExplorador() {
    // Guard clause: solo ejecutar en explorador.php (existe #playas-grid)
    const grid = $("#playas-grid");
    if (!grid) return; // Solo en explorador.php

    // Referencia a API global (window.PlayasAPI cargada desde playas-data.js)
    const API = window.PlayasAPI;
    if (!API) {
        console.error("[Explorador] PlayasAPI no disponible. Verifica js/playas-data.js");
        return;
    }

    // -----------------------------------------------------------------------
    // ESTADO GLOBAL DEL MÓDULO
    // -----------------------------------------------------------------------
    // Filtros actuales (fuente de verdad única para renderizado)
    let estadoActual = {
        region: "todas",    // "todas" | "guanacaste" | "puntarenas" | "limon"
        estado: "todos",    // "todos" | "limpia" | "media" | "alerta"
        busqueda: ""        // string libre (debounced)
    };

    // Residuo seleccionado en comparador (para persistencia si se necesita)
    let residuoSeleccionado = null;

    // -----------------------------------------------------------------------
    // REFERENCIAS DOM (cacheadas al inicio)
    // -----------------------------------------------------------------------
    const busquedaInput = $("#busqueda-playa");
    const regionSelect = $("#filtro-region");
    const estadoSelect = $("#filtro-estado");
    const chipsContainer = $(".filtro-chips");
    const contadorEl = $("#resultados-contador");
    const contadorTexto = $(".contador-texto", contadorEl);
    const btnLimpiar = $("#btn-limpiar-filtros");
    const btnResetVacio = $("#btn-reset-filtros");
    const estadoVacio = $("#estado-vacio");
    const residuosChips = $("#residuos-chips");
    const comparadorDetalle = $("#comparador-detalle");
    const progresoFillGlobal = $("#progreso-fill-global");
    const statTotalPlayas = $("#stat-total-playas");
    const statKilosTotal = $("#stat-kilos-total");
    const statProgresoGlobal = $("#stat-progreso-global");
    const statAlertas = $("#stat-alertas");
    const modalOverlay = $("#modal-playa");
    const modalContenido = $("#modal-contenido");
    const modalCerrar = $("#modal-cerrar");

    // -----------------------------------------------------------------------
    // STATS HERO: Contadores animados
    // -----------------------------------------------------------------------
    /**
     * actualizarStatsGlobales() - Lee PlayasAPI.getStats() y anima 4 contadores
     * Usa animarNumero() con requestAnimationFrame para 60fps suave
     */
    function actualizarStatsGlobales() {
        const stats = API.getStats();
        animarNumero(statTotalPlayas, stats.total);
        animarNumero(statKilosTotal, stats.totalKilos, true);
        animarNumero(statProgresoGlobal, stats.progresoGlobal, false, "%");
        animarNumero(statAlertas, stats.alerta);
        if (progresoFillGlobal) {
            progresoFillGlobal.style.width = stats.progresoGlobal + "%";
        }
    }

    /**
     * animarNumero() - Anima un elemento de 0 a valorFinal en 1.2s
     * @param {HTMLElement} el - Elemento span a actualizar
     * @param {number} valorFinal - Valor objetivo
     * @param {boolean} conMiles - true = toLocaleString() (ej: 1,234)
     * @param {string} sufijo - Texto postfijo (ej: "%", " kg")
     * Easing: cubic-out (1 - (1-t)^3) para sensación natural
     */
    function animarNumero(el, valorFinal, conMiles = false, sufijo = "") {
        if (!el) return;
        const inicio = 0;
        const duracion = 1200; // ms
        const inicioTime = performance.now();

        function actualizar(time) {
            const progreso = Math.min((time - inicioTime) / duracion, 1);
            // Easing cubic-out: rápido al inicio, suave al final
            const easing = 1 - Math.pow(1 - progreso, 3);
            const actual = Math.round(inicio + (valorFinal - inicio) * easing);
            el.textContent = (conMiles ? actual.toLocaleString() : actual) + sufijo;
            if (progreso < 1) requestAnimationFrame(actualizar);
        }
        requestAnimationFrame(actualizar);
    }

    // -----------------------------------------------------------------------
    // FILTROS: Poblar selects y chips desde metadata
    // -----------------------------------------------------------------------
    /**
     * poblarFiltros() - Llena <select> provincia, <select> estado y chips estado
     * Lee de PlayasAPI.getRegiones() y .getEstados()
     * Chips: botones role="radio" con aria-checked, sincronizados con select estado
     */
    function poblarFiltros() {
        const regiones = API.getRegiones();
        const estados = API.getEstados();

        // Select Provincia (value = regionId: "todas" | "guanacaste" | "puntarenas" | "limon")
        regionSelect.innerHTML = regiones.map(r => `<option value="${r.id}">${r.icon} ${r.label}</option>`).join("");
        // Select Estado (value = estadoId: "todos" | "limpia" | "media" | "alerta")
        estadoSelect.innerHTML = estados.map(e => `<option value="${e.id}">${e.label}</option>`).join("");

        // Chips de estado (alternativa visual, mismo value que select)
        chipsContainer.innerHTML = estados.map(e => `
            <button type="button" class="chip-estado ${e.id === 'todos' ? 'activo' : ''}" data-estado="${e.id}" role="radio" aria-checked="${e.id === 'todos'}">
                <span class="chip-indicador" aria-hidden="true"></span>
                ${e.label}
            </button>
        `).join("");

        // Click en chip → actualiza estado, sincroniza select, re-renderiza grid
        $$(".chip-estado", chipsContainer).forEach(chip => {
            chip.addEventListener("click", () => {
                const estado = chip.dataset.estado;
                estadoActual.estado = estado;
                estadoSelect.value = estado;
                $$(".chip-estado", chipsContainer).forEach(c => {
                    c.classList.toggle("activo", c === chip);
                    c.setAttribute("aria-checked", c === chip);
                });
                renderizarPlayas();
            });
        });
    }

    // -----------------------------------------------------------------------
    // COMPARADOR: Poblar chips residuos (radio group navegable teclado)
    // -----------------------------------------------------------------------
    /**
     * poblarResiduos() - Genera 6 chips desde PlayasAPI.getResiduosComparador()
     * Primer chip activo por defecto (tabindex=0, resto -1 para roving tabindex)
     * Navegación: ArrowUp/Down/Left/Right cicla entre chips
     * Click → renderizarComparador(residuo) actualiza panel detalle
     */
    function poblarResiduos() {
        const residuos = API.getResiduosComparador();
        residuosChips.innerHTML = residuos.map((r, i) => `
            <button type="button" class="chip-residuo ${i === 0 ? 'activo' : ''}" data-residuo="${r.id}" role="radio" aria-checked="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}">
                <span class="chip-residuo-icono" aria-hidden="true">${r.icon}</span>
                <span class="chip-residuo-nombre">${r.nombre}</span>
                <span class="chip-residuo-tiempo">${r.tiempoDescomposicion}</span>
            </button>
        `).join("");

        // Seleccionar primer residuo por defecto
        if (residuos.length > 0) {
            residuoSeleccionado = residuos[0].id;
            renderizarComparador(residuos[0]);
        }

        // Event listeners
        $$(".chip-residuo", residuosChips).forEach(chip => {
            chip.addEventListener("click", () => {
                const id = chip.dataset.residuo;
                const residuo = residuos.find(r => r.id === id);
                if (!residuo) return;

                residuoSeleccionado = id;
                $$(".chip-residuo", residuosChips).forEach(c => {
                    c.classList.toggle("activo", c === chip);
                    c.setAttribute("aria-checked", c === chip);
                    c.tabIndex = c === chip ? 0 : -1;
                });
                renderizarComparador(residuo);
            });

            // Navegación por teclado
            chip.addEventListener("keydown", (e) => {
                const chips = $$(".chip-residuo", residuosChips);
                const idx = Array.from(chips).indexOf(chip);
                let nuevoIdx = idx;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") nuevoIdx = (idx + 1) % chips.length;
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") nuevoIdx = (idx - 1 + chips.length) % chips.length;
                if (nuevoIdx !== idx) {
                    e.preventDefault();
                    chips[nuevoIdx].click();
                    chips[nuevoIdx].focus();
                }
            });
        });
    }

    // -----------------------------------------------------------------------
    // GRID PLAYAS: Renderizado reactivo basado en estadoActual
    // -----------------------------------------------------------------------
    /**
     * renderizarPlayas() - Pipeline completo:
     * 1. API.filtrar(region, estado, busqueda) → array filtrado
     * 2. Actualiza contador "X de Y playas" + muestra/oculta btn limpiar
     * 3. Si 0 resultados → muestra estado-vacio, oculta grid
     * 4. Si hay resultados → genera HTML tarjetas (template literal)
     * 5. Adjunta listeners click/keydown a cada .playa-card → abrirModalPlaya
     * 
     * Tarjeta incluye: imagen lazy, badge estado, nombre, provincia, último reporte,
     * barra progreso % limpieza (usa playa.porcentajeLimpieza directo) + kg/meta
     */
    function renderizarPlayas() {
        const playas = API.filtrar(estadoActual.region, estadoActual.estado, estadoActual.busqueda);

        // Actualizar contador "X de Y playas"
        const total = API.getAll().length;
        contadorTexto.textContent = `${playas.length} de ${total} playas`;
        // Mostrar botón limpiar solo si hay filtros activos
        btnLimpiar.style.display = (estadoActual.region !== "todas" || estadoActual.estado !== "todos" || estadoActual.busqueda) ? "inline-flex" : "none";

        // Estado vacío (sin coincidencias)
        if (playas.length === 0) {
            grid.innerHTML = "";
            grid.hidden = true;
            estadoVacio.hidden = false;
            return;
        }

        grid.hidden = false;
        estadoVacio.hidden = true;

        // Template de tarjetas (role="listitem" para semántica lista accesible)
        grid.innerHTML = playas.map(playa => `
            <article class="playa-card" role="listitem" data-playa-id="${playa.id}" tabindex="0">
                <div class="playa-card-imagen">
                    <img src="${playa.imagen}" alt="" loading="lazy" width="400" height="250">
                    <span class="playa-card-badge ${playa.estado}">${playa.estadoLabel}</span>
                </div>
                <div class="playa-card-contenido">
                    <header class="playa-card-header">
                        <h3 class="playa-card-nombre">${playa.nombre}</h3>
                        <span class="playa-card-region">${playa.provincia}</span>
                    </header>
                    <div class="playa-card-meta">
                        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${playa.provincia}</span>
                        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> ${playa.ultimoReporte}</span>
                    </div>
                    <div class="playa-card-progreso">
                        <div class="progreso-header">
                            <span class="progreso-label">Limpieza</span>
                            <span class="progreso-valor">${playa.porcentajeLimpieza}% <span style="font-weight:400; font-size:0.85rem;">(${playa.kilosRecolectados.toLocaleString()} / ${playa.metaKilos.toLocaleString()} kg)</span></span>
                        </div>
                        <div class="progreso-barra">
                            <div class="progreso-fill ${playa.estado}" style="width: ${playa.porcentajeLimpieza}%"></div>
                        </div>
                    </div>
                </div>
            </article>
        `).join("");

        // Event listeners para abrir modal
        $$(".playa-card", grid).forEach(card => {
            const abrirModal = () => abrirModalPlaya(card.dataset.playaId);
            card.addEventListener("click", abrirModal);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirModal(); }
            });
        });
    }

    // -----------------------------------------------------------------------
    // COMPARADOR DETALLE: Renderiza panel derecho al seleccionar residuo
    // -----------------------------------------------------------------------
    /**
     * renderizarComparador(residuo) - Inyecta HTML en #comparador-detalle
     * Estructura: header (icono + nombre + tiempo) + grid 2x2 cards:
     * 1. Efecto en fauna marina
     * 2. Especies afectadas (tags role="listitem")
     * 3. Microplásticos
     * 4. Toxicidad (badge con clase CSS para animación pulse si "Extrema")
     * Mapeo toxicidad → clase CSS via objeto toxicidadClase
     */
    function renderizarComparador(residuo) {
        const toxicidadClase = {
            "Baja": "toxicidad-baja",
            "Media": "toxicidad-media",
            "Media-Alta": "toxicidad-media",
            "Alta": "toxicidad-alta",
            "Muy alta": "toxicidad-muy-alta",
            "Extrema": "toxicidad-extrema" // tiene @keyframes pulse en CSS
        };

        const toxicidadTexto = residuo.toxicidad.split(" ")[0];
        const toxicidadBadgeClass = toxicidadClase[toxicidadTexto] || "toxicidad-media";

        comparadorDetalle.innerHTML = `
            <div class="comparador-detalle-content">
                <header class="residuo-detalle-header">
                    <span class="residuo-detalle-icono" aria-hidden="true">${residuo.icon}</span>
                    <div>
                        <h3 class="residuo-detalle-titulo">${residuo.nombre}</h3>
                        <span class="residuo-detalle-tiempo">Tiempo de descomposición: ${residuo.tiempoDescomposicion}</span>
                    </div>
                </header>

                <div class="residuo-detalle-grid">
                    <article class="residuo-detalle-card">
                        <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Efecto en fauna marina</h4>
                        <p>${residuo.efectoFauna}</p>
                    </article>

                    <article class="residuo-detalle-card">
                        <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Especies afectadas</h4>
                        <div class="especies-tags" role="list" aria-label="Especies afectadas por este residuo">
                            ${residuo.especiesAfectadas.map(e => `<span class="especie-tag" role="listitem">${e}</span>`).join("")}
                        </div>
                    </article>

                    <article class="residuo-detalle-card">
                        <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/><path d="M12 12a10 10 0 0 1-10 10"/></svg> Microplásticos</h4>
                        <p>${residuo.microplasticos}</p>
                    </article>

                    <article class="residuo-detalle-card">
                        <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg> Toxicidad</h4>
                        <p>${residuo.toxicidad}</p>
                        <span class="toxicidad-badge ${toxicidadBadgeClass}">${residuo.toxicidad}</span>
                    </article>
                </div>
            </div>
        `;
    }

    // -----------------------------------------------------------------------
    // MODAL DETALLE PLAYA: Accesible, focus trap, inyección dinámica
    // -----------------------------------------------------------------------
    /**
     * abrirModalPlaya(playaId) - Abre modal con detalle completo de la playa
     * 1. API.getById(playaId) → datos
     * 2. Genera HTML template con: imagen eager, header (nombre, provincia, reporte, jornada, badge),
     *    secciones: descripción, limpieza (barra % + kg), residuos (ul), accesibilidad/fauna
     * 3. Acciones: botones "Inscribirme" / "Adoptar tramo" → contacto.php con params
     * 4. Abre modal: hidden=false, body overflow=hidden, focus en btn cerrar
     * 5. Focus trap: Tab/Shift+Tab cicla dentro del modal, Escape cierra
     */
    function abrirModalPlaya(playaId) {
        const playa = API.getById(playaId);
        if (!playa) return;

        modalContenido.innerHTML = `
            <img class="modal-imagen" src="${playa.imagen}" alt="${playa.nombre}" loading="eager">
            <header>
                <h2 id="modal-titulo" class="modal-titulo">${playa.nombre}</h2>
                <div class="modal-meta">
                    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${playa.provincia}</span>
                    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Último reporte: ${playa.ultimoReporte}</span>
                    <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Próxima jornada: ${playa.proximaJornada}</span>
                </div>
                <div class="modal-badges">
                    <span class="modal-badge ${playa.estado}">${playa.estadoLabel}</span>
                </div>
            </header>

            <div class="modal-seccion">
                <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> Descripción</h4>
                <p>${playa.descripcion}</p>
            </div>

            <div class="modal-seccion">
                <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Limpieza</h4>
                <div class="progreso-barra" style="height: 12px; margin-bottom: 0.5rem;">
                    <div class="progreso-fill ${playa.estado}" style="width: ${playa.porcentajeLimpieza}%"></div>
                </div>
                <p style="font-size: 0.9rem; color: var(--color-texto-claro);">${playa.porcentajeLimpieza}% limpio · ${playa.kilosRecolectados.toLocaleString()} / ${playa.metaKilos.toLocaleString()} kg</p>
            </div>

            <div class="modal-seccion">
                <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M10 2a6 6 0 0 1 10 0c0 5-3.5 5.5-6 8s-7 3-7-2.5a4.5 4.5 0 0 1 3-4z"/><path d="M14 2a6 6 0 0 1 10 0c0 5-3.5 5.5-6 8s-7 3-7-2.5a4.5 4.5 0 0 1 3-4z"/></svg> Principales residuos encontrados</h4>
                <ul>
                    ${playa.principalesResiduos.map(r => `<li>${r}</li>`).join("")}
                </ul>
            </div>

            <div class="modal-seccion">
                <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Accesibilidad y fauna</h4>
                <p><strong>Acceso:</strong> ${playa.accesibilidad}</p>
                <p style="margin-top: 0.5rem;"><strong>Fauna destacada:</strong> ${playa.faunaDestacada}</p>
            </div>

            <div class="modal-acciones">
                <a href="contacto.php?tipo_ayuda=Voluntariado%20en%20playa" class="boton boton-primario">Inscribirme a próxima jornada</a>
                <a href="contacto.php?tipo_ayuda=Adopci%C3%B3n%20de%20tramo%20de%20playa" class="boton boton-secundario">Adoptar este tramo</a>
            </div>
        `;

        modalOverlay.hidden = false;
        document.body.style.overflow = "hidden";
        modalCerrar.focus();

        // Trap focus
        const focusables = modalContenido.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        function trapFocus(e) {
            if (e.key !== "Tab") return;
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
        modalContenido.addEventListener("keydown", trapFocus);
        modalOverlay.dataset.trapFocus = "true";
    }

    function cerrarModal() {
        modalOverlay.hidden = true;
        document.body.style.overflow = "";
        delete modalOverlay.dataset.trapFocus;
    }

    // Event listeners
    busquedaInput.addEventListener("input", debounce(() => {
        estadoActual.busqueda = busquedaInput.value;
        renderizarPlayas();
    }, 150));

    regionSelect.addEventListener("change", () => {
        estadoActual.region = regionSelect.value;
        renderizarPlayas();
    });

    estadoSelect.addEventListener("change", () => {
        estadoActual.estado = estadoSelect.value;
        // Sincronizar chips
        $$(".chip-estado", chipsContainer).forEach(c => {
            c.classList.toggle("activo", c.dataset.estado === estadoActual.estado);
            c.setAttribute("aria-checked", c.dataset.estado === estadoActual.estado);
        });
        renderizarPlayas();
    });

    btnLimpiar.addEventListener("click", () => {
        estadoActual = { region: "todas", estado: "todos", busqueda: "" };
        busquedaInput.value = "";
        regionSelect.value = "todas";
        estadoSelect.value = "todos";
        $$(".chip-estado", chipsContainer).forEach(c => {
            c.classList.toggle("activo", c.dataset.estado === "todos");
            c.setAttribute("aria-checked", c.dataset.estado === "todos");
        });
        renderizarPlayas();
    });

    btnResetVacio.addEventListener("click", () => btnLimpiar.click());

    modalCerrar.addEventListener("click", cerrarModal);
    modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) cerrarModal(); });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modalOverlay.hidden) cerrarModal();
    });

    // Debounce utility
    function debounce(fn, delay) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    // Inicializar
    poblarFiltros();
    poblarResiduos();
    renderizarPlayas();
    actualizarStatsGlobales();

    console.log("[Explorador] Inicializado correctamente");
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initCarrusel();
    initCardsAyuda();
    initAcordeon();
    initFormulario();
    initExplorador();
});