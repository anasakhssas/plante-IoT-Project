# 🌱 INTERFACE WEB - PROJET PLANTE CONNECTÉE

## ✅ Installation Complétée !

Ton interface web pour surveiller ta plante connectée est **prête à l'emploi** !

---

## 🚀 DÉMARRAGE RAPIDE (3 étapes)

### 1️⃣ Installe les dépendances
```powershell
pip install -r requirements.txt
```

### 2️⃣ Lance le serveur
Double-clique sur **`start_server.bat`**

OU en PowerShell :
```powershell
python app.py
```

### 3️⃣ Ouvre ton navigateur
**http://localhost:8000**

---

## 🧪 TESTER SANS ESP32

```powershell
.\test_api.ps1
```

Ce script envoie des données simulées et affiche le résultat.

---

## 📚 DOCUMENTATION

| Fichier | Description |
|---------|-------------|
| **COMPLETE.md** | 🎉 **COMMENCE ICI** - Guide complet avec captures |
| **QUICKSTART.md** | ⚡ Démarrage rapide |
| **readme.md** | 📖 Documentation technique détaillée |
| **ARCHITECTURE.md** | 🏗️ Schémas d'architecture |
| **TROUBLESHOOTING.md** | 🔧 Guide de dépannage |
| **FILES.md** | 📂 Structure du projet |

---

## 📁 FICHIERS PRINCIPAUX

```
projet_kamo/
│
├── 🌐 INTERFACE WEB
│   ├── app.py              # Serveur FastAPI
│   └── web/
│       ├── index.html      # Page web
│       ├── style.css       # Styles
│       └── app.js          # JavaScript
│
├── 🤖 ESP32
│   └── esp32_code.ino     # Code Arduino
│
├── 🔧 UTILITAIRES
│   ├── start_server.bat   # Lanceur (double-clic)
│   ├── start_server.ps1   # Lanceur PowerShell
│   └── test_api.ps1       # Tests automatisés
│
└── 📝 DOCUMENTATION
    ├── COMPLETE.md        # 👈 LIS-MOI EN PREMIER !
    ├── QUICKSTART.md
    ├── readme.md
    ├── ARCHITECTURE.md
    ├── TROUBLESHOOTING.md
    └── FILES.md
```

---

## 🎯 FONCTIONNALITÉS

✅ **Affichage temps réel**
- Jauge circulaire animée
- LEDs virtuelles (vert/rouge)
- Statut du sol

✅ **Configuration**
- Modification du seuil d'alerte
- Sauvegarde instantanée

✅ **Historique**
- Graphique 50 dernières mesures
- Effacement de l'historique

✅ **Design**
- Thème sombre moderne
- Responsive (mobile/desktop)
- Animations fluides

---

## 📡 CONFIGURATION ESP32

1. Ouvre **`esp32_code.ino`**
2. Modifie les paramètres Wi-Fi (lignes 5-6)
3. Modifie l'IP du serveur (ligne 9)
4. Téléverse le code

Pour trouver ton IP :
```powershell
ipconfig
```
(Regarde "Adresse IPv4")

---

## 🌐 ACCÈS INTERFACE

- **Local** : http://localhost:8000
- **Réseau** : http://[IP_PC]:8000
- **API Docs** : http://localhost:8000/docs

---

## 💡 AIDE

**Problème ?** → Lis **`TROUBLESHOOTING.md`**

**Checklist rapide :**
- [ ] Dépendances installées ? → `pip install -r requirements.txt`
- [ ] Serveur démarré ? → `python app.py`
- [ ] Port 8000 libre ? → `netstat -ano | findstr :8000`
- [ ] Pare-feu autorise ? → Désactive temporairement
- [ ] Même réseau Wi-Fi ? → ESP32 et PC

---

## 📞 SUPPORT

1. Consulte **`TROUBLESHOOTING.md`**
2. Vérifie la console du navigateur (F12)
3. Regarde le Moniteur Série ESP32 (115200 bauds)
4. Lance le test : `.\test_api.ps1`

---

## 🎉 FÉLICITATIONS !

Ton système est opérationnel ! 🚀

**Prochaines étapes :**
1. 🧪 Teste avec `.\test_api.ps1`
2. 🔧 Configure ton ESP32
3. 🌱 Surveille ta plante !

---

**Créé le 30/11/2025**  
**Version 1.0 - Interface Web Complète**

🌱 **Bon arrosage !** 💧
