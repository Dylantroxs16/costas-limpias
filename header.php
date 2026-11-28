<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($tituloPagina ?? 'Costas Limpias CR') ?></title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>
    <header class="header">
        <a href="index.php" class="logo">Costas Limpias CR</a>
        <button class="hamburguesa" id="btnMenu" aria-label="Abrir menú">
            <span></span><span></span><span></span>
        </button>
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