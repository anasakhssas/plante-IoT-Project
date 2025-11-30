# 🚀 Guide de Démarrage Rapide

## Étapes pour lancer l'interface web

### 1️⃣ Installer les dépendances

```powershell
cd "c:\Users\rabat\GenAiMLDL\GenAI\Preparation for Syntax\day2\projet_kamo"
pip install -r requirements.txt
```

### 2️⃣ Lancer le serveur

```powershell
python app.py
```

Le serveur démarre sur **http://0.0.0.0:8000**

### 3️⃣ Ouvrir l'interface

Dans ton navigateur :
- Local : `http://localhost:8000`
- Réseau : `http://[IP_PC]:8000`

### 4️⃣ Configurer l'ESP32

1. Ouvre `esp32_code.ino` dans Arduino IDE
2. Modifie les paramètres Wi-Fi :
   ```cpp
   const char* ssid = "TON_SSID";
   const char* password = "TON_PASSWORD";
   ```
3. Remplace l'IP par celle de ton PC :
   ```cpp
   const char* serverURL = "http://192.168.1.XXX:8000/api/measure";
   ```
   
   Pour trouver ton IP :
   ```powershell
   ipconfig
   ```
   (Regarde "Adresse IPv4")

4. Téléverse le code sur l'ESP32

### 5️⃣ Tester sans ESP32

Tu peux tester l'interface sans ESP32 en envoyant des données manuellement :

```powershell
# Envoyer une mesure test (45% d'humidité)
$body = '{"percent":45,"raw_value":2100}'
Invoke-WebRequest -Uri "http://localhost:8000/api/measure" -Method POST -ContentType "application/json" -Body $body

# Vérifier le statut
Invoke-WebRequest -Uri "http://localhost:8000/api/status" | Select-Object -Expand Content
```

## 🎯 Fonctionnalités disponibles

✅ Jauge d'humidité en temps réel  
✅ Indicateurs LED (vert/rouge)  
✅ Modification du seuil d'alerte  
✅ Graphique historique (50 points)  
✅ Effacement de l'historique  
✅ Rafraîchissement automatique (5s)  

## 📊 API Endpoints

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/` | GET | Interface web |
| `/api/measure` | POST | Enregistrer une mesure |
| `/api/measurements` | GET | Récupérer l'historique |
| `/api/status` | GET | Statut actuel |
| `/api/threshold` | GET/PUT | Gérer le seuil |
| `/api/measurements` | DELETE | Effacer l'historique |

## 🐛 Dépannage

**Le serveur ne démarre pas**
- Vérifie que le port 8000 n'est pas déjà utilisé
- Essaie avec un autre port : `uvicorn app:app --port 8001`

**L'ESP32 ne se connecte pas**
- Vérifie que PC et ESP32 sont sur le même réseau
- Désactive le pare-feu Windows temporairement
- Vérifie l'IP dans le code ESP32

**Aucune donnée dans l'interface**
- Ouvre la console du navigateur (F12)
- Vérifie que l'ESP32 envoie bien les données (Moniteur Série)
- Teste avec une requête manuelle (voir section "Tester sans ESP32")

## 📝 Notes

- Les données sont stockées en mémoire (perdues au redémarrage)
- Maximum 500 mesures conservées (buffer circulaire)
- Rafraîchissement automatique toutes les 5 secondes
- Design responsive (mobile/desktop)

---

**Bon courage avec ta plante connectée ! 🌱**
