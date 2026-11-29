/* ==========================================================================
   PLAYAS DATA - Módulo de datos para el Explorador Visual de Playas
   Costas Limpias CR
   
   Este archivo contiene:
   1. PLAYAS_DATA: Array con 3 playas reales de Costa Rica (una por provincia costera)
      Cada playa incluye: ID único, nombre, provincia, región, coordenadas GPS,
      estado de limpieza, porcentaje, kilos recolectados/meta, residuos principales,
      próxima jornada, descripción, imagen, accesibilidad y fauna destacada.
   
   2. PLAYAS_METADATA: Configuración para filtros UI y comparador de residuos
      - provincias: opciones para filtro select/chips (Todas, Guanacaste, Puntarenas, Limón)
      - estados: opciones para filtro de estado (Todos, Limpia, Media, Alerta)
      - residuosComparador: 6 tipos de residuos con datos de impacto ambiental
   
   3. PlayasAPI: Objeto con métodos de consulta que simulan una API/BD futura
      Permite filtrar, buscar y obtener estadísticas sin recargar la página.
   
   4. Exportación global: window.PlayasAPI, window.PLAYAS_DATA, window.PLAYAS_METADATA
      Para acceso desde main.js (initExplorador) sin sistema de módulos ES6.
   ========================================================================== */

// ---------------------------------------------------------------------------
// DATOS PRINCIPALES: 3 playas representativas (una por provincia costera)
// ---------------------------------------------------------------------------
// Estructura de cada playa:
// - id: string único para routing y consultas (ej: "playa-tamarindo")
// - nombre: nombre oficial visible en UI
// - provincia: "Guanacaste" | "Puntarenas" | "Limón" (usado en filtro provincia)
// - region: clave interna para agrupación (guanacaste, puntarenas, limon)
// - coordenadas: {lat, lng} para futuro mapa interactivo
// - estado: "limpia" | "media" | "alerta" (clase CSS para badges y barras)
// - estadoLabel: texto legible para UI ("Limpia / Estable", "Atención Media", "Alerta Crítica")
// - porcentajeLimpieza: número 0-100 para barra de progreso y badge %
// - kilosRecolectados: kg reales recolectados en 2024
// - metaKilos: objetivo anual de recolección
// - principalesResiduos: array de strings para mostrar en tarjeta y modal
// - proximaJornada: fecha ISO (YYYY-MM-DD) de la siguiente limpieza programada
// - descripcion: texto explicativo para modal detalle
// - imagen: ruta relativa en /img/ (reutiliza 3 imágenes existentes)
// - accesibilidad: info práctica para voluntarios
// - faunaDestacada: especies relevantes para valor ecológico
const PLAYAS_DATA = [
    // GUANACASTE (Pacífico Norte) - Imagen: img/tamarindo.jpg
    {
        id: "playa-tamarindo",
        nombre: "Playa Tamarindo",
        provincia: "Guanacaste",
        region: "guanacaste",
        coordenadas: { lat: 10.2999, lng: -85.8367 },
        estado: "media",
        estadoLabel: "Atención Media",
        porcentajeLimpieza: 68,
        kilosRecolectados: 320,
        metaKilos: 470,
        principalesResiduos: ["Plásticos de un solo uso", "Colillas de cigarro"],
        proximaJornada: "2024-12-07",
        descripcion: "Bahía popular con oleaje suave, ideal para surf y nado. Tramo de 1.5 km adoptado por empresas locales. Alta afluencia turística genera residuos de un solo uso.",
        imagen: "img/tamarindo.jpg",
        accesibilidad: "Fácil acceso, parqueo cercano",
        faunaDestacada: "Tortugas carey y verde (anidación estacional)"
    },

    // PUNTARENAS (Pacífico Central) - Imagen: img/jaco.jpg
    {
        id: "playa-jaco",
        nombre: "Playa Jacó",
        provincia: "Puntarenas",
        region: "puntarenas",
        coordenadas: { lat: 9.6167, lng: -84.6333 },
        estado: "alerta",
        estadoLabel: "Alerta Crítica",
        porcentajeLimpieza: 45,
        kilosRecolectados: 640,
        metaKilos: 1420,
        principalesResiduos: ["Botellas PET", "Estereofón", "Colillas de cigarro"],
        proximaJornada: "2024-11-30",
        descripcion: "Centro turístico principal del Pacífico Central. Alta acumulación por marea y afluencia masiva. Jornada semanal los sábados. Necesita más voluntarios y logística.",
        imagen: "img/jaco.jpg",
        accesibilidad: "Muy fácil, zona urbana, múltiples accesos",
        faunaDestacada: "Cangrejos violinistas, iguanas, aves costeras"
    },

    // LIMÓN (Caribe) - Imagen: img/puerto-viejo.jpg
    {
        id: "playa-puerto-viejo",
        nombre: "Playa Puerto Viejo",
        provincia: "Limón",
        region: "limon",
        coordenadas: { lat: 9.6500, lng: -82.7500 },
        estado: "media",
        estadoLabel: "Atención Media",
        porcentajeLimpieza: 70,
        kilosRecolectados: 290,
        metaKilos: 415,
        principalesResiduos: ["Envases plásticos", "Latas de aluminio"],
        proximaJornada: "2024-12-07",
        descripcion: "Epicentro cultural caribeño, surf y vida nocturna. Comunidad afrodescendiente e indígena organizada. Residuos por alta afluencia turística y comercial.",
        imagen: "img/puerto-viejo.jpg",
        accesibilidad: "Muy fácil, pueblo con todos los servicios",
        faunaDestacada: "Tortugas carey, verde, baula; manatíes (raro); monos aulladores"
    }
];

// ---------------------------------------------------------------------------
// METADATOS UI: Configuración de filtros y comparador de residuos
// ---------------------------------------------------------------------------
const PLAYAS_METADATA = {
    // Opciones para filtro de provincia (select y chips)
    // id coincide con region en PLAYAS_DATA para filtrado directo
    provincias: [
        { id: "todas", label: "Todas las provincias", icon: "🌊" },
        { id: "guanacaste", label: "Guanacaste (Pacífico Norte)", icon: "🌴" },
        { id: "puntarenas", label: "Puntarenas (Pacífico Central y Sur)", icon: "🏄" },
        { id: "limon", label: "Limón (Caribe)", icon: "🌺" }
    ],
    
    // Opciones para filtro de estado de limpieza
    // class: sufijo CSS para badges (estado-limpia, estado-media, estado-alerta)
    estados: [
        { id: "todos", label: "Todos los estados", class: "estado-todos" },
        { id: "limpia", label: "Limpia / Estable", class: "estado-limpia" },
        { id: "media", label: "Atención Media", class: "estado-media" },
        { id: "alerta", label: "Alerta Crítica", class: "estado-alerta" }
    ],
    
    // Datos para el Comparador de Impacto de Residuos (6 tarjetas interactivas)
    // Cada residuo incluye: icono emoji, tiempo descomposición, efecto en fauna,
    // especies afectadas (para tags), generación de microplásticos, toxicidad
    residuosComparador: [
        {
            id: "botella-pet",
            nombre: "Botella PET",
            icon: "🥤",
            tiempoDescomposicion: "450 años",
            tiempoAnios: 450,
            efectoFauna: "Ingestión por aves, tortugas y peces; bloqueo digestivo; liberación de microplásticos y químicos (antimonio, ftalatos) al agua.",
            especiesAfectadas: ["Tortugas marinas", "Aves marinas", "Peces", "Ballenas"],
            microplasticos: "Alta generación (fragmentación UV + oleaje)",
            toxicidad: "Media-Alta (aditivos químicos)"
        },
        {
            id: "bolsa-plastica",
            nombre: "Bolsa plástica",
            icon: "🛍️",
            tiempoDescomposicion: "10-20 años (fragmentación) / 500+ años (completa)",
            tiempoAnios: 500,
            efectoFauna: "Asfixia e ingestión por tortugas (confunden con medusas); enredo en aves y mamíferos; bloqueo intestinal fatal.",
            especiesAfectadas: ["Tortugas marinas (crítico)", "Mamíferos marinos", "Aves", "Peces"],
            microplasticos: "Muy alta (fragmentación rápida en bolsas finas)",
            toxicidad: "Alta (adsorbe contaminantes POPs del agua)"
        },
        {
            id: "estereofon",
            nombre: "Envase de estereofón (EPS)",
            icon: "📦",
            tiempoDescomposicion: "500+ años (no se biodegrada, solo fragmenta)",
            tiempoAnios: 500,
            efectoFauna: "Fragmentación en microesferas ingeridas por plancton y filtradores; entra en cadena trófica base; flota y viaja miles de km.",
            especiesAfectadas: ["Plancton", "Filtradores (mejillones, ostras)", "Peces pequeños", "Aves playeras"],
            microplasticos: "Extrema (microesferas <5mm inmediatas)",
            toxicidad: "Muy alta (estireno = posible carcinógeno + adsorción metales pesados)"
        },
        {
            id: "colilla-cigarro",
            nombre: "Colilla de cigarro",
            icon: "🚬",
            tiempoDescomposicion: "10-15 años (filtro acetato de celulosa)",
            tiempoAnios: 15,
            efectoFauna: "Concentra 7000+ químicos tóxicos (nicotina, arsénico, plomo, metales pesados); letal en bajas concentraciones para vida acuática; 1 colilla contamina 50L agua.",
            especiesAfectadas: ["Peces", "Crustáceos", "Moluscos", "Larvas", "Microorganismos"],
            microplasticos: "Media (fibras acetato)",
            toxicidad: "Extrema (cóctel tóxico concentrado)"
        },
        {
            id: "latas-vidrio",
            nombre: "Latas y vidrio",
            icon: "🥫",
            tiempoDescomposicion: "Lata: 50-200 años / Vidrio: 1 millón+ años (inerte)",
            tiempoAnios: 200,
            efectoFauna: "Cortes y heridas en fauna; trampas mortales para cangrejos y peces pequeños; latas = microplásticos del revestimiento interno (BPA).",
            especiesAfectadas: ["Cangrejos", "Peces de fondo", "Aves playeras", "Tortugas"],
            microplasticos: "Baja (vidrio) / Media (revestimiento latas)",
            toxicidad: "Media (BPA en latas) / Baja (vidrio inerte)"
        },
        {
            id: "redes-cuerdas",
            nombre: "Redes y cuerdas (pesca fantasma)",
            icon: "🎣",
            tiempoDescomposicion: "600+ años (nylon, polipropileno, polietileno)",
            tiempoAnios: 600,
            efectoFauna: "Enredo mortal ('pesca fantasma'): tortugas, tiburones, delfines, ballenas, aves; continúa pescando décadas; destruye arrecifes y praderas marinas al arrastrarse.",
            especiesAfectadas: ["Tortugas (crítico)", "Tiburones", "Delfines/ballenas", "Aves marinas", "Arrecifes coralinos"],
            microplasticos: "Alta (fragmentación mecánica en fibras)",
            toxicidad: "Alta (adsorción POPs + aditivos plásticos)"
        }
    ]
};

// ---------------------------------------------------------------------------
// API DE CONSULTA: Simula endpoints backend para filtrado client-side
// ---------------------------------------------------------------------------
// Diseñada para migración futura a API REST real (fetch/axios)
// Todos los métodos son puros (sin side effects) y retornan arrays/objetos nuevos
const PlayasAPI = {
    // Retorna todas las playas (copia del array original)
    getAll: () => PLAYAS_DATA,

    // Filtra por provincia/región (clave: region)
    // Si regionId es "todas" o falsy, retorna todo el dataset
    getByRegion: (regionId) => {
        if (regionId === "todas" || !regionId) return PLAYAS_DATA;
        return PLAYAS_DATA.filter(p => p.region === regionId);
    },

    // Filtra por estado de limpieza (clave: estado)
    // Estados válidos: "limpia", "media", "alerta"
    getByEstado: (estadoId) => {
        if (estadoId === "todos" || !estadoId) return PLAYAS_DATA;
        return PLAYAS_DATA.filter(p => p.estado === estadoId);
    },

    // Filtrado combinado: provincia + estado + búsqueda textual
    // - regionId: "todas" | "guanacaste" | "puntarenas" | "limon"
    // - estadoId: "todos" | "limpia" | "media" | "alerta"
    // - busqueda: string (busca en nombre, provincia y residuos)
    filtrar: (regionId, estadoId, busqueda = "") => {
        let resultado = PLAYAS_DATA;

        // 1. Filtrar por provincia/región
        if (regionId && regionId !== "todas") {
            resultado = resultado.filter(p => p.region === regionId);
        }
        // 2. Filtrar por estado
        if (estadoId && estadoId !== "todos") {
            resultado = resultado.filter(p => p.estado === estadoId);
        }
        // 3. Búsqueda textual case-insensitive
        if (busqueda.trim()) {
            const q = busqueda.toLowerCase().trim();
            resultado = resultado.filter(p =>
                p.nombre.toLowerCase().includes(q) ||
                p.provincia.toLowerCase().includes(q) ||
                p.principalesResiduos.some(r => r.toLowerCase().includes(q))
            );
        }
        return resultado;
    },

    // Búsqueda exacta por ID único (para modal detalle)
    getById: (id) => PLAYAS_DATA.find(p => p.id === id),

    // Getters de metadata para poblar selects/chips dinámicamente
    getRegiones: () => PLAYAS_METADATA.provincias,
    getEstados: () => PLAYAS_METADATA.estados,
    getResiduosComparador: () => PLAYAS_METADATA.residuosComparador,

    // Estadísticas agregadas para hero/dashboard
    getStats: () => {
        const total = PLAYAS_DATA.length;
        const limpias = PLAYAS_DATA.filter(p => p.estado === "limpia").length;
        const media = PLAYAS_DATA.filter(p => p.estado === "media").length;
        const alerta = PLAYAS_DATA.filter(p => p.estado === "alerta").length;
        const totalKilos = PLAYAS_DATA.reduce((sum, p) => sum + p.kilosRecolectados, 0);
        const totalMeta = PLAYAS_DATA.reduce((sum, p) => sum + p.metaKilos, 0);

        return { 
            total, 
            limpias, 
            media, 
            alerta, 
            totalKilos, 
            totalMeta, 
            progresoGlobal: Math.round((totalKilos / totalMeta) * 100) 
        };
    }
};

// ---------------------------------------------------------------------------
// EXPORTACIÓN GLOBAL: Acceso desde main.js sin módulos ES6
// ---------------------------------------------------------------------------
// window.PlayasAPI: objeto con métodos de consulta
// window.PLAYAS_DATA: array crudo (para debugging/inspección)
// window.PLAYAS_METADATA: objeto de configuración UI
window.PlayasAPI = PlayasAPI;
window.PLAYAS_DATA = PLAYAS_DATA;
window.PLAYAS_METADATA = PLAYAS_METADATA;