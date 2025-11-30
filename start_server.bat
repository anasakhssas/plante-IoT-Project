@echo off
echo ================================================
echo  🌱 Démarrage du serveur Plante Connectée
echo ================================================
echo.

cd /d "%~dp0"

echo [1/2] Vérification des dépendances...
pip show fastapi >nul 2>&1
if errorlevel 1 (
    echo Installation des dépendances...
    pip install -r requirements.txt
)

echo.
echo [2/2] Lancement du serveur sur http://localhost:8000
echo.
echo ✅ Pour accéder à l'interface:
echo    - Local: http://localhost:8000
echo    - Réseau: http://[IP_PC]:8000
echo.
echo ⚠️  Appuie sur Ctrl+C pour arrêter le serveur
echo ================================================
echo.

uvicorn app:app --host 0.0.0.0 --port 8000 --reload

pause
