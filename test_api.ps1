# Script de test de l'API - Simule des donnees du capteur ESP32

Write-Host "Test de l'API Plante Connectee" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:8000"

# Verifier que le serveur est actif
Write-Host "[1] Verification du serveur..." -ForegroundColor Yellow
try {
    $status = Invoke-WebRequest -Uri "$baseUrl/api/status" -Method GET -UseBasicParsing -TimeoutSec 5
    Write-Host "   OK Serveur actif!" -ForegroundColor Green
}
catch {
    Write-Host "   ERREUR Serveur non accessible. Lance d'abord start_server.ps1" -ForegroundColor Red
    Read-Host "Appuie sur Entree pour quitter"
    exit
}

Write-Host ""
Write-Host "[2] Envoi de mesures simulees..." -ForegroundColor Yellow

# Simuler une série de mesures (sol qui se dessèche progressivement)
$measurements = @(
    @{percent=75; desc="Sol très humide (après arrosage)"},
    @{percent=68; desc="Sol humide"},
    @{percent=55; desc="Sol moyennement humide"},
    @{percent=42; desc="Sol légèrement humide"},
    @{percent=35; desc="Sol au seuil limite"},
    @{percent=28; desc="Sol sec - Alerte!"},
    @{percent=22; desc="Sol très sec - Arrosage urgent!"},
    @{percent=45; desc="Sol humide (après arrosage)"},
    @{percent=70; desc="Sol bien hydraté"}
)

foreach ($measure in $measurements) {
    $rawValue = 3000 - ($measure.percent * 20)  # Simulation valeur brute
    $body = @{
        percent = $measure.percent
        raw_value = $rawValue
    } | ConvertTo-Json
    
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl/api/measure" -Method POST -ContentType "application/json" -Body $body -UseBasicParsing
        Write-Host ("   [{0}%] {1}" -f $measure.percent, $measure.desc) -ForegroundColor $(if ($measure.percent -lt 35) { "Red" } else { "Green" })
        Start-Sleep -Milliseconds 800
    }
    catch {
        Write-Host "   ERREUR lors de l'envoi" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "[3] Recuperation du statut actuel..." -ForegroundColor Yellow
try {
    $statusResponse = Invoke-WebRequest -Uri "$baseUrl/api/status" -Method GET -UseBasicParsing
    $statusData = $statusResponse.Content | ConvertFrom-Json
    
    Write-Host "   Humidite actuelle: $($statusData.current_humidity)%" -ForegroundColor Cyan
    Write-Host "   Seuil d'alerte: $($statusData.threshold)%" -ForegroundColor Cyan
    Write-Host "   Etat: $(if ($statusData.alert) { 'ALERTE - Sol sec' } else { 'OK - Sol humide' })" -ForegroundColor $(if ($statusData.alert) { "Red" } else { "Green" })
    Write-Host "   Total mesures: $($statusData.total_measurements)" -ForegroundColor Cyan
}
catch {
    Write-Host "   ERREUR lors de la recuperation du statut" -ForegroundColor Red
}

Write-Host ""
Write-Host "[4] Modification du seuil d'alerte..." -ForegroundColor Yellow
$newThreshold = 40
$thresholdBody = @{ threshold = $newThreshold } | ConvertTo-Json

try {
    $thresholdResponse = Invoke-WebRequest -Uri "$baseUrl/api/threshold" -Method PUT -ContentType "application/json" -Body $thresholdBody -UseBasicParsing
    Write-Host "   OK Seuil mis a jour a $newThreshold%" -ForegroundColor Green
}
catch {
    Write-Host "   ERREUR lors de la mise a jour du seuil" -ForegroundColor Red
}

Write-Host ""
Write-Host "[5] Recuperation de l'historique..." -ForegroundColor Yellow
try {
    $historyResponse = Invoke-WebRequest -Uri "$baseUrl/api/measurements?limit=5" -Method GET -UseBasicParsing
    $historyData = $historyResponse.Content | ConvertFrom-Json
    
    Write-Host "   Dernieres mesures:" -ForegroundColor Cyan
    foreach ($m in $historyData.data) {
        $time = ([DateTime]$m.timestamp).ToString("HH:mm:ss")
        Write-Host ("   - {0} - {1}% {2}" -f $time, $m.percent, $(if ($m.alert) { "[ALERTE]" } else { "[OK]" }))
    }
}
catch {
    Write-Host "   ERREUR lors de la recuperation de l'historique" -ForegroundColor Red
}

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "Tests termines!" -ForegroundColor Green
Write-Host ""
Write-Host "Ouvre ton navigateur sur: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""

Read-Host "Appuie sur Entree pour quitter"
