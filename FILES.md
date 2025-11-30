# 📁 Fichiers du Projet Plante Connectée

## 📂 Structure

```
projet_kamo/
│
├── 📄 readme.md              # Documentation complète du projet
├── 📄 QUICKSTART.md          # Guide de démarrage rapide
│
├── 🐍 Backend (Serveur)
│   ├── app.py                # Serveur FastAPI
│   └── requirements.txt      # Dépendances Python
│
├── 🌐 Frontend (Interface Web)
│   └── web/
│       ├── index.html        # Page principale
│       ├── style.css         # Styles CSS
│       └── app.js            # Logique JavaScript
│
├── 🔧 Scripts Utilitaires
│   ├── start_server.bat      # Lanceur Windows (CMD)
│   ├── start_server.ps1      # Lanceur PowerShell
│   └── test_api.ps1          # Script de test de l'API
│
└── 🤖 Code Embarqué
    └── esp32_code.ino        # Code Arduino pour ESP32
```

## 🚀 Utilisation

### Option 1: Double-clic (Windows)
Double-clique sur `start_server.bat` ou `start_server.ps1`

### Option 2: PowerShell
```powershell
cd "c:\Users\rabat\GenAiMLDL\GenAI\Preparation for Syntax\day2\projet_kamo"
python app.py
```

### Option 3: Ligne de commande
```powershell
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

## 🧪 Tester sans ESP32

Lance le script de test :
```powershell
.\test_api.ps1
```

Ce script va :
- Vérifier que le serveur est actif
- Envoyer 9 mesures simulées
- Afficher le statut actuel
- Modifier le seuil d'alerte
- Récupérer l'historique

## 📡 Configuration ESP32

1. Ouvre `esp32_code.ino` dans Arduino IDE
2. Modifie les paramètres Wi-Fi (ligne 5-6)
3. Modifie l'IP du serveur (ligne 9)
4. Téléverse le code

Pour trouver l'IP de ton PC :
```powershell
ipconfig
```

## 🔗 Liens Utiles

- Interface Web: http://localhost:8000
- API Documentation: http://localhost:8000/docs (auto-généré par FastAPI)
- Statut API: http://localhost:8000/api/status

## 📊 Endpoints API

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/` | GET | Interface web |
| `/api/measure` | POST | Enregistrer mesure |
| `/api/measurements` | GET | Historique |
| `/api/status` | GET | Statut actuel |
| `/api/threshold` | GET/PUT | Seuil d'alerte |
| `/api/measurements` | DELETE | Effacer historique |

## 🎨 Fonctionnalités Interface

✅ Jauge circulaire animée (0-100%)  
✅ Indicateurs LED virtuels (vert/rouge)  
✅ Graphique temps réel (50 derniers points)  
✅ Modification dynamique du seuil  
✅ Historique des mesures  
✅ Design responsive & moderne  
✅ Rafraîchissement automatique (5s)  

## 🛠️ Technologies

- **Backend**: FastAPI 0.104.1, Uvicorn 0.24.0
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Graphiques**: Chart.js 4.4.0
- **Embarqué**: C++ (Arduino), ESP32, HTTPClient

## 📝 Notes Importantes

⚠️ **Données en mémoire**: Les mesures sont perdues au redémarrage du serveur  
⚠️ **Maximum 500 mesures**: Buffer circulaire pour éviter saturation RAM  
⚠️ **Même réseau**: ESP32 et PC doivent être sur le même réseau Wi-Fi  

## 🔧 Personnalisation

### Changer le port du serveur
Dans `app.py` (ligne finale) :
```python
uvicorn.run(app, host="0.0.0.0", port=8001)  # Port 8001
```

### Modifier l'intervalle de rafraîchissement
Dans `web/app.js` :
```javascript
const REFRESH_INTERVAL = 10000;  // 10 secondes
```

### Changer le nombre de points du graphique
Dans `web/app.js` :
```javascript
const CHART_MAX_POINTS = 100;  // 100 points
```

## 📦 Installation des dépendances

```powershell
pip install -r requirements.txt
```

Dépendances installées :
- fastapi==0.104.1
- uvicorn[standard]==0.24.0
- pydantic==2.5.0
- sqlalchemy==2.0.23
- python-multipart==0.0.6

## 🐛 Résolution de Problèmes

**Port déjà utilisé**
```powershell
# Trouver le processus
netstat -ano | findstr :8000
# Tuer le processus
taskkill /PID [numéro] /F
```

**Erreur d'importation**
```powershell
pip install --upgrade -r requirements.txt
```

**ESP32 ne se connecte pas**
- Vérifie les credentials Wi-Fi
- Vérifie l'IP du serveur
- Désactive le pare-feu temporairement
- Regarde le Moniteur Série (115200 bauds)

---

**Créé le 30/11/2025 | Projet IoT - Plante Connectée 🌱**
