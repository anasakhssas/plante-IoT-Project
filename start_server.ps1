# Script PowerShell pour démarrer le serveur Plante Connectée

Write-Host "================================================" -ForegroundColor Green
Write-Host " 🌱 Démarrage du serveur Plante Connectée" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""

# Changer vers le dossier du projet
Set-Location -Path $PSScriptRoot

# Vérifier les dépendances
Write-Host "[1/2] Vérification des dépendances..." -ForegroundColor Yellow
$fastapi = pip show fastapi 2>$null
if (-not $fastapi) {
    Write-Host "Installation des dépendances..." -ForegroundColor Yellow
    pip install -r requirements.txt
}

# Obtenir l'adresse IP locale
$ip = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "Wi-Fi*","Ethernet*" | 
       Where-Object {$_.IPAddress -notmatch '^169\.'} | 
       Select-Object -First 1).IPAddress

Write-Host ""
Write-Host "[2/2] Lancement du serveur..." -ForegroundColor Yellow
Write-Host ""
Write-Host "✅ Pour accéder à l'interface:" -ForegroundColor Cyan
Write-Host "   - Local:  http://localhost:8000" -ForegroundColor White
if ($ip) {
    Write-Host "   - Réseau: http://${ip}:8000" -ForegroundColor White
}
Write-Host ""
Write-Host "⚠️  Configuration ESP32:" -ForegroundColor Magenta
if ($ip) {
    Write-Host "   Utilise cette URL dans ton code Arduino:" -ForegroundColor White
    Write-Host "   const char* serverURL = `"http://${ip}:8000/api/measure`";" -ForegroundColor Green
}
Write-Host ""
Write-Host "🛑 Appuie sur Ctrl+C pour arrêter le serveur" -ForegroundColor Yellow
Write-Host "================================================" -ForegroundColor Green
Write-Host ""

# Lancer le serveur
try {
    uvicorn app:app --host 0.0.0.0 --port 8000 --reload
}
catch {
    Write-Host "❌ Erreur lors du démarrage du serveur: $_" -ForegroundColor Red
    Read-Host "Appuie sur Entrée pour quitter"
}
