<?php
$tituloPagina = 'Explorador de Playas - Costas Limpias CR';
include "header.php";
?>
<main>
    <!-- HERO EXPLORADOR -->
    <section class="portada explorador-hero" style="margin: 0; padding-left: 0; padding-right: 0; min-height: 50vh; display: flex; align-items: center; justify-content: center;">
        <div class="contenedor" style="text-align: center; max-width: 900px;">
            <h1>Explorador Visual de Playas</h1>
            <p>Descubre el estado de limpieza de playas del Pacífico y Caribe de Costa Rica. Filtra, compara y únete a la próxima jornada.</p>
            
            <!-- Estadísticas globales rápidas -->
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

    <!-- PANEL DE FILTROS Y BUSCADOR -->
    <section class="contenedor" style="padding-top: 2rem; padding-bottom: 1rem;">
        <div class="explorador-filtros" role="search" aria-label="Filtros de playas">
            <!-- Buscador -->
            <div class="filtro-grupo filtro-busqueda">
                <label for="busqueda-playa" class="visually-hidden">Buscar playa por nombre</label>
                <div class="input-con-icono">
                    <svg class="icono-busqueda" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <input type="search" id="busqueda-playa" placeholder="Buscar playa, provincia o residuo..." aria-describedby="busqueda-ayuda" autocomplete="off">
                </div>
                <span id="busqueda-ayuda" class="ayuda">Escribe para filtrar instantáneamente</span>
            </div>

            <!-- Filtro Provincia -->
            <div class="filtro-grupo">
                <label for="filtro-region" class="visually-hidden">Filtrar por provincia</label>
                <select id="filtro-region" aria-describedby="region-ayuda">
                    <!-- Opciones se llenan via JS -->
                </select>
                <span id="region-ayuda" class="ayuda">Provincia costera de Costa Rica</span>
            </div>

            <!-- Filtro Estado -->
            <div class="filtro-grupo">
                <label for="filtro-estado" class="visually-hidden">Filtrar por estado de limpieza</label>
                <select id="filtro-estado" aria-describedby="estado-ayuda">
                    <!-- Opciones se llenan via JS -->
                </select>
                <span id="estado-ayuda" class="ayuda">Estado actual de limpieza</span>
            </div>

            <!-- Chips de estado (alternativa visual) -->
            <div class="filtro-grupo filtro-chips" role="group" aria-label="Filtro rápido por estado">
                <!-- Chips se generan via JS -->
            </div>

            <!-- Contador de resultados -->
            <div class="resultados-contador" aria-live="polite" id="resultados-contador">
                <span class="contador-texto">Cargando playas...</span>
                <button type="button" class="boton boton-outline boton-limpiar" id="btn-limpiar-filtros" style="display:none;" aria-label="Limpiar todos los filtros">Limpiar filtros</button>
            </div>
        </div>
    </section>

    <!-- GRID DE TARJETAS DE PLAYAS -->
    <section class="contenedor" style="padding-bottom: 3rem;" aria-labelledby="playas-titulo">
        <h2 id="playas-titulo" class="visually-hidden">Playas de Costa Rica</h2>
        
        <div class="playas-grid" id="playas-grid" role="list" aria-label="Lista de playas">
            <!-- Tarjetas se renderizan via JS -->
        </div>

        <!-- Estado vacío -->
        <div class="estado-vacio" id="estado-vacio" hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M8 8l6 6"/></svg>
            <h3>No se encontraron playas</h3>
            <p>Intenta ajustar los filtros o la búsqueda</p>
            <button type="button" class="boton boton-primario" id="btn-reset-filtros">Restablecer filtros</button>
        </div>
    </section>

    <!-- COMPARADOR DE IMPACTO DE RESIDUOS -->
    <section class="seccion-arena comparador-section" style="padding: 4rem 0; margin: 3rem auto 0;" aria-labelledby="comparador-titulo">
        <div class="contenedor">
            <header class="comparador-header">
                <h2 id="comparador-titulo">Comparador de Impacto de Residuos Costeros</h2>
                <p>Elige un tipo de residuo común en nuestras playas y descubre su tiempo de descomposición y efecto real en la fauna marina.</p>
            </header>

            <div class="comparador-wrapper">
                <!-- Selector de residuos (lado izquierdo en desktop) -->
                <aside class="comparador-selector" aria-label="Seleccionar tipo de residuo">
                    <div class="residuos-chips" id="residuos-chips" role="radiogroup" aria-label="Tipos de residuos costeros">
                        <!-- Chips se generan via JS -->
                    </div>
                </aside>

                <!-- Panel de detalle (lado derecho en desktop) -->
                <article class="comparador-detalle" id="comparador-detalle" aria-live="polite">
                    <!-- Contenido se renderiza via JS -->
                </article>
            </div>

            <!-- Barra de progreso animada global -->
            <div class="comparador-progreso-global" aria-hidden="true">
                <div class="progreso-barra" id="progreso-barra-global">
                    <div class="progreso-fill" id="progreso-fill-global"></div>
                </div>
                <p class="progreso-texto">Impacto acumulado estimado de residuos en costas de CR</p>
            </div>
        </div>
    </section>

    <!-- CTA FINAL -->
    <section class="contenedor" style="padding: 3rem 0; text-align: center;">
        <h2>¿Encontraste una playa que necesita ayuda?</h2>
        <p style="max-width: 600px; margin: 0 auto 2rem;">Inscríbete en la próxima jornada de limpieza o reporta una playa que no está en nuestro radar.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="contacto.php" class="boton boton-primario">Quiero ser voluntario</a>
            <a href="contacto.php?tipo_ayuda=Adopci%C3%B3n%20de%20tramo%20de%20playa" class="boton boton-secundario">Adoptar un tramo</a>
        </div>
    </section>
</main>

<!-- MODAL DE DETALLE DE PLAYA -->
<div class="modal-overlay" id="modal-playa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" hidden>
    <div class="modal-contenedor" role="document">
        <button type="button" class="modal-cerrar" id="modal-cerrar" aria-label="Cerrar detalle de playa">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <div class="modal-contenido" id="modal-contenido">
            <!-- Contenido se inyecta via JS -->
        </div>
    </div>
</div>

<?php include "footer.php"; ?>

<!-- Cargar datos y módulo explorador -->
<script src="js/playas-data.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    if (typeof initExplorador === 'function') initExplorador();
});
</script>