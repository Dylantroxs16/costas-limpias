/* ==========================================================================
   PLAYAS DATA - Datos de playas de Costa Rica para Explorador Visual
   12 playas reales con datos exactos solicitados
   ========================================================================== */

const PLAYAS_DATA = [
    // GUANACASTE (Pacífico Norte)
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

    // PUNTARENAS (Pacífico Central)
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

    // LIMÓN (Caribe)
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

// Metadatos para filtros y estadísticas
const PLAYAS_METADATA = {
    provincias: [
        { id: "todas", label: "Todas las provincias", icon: "🌊" },
        { id: "guanacaste", label: "Guanacaste (Pacífico Norte)", icon: "🌴" },
        { id: "puntarenas", label: "Puntarenas (Pacífico Central y Sur)", icon: "🏄" },
        { id: "limon", label: "Limón (Caribe)", icon: "🌺" }
    ],
    estados: [
        { id: "todos", label: "Todos los estados", class: "estado-todos" },
        { id: "limpia", label: "Limpia / Estable", class: "estado-limpia" },
        { id: "media", label: "Atención Media", class: "estado-media" },
        { id: "alerta", label: "Alerta Crítica", class: "estado-alerta" }
    ],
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

// Funciones de utilidad para consultas (simulan futura API/BD)
const PlayasAPI = {
    // Obtener todas las playas
    getAll: () => PLAYAS_DATA,

    // Filtrar por provincia/región
    getByRegion: (regionId) => {
        if (regionId === "todas" || !regionId) return PLAYAS_DATA;
        return PLAYAS_DATA.filter(p => p.region === regionId);
    },

    // Filtrar por estado
    getByEstado: (estadoId) => {
        if (estadoId === "todos" || !estadoId) return PLAYAS_DATA;
        return PLAYAS_DATA.filter(p => p.estado === estadoId);
    },

    // Filtrar combinado
    filtrar: (regionId, estadoId, busqueda = "") => {
        let resultado = PLAYAS_DATA;

        if (regionId && regionId !== "todas") {
            resultado = resultado.filter(p => p.region === regionId);
        }
        if (estadoId && estadoId !== "todos") {
            resultado = resultado.filter(p => p.estado === estadoId);
        }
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

    // Obtener playa por ID
    getById: (id) => PLAYAS_DATA.find(p => p.id === id),

    // Obtener metadata
    getRegiones: () => PLAYAS_METADATA.provincias,
    getEstados: () => PLAYAS_METADATA.estados,
    getResiduosComparador: () => PLAYAS_METADATA.residuosComparador,

    // Estadísticas globales
    getStats: () => {
        const total = PLAYAS_DATA.length;
        const limpias = PLAYAS_DATA.filter(p => p.estado === "limpia").length;
        const media = PLAYAS_DATA.filter(p => p.estado === "media").length;
        const alerta = PLAYAS_DATA.filter(p => p.estado === "alerta").length;
        const totalKilos = PLAYAS_DATA.reduce((sum, p) => sum + p.kilosRecolectados, 0);
        const totalMeta = PLAYAS_DATA.reduce((sum, p) => sum + p.metaKilos, 0);

        return { total, limpias, media, alerta, totalKilos, totalMeta, progresoGlobal: Math.round((totalKilos / totalMeta) * 100) };
    }
};

// Exportar para uso global (window) y módulos
window.PlayasAPI = PlayasAPI;
window.PLAYAS_DATA = PLAYAS_DATA;
window.PLAYAS_METADATA = PLAYAS_METADATA;