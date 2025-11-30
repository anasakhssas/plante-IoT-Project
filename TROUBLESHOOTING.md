# 🔧 Guide de Dépannage

## 🚨 Problèmes Courants et Solutions

### 1. Le serveur ne démarre pas

#### Symptôme
```
Error: Cannot bind to address 0.0.0.0:8000
```

#### Causes possibles
- Le port 8000 est déjà utilisé
- Un autre processus écoute sur ce port

#### Solutions

**Option A: Trouver et tuer le processus**
```powershell
# Trouver le processus
netstat -ano | findstr :8000

# Résultat exemple:
# TCP    0.0.0.0:8000    0.0.0.0:0    LISTENING    12345

# Tuer le processus (remplace 12345 par le PID)
taskkill /PID 12345 /F
```

**Option B: Utiliser un autre port**
```powershell
uvicorn app:app --host 0.0.0.0 --port 8001
```

Puis accède à `http://localhost:8001`

---

### 2. ESP32 ne se connecte pas au Wi-Fi

#### Symptôme
Le Moniteur Série affiche des points sans fin : `........`

#### Vérifications

1. **Credentials Wi-Fi**
   ```cpp
   const char* ssid = "TON_SSID";      // Vérifie l'orthographe
   const char* password = "TON_PASSWORD"; // Attention aux majuscules
   ```

2. **Fréquence Wi-Fi**
   - L'ESP32 ne supporte que le **2.4 GHz**
   - Désactive le 5 GHz ou crée un réseau 2.4 GHz dédié

3. **Distance du routeur**
   - Rapproche l'ESP32 du routeur
   - Vérifie la puissance du signal

#### Solution
```cpp
// Ajoute dans setup() pour debug
WiFi.begin(ssid, password);
int attempts = 0;
while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
}

if (WiFi.status() != WL_CONNECTED) {
    Serial.println("\nErreur: Impossible de se connecter au Wi-Fi");
    Serial.print("SSID: ");
    Serial.println(ssid);
    // Redémarrer l'ESP32
    ESP.restart();
}
```

---

### 3. ESP32 connecté mais n'envoie pas de données

#### Symptôme
Le Moniteur Série affiche "Wi-Fi connecté" mais pas de requêtes HTTP

#### Vérifications

1. **IP du serveur**
   ```cpp
   const char* serverURL = "http://192.168.1.XXX:8000/api/measure";
   ```
   
   Trouve l'IP de ton PC :
   ```powershell
   ipconfig
   ```
   Regarde "Adresse IPv4"

2. **Pare-feu Windows**
   - Désactive temporairement le pare-feu
   - Ou ajoute une règle pour le port 8000

   ```powershell
   # Ajouter une règle pare-feu
   New-NetFirewallRule -DisplayName "Plante Connectée" -Direction Inbound -Protocol TCP -LocalPort 8000 -Action Allow
   ```

3. **Même réseau**
   - ESP32 et PC doivent être sur le même réseau Wi-Fi
   - Pas de séparation VLAN

#### Test de connectivité

**Depuis le PC, ping l'ESP32** :
```powershell
ping [IP_ESP32]
```

**Depuis l'ESP32, teste l'URL** :
```cpp
// Ajoute dans le code pour debug
HTTPClient http;
http.begin(serverURL);
http.setTimeout(5000);  // Timeout 5s
int httpCode = http.POST(payload);

Serial.print("Code HTTP: ");
Serial.println(httpCode);

if (httpCode < 0) {
    Serial.print("Erreur: ");
    Serial.println(http.errorToString(httpCode));
}
```

---

### 4. Interface web affiche "En attente..."

#### Symptôme
La jauge affiche `--` et le statut reste "En attente..."

#### Causes
- Aucune donnée reçue par le serveur
- ESP32 n'envoie pas de données
- Problème de CORS (rare)

#### Solutions

1. **Tester l'API manuellement**
   ```powershell
   # Envoyer une mesure test
   Invoke-WebRequest -Uri "http://localhost:8000/api/measure" -Method POST -ContentType "application/json" -Body '{"percent":50,"raw_value":2000}'
   
   # Vérifier le statut
   Invoke-WebRequest -Uri "http://localhost:8000/api/status" | Select-Object -Expand Content
   ```

2. **Utiliser le script de test**
   ```powershell
   .\test_api.ps1
   ```

3. **Vérifier la console du navigateur**
   - Appuie sur F12
   - Regarde l'onglet "Console"
   - Cherche les erreurs (en rouge)

---

### 5. Graphique ne s'affiche pas

#### Symptôme
La section graphique est vide ou affiche une erreur

#### Vérifications

1. **Chart.js chargé**
   - Ouvre la console (F12)
   - Tape `Chart` et appuie sur Entrée
   - Si `undefined`, Chart.js n'est pas chargé

2. **CDN accessible**
   Vérifie la connexion Internet (Chart.js vient d'un CDN)

#### Solution alternative (local)

Télécharge Chart.js localement :
```powershell
# Télécharger Chart.js
Invoke-WebRequest -Uri "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js" -OutFile "web\chart.min.js"
```

Puis dans `index.html`, remplace :
```html
<!-- Ancien -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>

<!-- Nouveau -->
<script src="/static/chart.min.js"></script>
```

---

### 6. Valeurs du capteur aberrantes

#### Symptôme
L'humidité affiche toujours 0% ou 100%

#### Calibration nécessaire

1. **Test en air libre (sec)**
   ```cpp
   int val = analogRead(soilPin);
   Serial.println(val);  // Note cette valeur (ex: 3000)
   ```

2. **Test dans l'eau (humide)**
   ```cpp
   int val = analogRead(soilPin);
   Serial.println(val);  // Note cette valeur (ex: 1200)
   ```

3. **Ajuste les valeurs**
   ```cpp
   const int dryVal = 3000;  // Ta valeur mesurée à sec
   const int wetVal = 1200;  // Ta valeur mesurée humide
   ```

#### Vérifications matérielles

- **Connexions** : VCC, GND, AOUT bien branchés
- **Câbles** : Pas de faux contact
- **Capteur** : Pas d'oxydation (protège avec résine)

---

### 7. LEDs ne s'allument pas

#### Symptôme
LEDs restent éteintes sur l'ESP32

#### Vérifications

1. **Polarité**
   - Anode (+) longue vers résistance
   - Cathode (-) courte vers GND

2. **Résistance**
   - 220Ω obligatoire
   - Sans résistance = LED grillée

3. **Pins GPIO**
   ```cpp
   const int ledGreen = 25;
   const int ledRed = 26;
   
   pinMode(ledGreen, OUTPUT);
   pinMode(ledRed, OUTPUT);
   ```

4. **Test manuel**
   ```cpp
   // Dans loop(), force l'allumage
   digitalWrite(ledGreen, HIGH);
   delay(1000);
   digitalWrite(ledGreen, LOW);
   delay(1000);
   ```

---

### 8. Erreurs Python / ImportError

#### Symptôme
```
ModuleNotFoundError: No module named 'fastapi'
```

#### Solution

1. **Réinstaller les dépendances**
   ```powershell
   pip install --upgrade -r requirements.txt
   ```

2. **Vérifier l'environnement Python**
   ```powershell
   python --version  # Doit être 3.8+
   pip --version
   ```

3. **Créer un environnement virtuel (recommandé)**
   ```powershell
   # Créer l'environnement
   python -m venv venv
   
   # Activer (Windows)
   .\venv\Scripts\Activate.ps1
   
   # Installer les dépendances
   pip install -r requirements.txt
   
   # Lancer le serveur
   python app.py
   ```

---

### 9. Données perdues au redémarrage

#### Comportement normal
Les données sont stockées en mémoire (RAM), donc perdues au redémarrage.

#### Solution (SQLite)

Pour persister les données, modifie `app.py` :

```python
# Ajoute en haut du fichier
import sqlite3
from datetime import datetime

# Crée la base de données
def init_db():
    conn = sqlite3.connect('measurements.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS measurements
                 (timestamp TEXT, percent INTEGER, raw_value INTEGER, alert INTEGER)''')
    conn.commit()
    conn.close()

init_db()

# Modifie add_measurement pour sauvegarder
def add_measurement(percent, raw_value):
    conn = sqlite3.connect('measurements.db')
    c = conn.cursor()
    timestamp = datetime.now().isoformat()
    alert = percent < threshold
    c.execute('INSERT INTO measurements VALUES (?, ?, ?, ?)',
              (timestamp, percent, raw_value, int(alert)))
    conn.commit()
    conn.close()
```

---

### 10. Batterie se décharge rapidement

#### Optimisations ESP32

```cpp
#include <esp_sleep.h>

// Dans loop(), après envoi des données
esp_sleep_enable_timer_wakeup(60 * 1000000);  // 60 secondes
esp_light_sleep_start();
```

**Autres optimisations** :
- Augmente l'intervalle de mesure (30s au lieu de 5s)
- Réduis la puissance Wi-Fi : `WiFi.setTxPower(WIFI_POWER_11dBm);`
- Utilise le mode modem sleep : `WiFi.setSleep(WIFI_PS_MIN_MODEM);`

---

## 📞 Support

### Logs du serveur

Ajoute du debug dans `app.py` :
```python
import logging

logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

@app.post("/api/measure")
async def add_measure(data: MeasureRequest):
    logger.debug(f"Received: {data}")
    # ...
```

### Moniteur Série ESP32

- Baud rate : **115200**
- Affiche toutes les étapes : Wi-Fi, HTTP, mesures

### Console navigateur

- F12 → Console
- Regarde les erreurs JavaScript
- Vérifie les requêtes réseau (onglet Network)

---

## ✅ Checklist de Diagnostic

Avant de chercher de l'aide, vérifie :

- [ ] Le serveur est bien démarré (port 8000)
- [ ] L'ESP32 est connecté au Wi-Fi
- [ ] L'IP du serveur est correcte dans le code ESP32
- [ ] Le pare-feu autorise le port 8000
- [ ] ESP32 et PC sont sur le même réseau
- [ ] Le capteur est bien branché (VCC, GND, AOUT)
- [ ] Le Moniteur Série affiche les mesures
- [ ] Les dépendances Python sont installées
- [ ] Le navigateur peut accéder à localhost:8000
- [ ] La console du navigateur n'affiche pas d'erreurs

---

**Dernière mise à jour : 30/11/2025**
