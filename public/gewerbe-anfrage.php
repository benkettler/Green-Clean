<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

function clean($v) {
    return htmlspecialchars(trim($v ?? ''));
}

$unternehmen     = clean($_POST['unternehmen'] ?? '');
$ansprechpartner = clean($_POST['ansprechpartner'] ?? '');
$telefon         = clean($_POST['telefon'] ?? '');
$email           = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$objektstandort  = clean($_POST['objektstandort'] ?? '');
$objektart       = clean($_POST['objektart'] ?? '');
$leistungenArr   = $_POST['leistungen'] ?? [];
$weitereInfos    = clean($_POST['weitereInfos'] ?? '');

if (!$unternehmen || !$ansprechpartner || !$telefon || !$email || !$objektstandort || empty($leistungenArr)) {
    http_response_code(400);
    echo json_encode(['error' => 'Pflichtfelder fehlen']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Ungültige E-Mail-Adresse']);
    exit;
}

$objektartLabels = [
    'hausverwaltung'      => 'Hausverwaltung / WEG',
    'gewerbe'             => 'Gewerbeimmobilie',
    'einzelhandel'        => 'Einzelhandel',
    'soziale-einrichtung' => 'Soziale Einrichtung',
    'sonstiges'           => 'Sonstiges',
];
$objektartLabel  = $objektartLabels[$objektart] ?? ($objektart ?: '(keine Angabe)');
$leistungenLabel = implode(', ', array_map('htmlspecialchars', (array) $leistungenArr));

$to      = 'info@greenundclean.com';
$subject = "=?UTF-8?B?" . base64_encode("Neue Gewerbe-Anfrage – $unternehmen") . "?=";

$bodyLines = [
    'Neue Anfrage von Gewerbe/Hausverwaltung über greenundclean.com',
    '',
    "Unternehmen/Hausverwaltung: $unternehmen",
    "Ansprechpartner: $ansprechpartner",
    "Telefon: $telefon",
    "E-Mail: $email",
    "Objektstandort: $objektstandort",
    "Objektart: $objektartLabel",
    "Gewünschte Leistungen: $leistungenLabel",
    '',
    'Weitere Informationen:',
    $weitereInfos ?: '(keine)',
];
$body = implode("\n", $bodyLines);

$headers  = "From: noreply@greenundclean.com\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Fehler beim Senden der E-Mail.']);
}
