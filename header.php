<?php
/**
 * header.php - Cabecera común de todas las páginas del sitio
 * 
 * Incluye:
 * - Doctype, meta tags básicos (charset, viewport)
 * - Título dinámico via variable $tituloPagina (con fallback)
 * - Enlace al CSS principal (css/estilos.css)
 * - Header visual con logo, botón hamburguesa (mobile) y navegación principal
 * 
 * Uso: include "header.php"; al inicio de cada página PHP.
 * Requiere que $tituloPagina esté definido antes del include.
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Título dinámico: usa $tituloPagina si existe, sino 'Costas Limpias CR' -->
    <title><?= htmlspecialchars($tituloPagina ?? 'Costas Limpias CR') ?></title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>
    <!-- Header semántico con landmark role="banner" implícito -->
    <header class="header">
        <!-- Logo: enlace a home, texto accesible -->
        <a href="index.php" class="logo">Costas Limpias CR</a>
        
        <!-- Botón hamburguesa para menú mobile (aria-label para lectores de pantalla) -->
        <button class="hamburguesa" id="btnMenu" aria-label="Abrir menú">
            <span></span><span></span><span></span>
        </button>
        
        <!-- Navegación principal - menú de secciones del sitio -->
        <nav class="menu">
            <ul>
                <li><a href="index.php">Inicio</a></li>
                <li><a href="explorador.php">Explorador</a></li>
                <li><a href="nosotros.php">Nosotros</a></li>
                <li><a href="servicios.php">Servicios</a></li>
                <li><a href="contacto.php" class="cta">Quiero ayudar</a></li>
            </ul>
        </nav>
    </header>