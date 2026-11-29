<?php
/**
 * enviar.php - Procesador del formulario de contacto (endpoint POST)
 * 
 * Flujo PRG (Post-Redirect-Get):
 * 1. Solo acepta POST; GET redirige a contacto.php
 * 2. Recoge y sanitiza campos: trim() + validaciones
 * 3. Valida: nombre, email (filter_var), teléfono (regex 8 dígitos),
 *    tipo_ayuda (in_array contra 6 opciones), motivo (min 20 chars UTF-8),
 *    privacidad (checkbox checked)
 * 4. Si hay errores: reconstruye query string con http_build_query
 *    y redirige a contacto.php?errores=...&valores=...
 * 5. Si éxito: redirige a gracias.php con nombre y tipo_ayuda sanitizados
 *    (urlencode + htmlspecialchars para doble seguridad)
 * 
 * Seguridad:
 * - htmlspecialchars(ENT_QUOTES, 'UTF-8') en salida
 * - filter_var(FILTER_VALIDATE_EMAIL) para email
 * - preg_match para teléfono (solo dígitos)
 * - in_array strict (true) para tipo_ayuda
 * - mb_strlen para conteo UTF-8 correcto
 * 
 * No usa base de datos ni envío de email real (simulado).
 * En producción: aquí iría email/guardado BD + logging.
 */
 
// Solo procesa POST; evita acceso directo por GET
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: contacto.php');
    exit;
}

// Recoger y sanear entrada (trim elimina espacios inicio/fin)
$nombre      = trim($_POST['nombre'] ?? '');
$correo      = trim($_POST['correo'] ?? '');
$telefono    = trim($_POST['telefono'] ?? '');
$tipo_ayuda  = trim($_POST['tipo_ayuda'] ?? '');
$motivo      = trim($_POST['motivo'] ?? '');
$privacidad  = isset($_POST['privacidad']); // checkbox: true si viene checked

$errores = [];

// Validaciones servidor (espejo de validación cliente en JS)
if ($nombre === '') $errores['nombre'] = 'El nombre es obligatorio.';
if ($correo === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) $errores['correo'] = 'Correo inválido.';
if ($telefono === '' || !preg_match('/^\d{8}$/', $telefono)) $errores['telefono'] = 'Teléfono: 8 dígitos numéricos.';
$opciones = ['Voluntariado en playa','Adopción de tramo de playa','Donación de insumos o fondos','Logística y transporte','Educación ambiental en escuelas','Patrocinio corporativo'];
if ($tipo_ayuda === '' || !in_array($tipo_ayuda, $opciones, true)) $errores['tipo_ayuda'] = 'Selecciona una opción válida.';
if ($motivo === '' || mb_strlen($motivo, 'UTF-8') < 20) $errores['motivo'] = 'Mínimo 20 caracteres (actual: '.mb_strlen($motivo, 'UTF-8').').';
if (!$privacidad) $errores['privacidad'] = 'Debes aceptar la política de privacidad.';

// Si hay errores: redirige a contacto.php con query string (PRG pattern)
// http_build_query codifica array errores + valores para repoblar formulario
if ($errores) {
    $qs = http_build_query(['errores' => $errores]) . '&' . http_build_query([
        'nombre' => $nombre, 'correo' => $correo, 'telefono' => $telefono,
        'tipo_ayuda' => $tipo_ayuda, 'motivo' => $motivo
    ]);
    header('Location: contacto.php?' . $qs);
    exit;
}

// Éxito: redirige a gracias.php con datos sanitizados para salida segura
// urlencode + htmlspecialchars(ENT_QUOTES, 'UTF-8') = doble encoding defensivo
header('Location: gracias.php?nombre=' . urlencode(htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8')) . '&tipo_ayuda=' . urlencode(htmlspecialchars($tipo_ayuda, ENT_QUOTES, 'UTF-8')));
exit;