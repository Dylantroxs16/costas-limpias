<?php
/**
 * footer.php - Pie de página común de todas las páginas del sitio
 * 
 * Incluye:
 * - Información de la organización (footer-info)
 * - Navegación secundaria con enlaces a todas las secciones (footer-links)
 * - Enlaces a redes sociales con target="_blank" y rel="noopener" (redes)
 * - Copyright dinámico con año actual via PHP date('Y')
 * - Carga del JavaScript unificado (js/app.js) al final del body
 * 
 * Uso: <?php include "footer.php"; ?> al final de cada página PHP, antes de cerrar </body>
 */
?>
<footer class="footer">
    <!-- Información institucional -->
    <div class="footer-info">
        <p><strong>Costas Limpias CR</strong></p>
        <p>Organización dedicada a la limpieza y conservación de playas en Costa Rica</p>
        <p>Presencia en: Puntarenas / Guanacaste / Limón</p>
    </div>
    
    <!-- Navegación secundaria (mirror del menú principal) -->
    <nav class="footer-links">
        <ul>
            <li><a href="index.php">Inicio</a></li>
            <li><a href="explorador.php">Explorador</a></li>
            <li><a href="nosotros.php">Nosotros</a></li>
            <li><a href="servicios.php">Servicios</a></li>
            <li><a href="contacto.php">Contacto</a></li>
        </ul>
    </nav>
    
    <!-- Redes sociales - enlaces externos con seguridad -->
    <div class="redes">
        <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a>
        <a href="https://twitter.com" target="_blank" rel="noopener">Twitter</a>
        <a href="https://youtube.com" target="_blank" rel="noopener">YouTube</a>
    </div>
    
    <!-- Copyright con año dinámico -->
    <p class="copyright">&copy; <?= date('Y') ?> Costas Limpias CR. Todos los derechos reservados.</p>
</footer>
<!-- JS principal unificado: cargado al final para no bloquear renderizado -->
<script src="js/app.js"></script>
</body>
</html>