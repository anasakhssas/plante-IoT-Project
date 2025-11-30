# 🌱 Interface Web - Plante Connectée

## ✅ Projet Complété !

Ton interface web est maintenant **prête à l'emploi** ! Voici tout ce qui a été créé :

---

## 📦 Fichiers Créés

### 🐍 Backend (Serveur)
- **`app.py`** - Serveur FastAPI complet avec API REST
- **`requirements.txt`** - Dépendances Python

### 🌐 Frontend (Interface)
- **`web/index.html`** - Page web moderne et responsive
- **`web/style.css`** - Design professionnel avec animations
- **`web/app.js`** - Logique JavaScript avec Chart.js

### 🤖 ESP32
- **`esp32_code.ino`** - Code Arduino optimisé pour envoyer les données

### 📝 Documentation
- **`readme.md`** - Documentation complète (MISE À JOUR)
- **`QUICKSTART.md`** - Guide de démarrage rapide
- **`FILES.md`** - Structure du projet
- **`ARCHITECTURE.md`** - Schémas d'architecture
- **`TROUBLESHOOTING.md`** - Guide de dépannage complet

### 🔧 Utilitaires
- **`start_server.bat`** - Lanceur Windows (double-clic)
- **`start_server.ps1`** - Lanceur PowerShell avec détection IP
- **`test_api.ps1`** - Script de test automatisé
- **`.gitignore`** - Configuration Git

---

## 🚀 Comment Démarrer (3 étapes)

### 1. Installe les dépendances
```powershell
cd "c:\Users\rabat\GenAiMLDL\GenAI\Preparation for Syntax\day2\projet_kamo"
pip install -r requirements.txt
```

### 2. Lance le serveur
**Option A** : Double-clic sur `start_server.bat`  
**Option B** : 
```powershell
python app.py
```

### 3. Ouvre l'interface
Dans ton navigateur : **http://localhost:8000**

---

## 🎯 Fonctionnalités Disponibles

### ✅ Affichage en Temps Réel
- 🎨 Jauge circulaire animée (0-100%)
- 💡 Indicateurs LED virtuels (vert/rouge)
- 📊 Statut du sol (humide/sec)
- ⏰ Dernière mise à jour

### ✅ Configuration Dynamique
- 🎚️ Slider pour modifier le seuil
- 💾 Sauvegarde instantanée
- 🔄 Synchronisation automatique

### ✅ Historique Graphique
- 📈 Courbe des 50 dernières mesures
- 📉 Ligne de seuil d'alerte
- 🗑️ Bouton d'effacement

### ✅ Design Moderne
- 🌈 Thème sombre avec dégradés violets
- 📱 Responsive (mobile/desktop)
- ✨ Animations fluides
- ⚡ Rafraîchissement automatique (5s)

---

## 🧪 Tester Sans ESP32

Lance le script de test :
```powershell
.\test_api.ps1
```

Ce script va :
1. ✅ Vérifier que le serveur est actif
2. 📤 Envoyer 9 mesures simulées (75% → 22% → 70%)
3. 📊 Afficher le statut actuel
4. ⚙️ Modifier le seuil à 40%
5. 📜 Récupérer l'historique

Tu verras les données apparaître **en temps réel** dans l'interface !

---

## 📡 Configuration ESP32

### Étape 1 : Ouvre `esp32_code.ino`

### Étape 2 : Modifie ces lignes
```cpp
// Wi-Fi
const char* ssid = "TON_SSID";           // ← Ton réseau Wi-Fi
const char* password = "TON_PASSWORD";   // ← Ton mot de passe

// Serveur (remplace XXX par l'IP de ton PC)
const char* serverURL = "http://192.168.1.XXX:8000/api/measure";
```

### Étape 3 : Trouve ton IP
```powershell
ipconfig
```
Regarde la ligne **"Adresse IPv4"** (ex: `192.168.1.10`)

### Étape 4 : Téléverse le code
- Connecte l'ESP32 via USB
- Sélectionne le port COM dans Arduino IDE
- Clique sur "Téléverser"

### Étape 5 : Vérifie le Moniteur Série
- Ouvre le Moniteur Série (115200 bauds)
- Tu dois voir :
  ```
  🌱 Démarrage de la plante connectée...
  ✅ Wi-Fi connecté !
  📍 Adresse IP: 192.168.1.XXX
  💧 Humidité du sol: 45 %
  📤 Envoi vers serveur... ✅ Code HTTP: 200
  ```

---

## 🌐 Accéder à l'Interface

### Depuis le même PC
**http://localhost:8000**

### Depuis un autre appareil (même Wi-Fi)
**http://[IP_PC]:8000**

Exemple : `http://192.168.1.10:8000`

Tu peux y accéder depuis :
- 💻 Laptop
- 📱 Smartphone
- 📱 Tablette

---

## 📊 API Endpoints

L'interface utilise ces endpoints automatiquement :

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/` | GET | Interface web |
| `/api/measure` | POST | Enregistrer une mesure |
| `/api/measurements` | GET | Récupérer l'historique |
| `/api/status` | GET | Statut actuel |
| `/api/threshold` | GET/PUT | Gérer le seuil |
| `/api/measurements` | DELETE | Effacer l'historique |

Documentation auto-générée : **http://localhost:8000/docs**

---

## 🎨 Aperçu de l'Interface

### Section Principale
```
┌─────────────────────────────────────────┐
│  🌱 Plante Connectée                    │
│  Surveillance d'humidité en temps réel  │
├─────────────────────────────────────────┤
│                                         │
│     ╭─────────╮         🟢 🔴         │
│     │   45%   │         LED Virtuelle  │
│     ╰─────────╯                        │
│    Jauge Circulaire                    │
│                                         │
│  État: ✅ Sol humide                   │
│  Dernière MAJ: Il y a 3s               │
│  Mesures: 156                          │
└─────────────────────────────────────────┘
```

### Section Seuil
```
┌─────────────────────────────────────────┐
│  ⚙️ Configuration du seuil              │
├─────────────────────────────────────────┤
│                                         │
│  ═══════════●════════                   │
│  Seuil d'alerte: 35%                   │
│                                         │
│  [Mettre à jour le seuil]              │
└─────────────────────────────────────────┘
```

### Section Graphique
```
┌─────────────────────────────────────────┐
│  📊 Historique                          │
│                                         │
│  100% ┤                                 │
│   75% ┤     ╭─╮                        │
│   50% ┤  ╭──╯ ╰─╮    ╭─╮               │
│   25% ┤──╯      ╰────╯ ╰───            │
│    0% ┤                                 │
│       └───────────────────────────►     │
│                Temps                    │
└─────────────────────────────────────────┘
```

---

## 🛠️ Personnalisation

### Changer les couleurs
Dans `web/style.css` :
```css
:root {
    --primary-color: #4CAF50;  /* Vert → Change-moi ! */
    --danger-color: #f44336;   /* Rouge → Change-moi ! */
}
```

### Modifier l'intervalle
Dans `web/app.js` :
```javascript
const REFRESH_INTERVAL = 5000;  // 5 secondes → Change-moi !
```

### Augmenter l'historique
Dans `web/app.js` :
```javascript
const CHART_MAX_POINTS = 50;  // 50 points → Change-moi !
```

---

## 📈 Prochaines Améliorations Possibles

### Court Terme
- ✅ Notifications email lors d'alertes
- ✅ Export CSV des données
- ✅ Mode sombre/clair

### Moyen Terme
- ✅ Base de données SQLite
- ✅ Authentification utilisateur
- ✅ Multi-capteurs

### Long Terme
- ✅ Application mobile (React Native)
- ✅ Hébergement cloud
- ✅ IA prédictive (prochain arrosage)

---

## 🐛 Problème ?

Consulte le guide complet : **`TROUBLESHOOTING.md`**

Checklist rapide :
- [ ] Serveur démarré ? → `python app.py`
- [ ] ESP32 connecté ? → Moniteur Série
- [ ] Même réseau ? → `ipconfig` + vérifier SSID
- [ ] Pare-feu désactivé ? → Temporairement
- [ ] IP correcte ? → Dans `esp32_code.ino`

---

## 🎉 Félicitations !

Ton système de **plante connectée** avec interface web est maintenant opérationnel !

### Ce que tu as :
✅ Serveur FastAPI professionnel  
✅ Interface web moderne et responsive  
✅ API REST complète  
✅ Code ESP32 optimisé  
✅ Documentation exhaustive  
✅ Scripts de test et de lancement  

### Prochaines étapes :
1. 🧪 Teste l'interface avec `.\test_api.ps1`
2. 🔧 Configure ton ESP32
3. 🌱 Plante un capteur dans la terre
4. 📊 Regarde les données en temps réel !

---

**Bon courage avec ta plante ! 🌱💚**

*Créé le 30/11/2025 | Interface Web Complète*
