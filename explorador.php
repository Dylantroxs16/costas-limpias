<?php
/**
 * explorador.php - Página principal del Explorador Visual de Playas
 * Costas Limpias CR
 * 
 * Estructura de la página:
 * 1. Hero con título y 4 estadísticas globales animadas (playas, kg, %, alertas)
 * 2. Panel de filtros: buscador textual + select provincia + select estado + chips estado
 * 3. Grid responsive de tarjetas de playas (renderizado por JS)
 * 4. Comparador de Impacto de Residuos: chips laterales + panel detalle + barra global
 * 5. CTA final con enlaces a contacto.php
 * 6. Modal accesible para detalle de playa (inyección JS)
 * 
 * Dependencias JS (orden importante):
 * - js/playas-data.js: define window.PlayasAPI, window.PLAYAS_DATA, window.PLAYAS_METADATA
 * - js/main.js: contiene initExplorador() que inicializa toda la interactividad
 * 
 * Accesibilidad: aria-live en contadores, role="list"/"listitem" en grid,
 * aria-modal en modal, focus trap, navegación teclado en chips.
 */
$tituloPagina = 'Explorador de Playas - Costas Limpias CR';
include "header.php";
?>
<main>
    <!-- ============================================================
         HERO EXPLORADOR
         Sección full-width con gradiente de marca, título y 4 KPIs animados
         Las estadísticas se actualizan via JS (initExplorador > actualizarStatsGlobales)
         usando PlayasAPI.getStats() al cargar la página.
         ============================================================ -->
    <section class="portada explorador-hero" style="margin: 0; padding-left: 0; padding-right: 0; min-height: 50vh; display: flex; align-items: center; justify-content: center;">
        <div class="contenedor" style="text-align: center; max-width: 900px;">
            <h1>Explorador Visual de Playas</h1>
            <p>Descubre el estado de limpieza de playas del Pacífico y Caribe de Costa Rica. Filtra, compara y únete a la próxima jornada.</p>
            
            <!-- Estadísticas globales rápidas - Contadores animados 0→valor real -->
            <!-- aria-live="polite" anuncia cambios a lectores de pantalla -->
            <div class="explorador-stats" aria-live="polite" role="status">
                <div class="stat-item">
                    <span class="stat-number" id="stat-total-playas">0</span>
                    <span class="stat-label">Playas monitoreadas</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" id="stat-kilos-total">0</span>
                    <span class="stat-label">Kg recolectados (2024)</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" id="stat-progreso-global">0%</span>
                    <span class="stat-label">Progreso global de metas</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number" id="stat-alertas">0</span>
                    <span class="stat-label">Playas en alerta crítica</span>
                </div>
            </div>
        </div>
    </section>

    <!-- ============================================================
         PANEL DE FILTROS Y BUSCADOR
         Controles para filtrar el grid de playas sin recargar página.
         Todos los inputs tienen label accesible (visually-hidden si solo icono).
         El filtrado se hace en cliente via PlayasAPI.filtrar() en main.js.
         ============================================================ -->
    <section class="contenedor" style="padding-top: 2rem; padding-bottom: 1rem;">
        <div class="explorador-filtros" role="search" aria-label="Filtros de playas">
            <!-- Buscador textual instantáneo (debounce 150ms) -->
            <!-- Busca en: nombre playa, provincia, residuos principales -->
            <div class="filtro-grupo filtro-busqueda">
                <label for="busqueda-playa" class="visually-hidden">Buscar playa por nombre</label>
                <div class="input-con-icono">
                    <!-- SVG lupa decorativo (aria-hidden) -->
                    <svg class="icono-busqueda" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <input type="search" id="busqueda-playa" placeholder="Buscar playa, provincia o residuo..." aria-describedby="busqueda-ayuda" autocomplete="off">
                </div>
                <span id="busqueda-ayuda" class="ayuda">Escribe para filtrar instantáneamente</span>
            </div>

            <!-- Select Provincia/Región - Opciones poblaron via JS (PlayasAPI.getRegiones) -->
            <!-- value coincide con playa.region: "todas" | "guanacaste" | "puntarenas" | "limon" -->
            <div class="filtro-grupo">
                <label for="filtro-region" class="visually-hidden">Filtrar por provincia</label>
                <select id="filtro-region" aria-describedby="region-ayuda">
                    <!-- Opciones se llenan via JS en poblarFiltros() -->
                </select>
                <span id="region-ayuda" class="ayuda">Provincia costera de Costa Rica</span>
            </div>

            <!-- Select Estado de Limpieza - Opciones via JS (PlayasAPI.getEstados) -->
            <!-- value: "todos" | "limpia" | "media" | "alerta" -->
            <div class="filtro-grupo">
                <label for="filtro-estado" class="visually-hidden">Filtrar por estado de limpieza</label>
                <select id="filtro-estado" aria-describedby="estado-ayuda">
                    <!-- Opciones se llenan via JS en poblarFiltros() -->
                </select>
                <span id="estado-ayuda" class="ayuda">Estado actual de limpieza</span>
            </div>

            <!-- Chips de Estado (filtro visual alternativo, sincronizado con select) -->
            <!-- role="group" + aria-label para accesibilidad -->
            <!-- Generados via JS en poblarFiltros(), uno por estado + "Todos" -->
            <div class="filtro-grupo filtro-chips" role="group" aria-label="Filtro rápido por estado">
                <!-- Chips se generan via JS -->
            </div>

            <!-- Contador de resultados + botón limpiar filtros -->
            <!-- aria-live="polite" anuncia cambios de cantidad -->
            <div class="resultados-contador" aria-live="polite" id="resultados-contador">
                <span class="contador-texto">Cargando playas...</span>
                <!-- Botón oculto hasta que hay filtros activos -->
                <button type="button" class="boton boton-outline boton-limpiar" id="btn-limpiar-filtros" style="display:none;" aria-label="Limpiar todos los filtros">Limpiar filtros</button>
            </div>
        </div>
    </section>

    <!-- ============================================================
         GRID DE TARJETAS DE PLAYAS
         Contenedor flex/grid responsive (1/2/3/4 columnas según breakpoint).
         Tarjetas renderizadas 100% por JS (renderizarPlayas()).
         Cada tarjeta: imagen, badge estado, nombre, provincia, último reporte,
         barra de progreso % limpieza + kg/meta.
         Click/Enter → abre modal detalle (abrirModalPlaya).
         ============================================================ -->
    <section class="contenedor" style="padding-bottom: 3rem;" aria-labelledby="playas-titulo">
        <h2 id="playas-titulo" class="visually-hidden">Playas de Costa Rica</h2>
        
        <!-- Grid principal - role="list" para semántica de lista accesible -->
        <div class="playas-grid" id="playas-grid" role="list" aria-label="Lista de playas">
            <!-- Tarjetas se renderizan via JS como role="listitem" -->
        </div>

        <!-- Estado vacío: muestra cuando filtros no coinciden con ninguna playa -->
        <!-- hidden por defecto, se muestra via JS si playas.length === 0 -->
        <div class="estado-vacio" id="estado-vacio" hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M8 8l6 6"/></svg>
            <h3>No se encontraron playas</h3>
            <p>Intenta ajustar los filtros o la búsqueda</p>
            <button type="button" class="boton boton-primario" id="btn-reset-filtros">Restablecer filtros</button>
        </div>
    </section>

    <!-- ============================================================
         COMPARADOR DE IMPACTO DE RESIDUOS
         Componente interactivo: lista de chips (radio group) a la izquierda,
         panel de detalle a la derecha (desktop) / abajo (mobile).
         Datos de PlayasAPI.getResiduosComparador() (6 residuos).
         Al click/teclado en chip → renderizarComparador(residuo) actualiza panel.
         Panel incluye: efecto fauna, especies (tags), microplásticos, toxicidad (badge animado).
         Barra de progreso global decorativa al final.
         ============================================================ -->
    <section class="seccion-arena comparador-section" style="padding: 4rem 0; margin: 3rem auto 0;" aria-labelledby="comparador-titulo">
        <div class="contenedor">
            <header class="comparador-header">
                <h2 id="comparador-titulo">Comparador de Impacto de Residuos Costeros</h2>
                <p>Elige un tipo de residuo común en nuestras playas y descubre su tiempo de descomposición y efecto real en la fauna marina.</p>
            </header>

            <div class="comparador-wrapper">
                <!-- Selector lateral: chips navegables con ArrowUp/Down/Left/Right -->
                <!-- role="radiogroup" + aria-checked en cada chip -->
                <aside class="comparador-selector" aria-label="Seleccionar tipo de residuo">
                    <div class="residuos-chips" id="residuos-chips" role="radiogroup" aria-label="Tipos de residuos costeros">
                        <!-- Chips se generan via JS en poblarResiduos() -->
                    </div>
                </aside>

                <!-- Panel detalle: aria-live="polite" anuncia cambios de contenido -->
                <article class="comparador-detalle" id="comparador-detalle" aria-live="polite">
                    <!-- Contenido se renderiza via JS en renderizarComparador() -->
                </article>
            </div>

            <!-- Barra de progreso global decorativa (animación CSS) -->
            <!-- aria-hidden="true" = solo visual, no semántico -->
            <div class="comparador-progreso-global" aria-hidden="true">
                <div class="progreso-barra" id="progreso-barra-global">
                    <div class="progreso-fill" id="progreso-fill-global"></div>
                </div>
                <p class="progreso-texto">Impacto acumulado estimado de residuos en costas de CR</p>
            </div>
        </div>
    </section>

    <!-- ============================================================
         CTA FINAL - Llamada a la acción
         Dos botones que llevan a contacto.php con parámetros pre-seleccionados
         ============================================================ -->
    <section class="contenedor" style="padding: 3rem 0; text-align: center;">
        <h2>¿Encontraste una playa que necesita ayuda?</h2>
        <p style="max-width: 600px; margin: 0 auto 2rem;">Inscríbete en la próxima jornada de limpieza o reporta una playa que no está en nuestro radar.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="contacto.php" class="boton boton-primario">Quiero ser voluntario</a>
            <a href="contacto.php?tipo_ayuda=Adopci%C3%B3n%20de%20tramo%20de%20playa" class="boton boton-secundario">Adoptar un tramo</a>
        </div>
    </section>
</main>

<!-- ============================================================
     MODAL DE DETALLE DE PLAYA (accesible)
     - role="dialog" + aria-modal="true" + aria-labelledby
     - hidden por defecto, se muestra quitando attribute hidden
     - Focus trap: Tab cicla dentro del modal, Escape cierra
     - Click en overlay (fondo) cierra modal
     - Contenido inyectado via JS en abrirModalPlaya(playaId)
     ============================================================ -->
<div class="modal-overlay" id="modal-playa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" hidden>
    <div class="modal-contenedor" role="document">
        <button type="button" class="modal-cerrar" id="modal-cerrar" aria-label="Cerrar detalle de playa">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <div class="modal-contenido" id="modal-contenido">
            <!-- Contenido se inyecta via JS: imagen, título, meta, descripción,
                 barra progreso, residuos, accesibilidad/fauna, botones acción -->
        </div>
    </div>
</div>

<?php include "footer.php"; ?>

<!-- ============================================================
     CARGA DE SCRIPTS
     Orden crítico:
     1. js/playas-data.js → define window.PlayasAPI ANTES de initExplorador
     2. js/main.js (cargado en footer.php) → contiene initExplorador()
     3. Inline script → llama initExplorador() en DOMContentLoaded
     ============================================================ -->
<script src="js/playas-data.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    if (typeof initExplorador === 'function') initExplorador();
});
</script>