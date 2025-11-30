🌱 Projet : Plante connectée avec capteur d’humidité et notification
1) 🛠 Liste des matériels
Obligatoire :

1 × ESP32 DevKit V1 (module microcontrôleur avec Wi-Fi intégré)

1 × Capteur d’humidité du sol capacitif (type V1.2 recommandé)

1 × LED verte + 1 × résistance 220Ω

1 × LED rouge + 1 × résistance 220Ω

1 × Batterie Li-ion 18650 (ou une LiPo équivalente)

1 × Module chargeur TP4056 (pour recharger la batterie par USB)

1 × Support batterie 18650 (si tu choisis ce type de batterie)

10 × Câbles Dupont M/F (pour connexions)

1 × Breadboard (pour tester le montage)

1 × Petit boîtier plastique ou imprimé 3D (pour protéger ESP32 + batterie)

Optionnel :

Écran OLED 0.96" I2C (SSD1306) → afficher le % d’humidité

Bouton poussoir → pour reset ou calibration

Résine silicone → protéger le capteur en terre contre l’humidité

2) 📐 Schéma de principe (câblage)

Capteur d’humidité

VCC → 3.3V (ESP32)

GND → GND (ESP32)

AOUT → GPIO34 (entrée analogique ESP32)

LED verte

Anode (+) → Résistance 220Ω → GPIO25 (ESP32)

Cathode (–) → GND

LED rouge

Anode (+) → Résistance 220Ω → GPIO26 (ESP32)

Cathode (–) → GND

Alimentation

Batterie 18650 → TP4056 → ESP32 (broche Vin ou 5V, selon modèle DevKit)

Recharge via câble micro-USB du TP4056

3) 💻 Code Arduino (exemple simple avec seuil)

👉 Fonction : lit l’humidité, allume la LED correspondante, et envoie une notification dans le moniteur série (tu pourras remplacer par une notification Telegram ou Blynk ensuite).

#include <WiFi.h>
#include <HTTPClient.h>

// ⚡ Paramètres Wi-Fi
const char* ssid = "TON_SSID";
const char* password = "TON_PASSWORD";

// ⚡ Pins
const int soilPin = 34;    // Capteur sur GPIO34 (ADC)
const int ledGreen = 25;   // LED verte
const int ledRed = 26;     // LED rouge

// Seuil d’humidité (%)
const int thresholdPercent = 35;

void setup() {
  Serial.begin(115200);
  pinMode(ledGreen, OUTPUT);
  pinMode(ledRed, OUTPUT);

  // Connexion Wi-Fi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("Wi-Fi connecté !");
}

void loop() {
  int val = analogRead(soilPin);  
  // ⚡ Calibration (à ajuster selon tes tests réels)
  int dryVal = 3000;  // valeur capteur sol sec
  int wetVal = 1200;  // valeur capteur sol humide

  // Mapping valeur ADC → pourcentage
  if (val > dryVal) val = dryVal;
  if (val < wetVal) val = wetVal;
  int percent = map(val, dryVal, wetVal, 0, 100);

  Serial.print("Humidité du sol : ");
  Serial.print(percent);
  Serial.println(" %");

  // LEDs
  if (percent < thresholdPercent) {
    digitalWrite(ledRed, HIGH);
    digitalWrite(ledGreen, LOW);
    Serial.println("⚠  Sol sec — Arrose la plante !");
    // Ici, tu peux ajouter envoi de notification Telegram ou Blynk
  } else {
    digitalWrite(ledGreen, HIGH);
    digitalWrite(ledRed, LOW);
    Serial.println("✅ Sol humide");
  }

  delay(5000); // lecture toutes les 5s
}

4) ⚙ Fonctionnement

Le capteur capacitif mesure l’humidité du sol et envoie une tension à l’ESP32.

L’ESP32 lit cette valeur via ADC (GPIO34).

Le programme convertit la valeur en pourcentage d’humidité.

Si l’humidité < seuil (ex : 35%) → la LED rouge s’allume et un message d’alerte est envoyé.
Sinon, la LED verte s’allume.

Tu peux ensuite ajouter une notification smartphone :

Soit via Telegram Bot (alerte directe).

Soit via Blynk (interface mobile).

Soit via un serveur (API + app).

✅ Donc, ton projet complet :
ESP32 + Capteur capacitif + LEDs + Batterie + TP4056 + Code Arduino + (option notification via Wi-Fi).

---

## 🌐 Interface Web - Dashboard de Surveillance

Une interface web complète a été développée pour visualiser et contrôler ta plante connectée à distance !

### 📋 Fonctionnalités

✅ **Affichage en temps réel**
- Jauge circulaire animée montrant le % d'humidité
- Indicateurs LED virtuels (vert/rouge)
- Statut du sol (humide/sec)
- Dernière mise à jour

✅ **Configuration dynamique**
- Modification du seuil d'alerte via slider
- Sauvegarde instantanée du nouveau seuil

✅ **Historique graphique**
- Courbe des 50 dernières mesures
- Ligne de seuil d'alerte
- Effacement de l'historique

✅ **Design moderne**
- Interface responsive (mobile/desktop)
- Thème sombre avec dégradés
- Animations fluides

### 🚀 Installation et Lancement

#### 1. Installer les dépendances Python

```powershell
cd "c:\Users\rabat\GenAiMLDL\GenAI\Preparation for Syntax\day2\projet_kamo"
pip install -r requirements.txt
```

#### 2. Lancer le serveur web

```powershell
python app.py
```

Le serveur démarre sur `http://0.0.0.0:8000`

#### 3. Accéder à l'interface

Ouvre ton navigateur et va sur :
- Depuis le même PC : `http://localhost:8000`
- Depuis un autre appareil (même réseau) : `http://[IP_DU_PC]:8000`

Pour trouver l'IP de ton PC :
```powershell
ipconfig
```
Regarde la ligne "Adresse IPv4" (ex: `192.168.1.10`)

### ⚙️ Configuration ESP32

#### Modifier le code Arduino

1. Ouvre `esp32_code.ino` dans Arduino IDE
2. Modifie les paramètres Wi-Fi :
   ```cpp
   const char* ssid = "TON_SSID";
   const char* password = "TON_PASSWORD";
   ```
3. Modifie l'URL du serveur avec l'IP de ton PC :
   ```cpp
   const char* serverURL = "http://192.168.1.XXX:8000/api/measure";
   ```
4. Téléverse le code sur l'ESP32

#### Vérifier la connexion

Ouvre le Moniteur Série (115200 bauds) pour voir :
- ✅ Connexion Wi-Fi réussie
- 📍 Adresse IP de l'ESP32
- 💧 Mesures d'humidité
- 📤 Envoi au serveur (codes HTTP 200 = OK)

### 📡 API REST Endpoints

Le serveur expose les endpoints suivants :

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/` | Interface web principale |
| POST | `/api/measure` | Enregistrer une mesure (ESP32) |
| GET | `/api/measurements?limit=100` | Récupérer l'historique |
| GET | `/api/status` | Statut actuel du système |
| GET | `/api/threshold` | Récupérer le seuil |
| PUT | `/api/threshold` | Modifier le seuil |
| DELETE | `/api/measurements` | Effacer l'historique |

#### Exemple d'appel depuis ESP32

```cpp
// POST /api/measure
String payload = "{\"percent\":45,\"raw_value\":2100}";
http.POST(payload);
```

### 🗂️ Structure du Projet

```
projet_kamo/
├── readme.md              # Documentation complète
├── requirements.txt       # Dépendances Python
├── app.py                 # Serveur FastAPI
├── esp32_code.ino        # Code Arduino ESP32
└── web/                   # Interface web
    ├── index.html         # Page principale
    ├── style.css          # Styles modernes
    └── app.js             # Logique JavaScript
```

### 🎯 Utilisation

1. **Lance le serveur** : `python app.py`
2. **Ouvre l'interface** : navigateur → `http://localhost:8000`
3. **Téléverse le code ESP32** avec la bonne IP
4. **Observe les données** arriver en temps réel !

### 🔧 Personnalisation

#### Changer l'intervalle de rafraîchissement

Dans `web/app.js` :
```javascript
const REFRESH_INTERVAL = 5000; // millisecondes
```

#### Modifier le nombre de points du graphique

Dans `web/app.js` :
```javascript
const CHART_MAX_POINTS = 50; // points affichés
```

#### Changer le thème de couleur

Dans `web/style.css`, modifie les variables CSS :
```css
:root {
    --primary-color: #4CAF50;  /* Couleur principale */
    --danger-color: #f44336;   /* Couleur alerte */
}
```

### 🐛 Dépannage

**L'ESP32 ne se connecte pas au serveur**
- Vérifie que le PC et l'ESP32 sont sur le même réseau Wi-Fi
- Vérifie l'IP dans le code ESP32 (`serverURL`)
- Désactive temporairement le pare-feu Windows
- Regarde le Moniteur Série pour les messages d'erreur

**Aucune donnée n'apparaît dans l'interface**
- Vérifie que le serveur est bien lancé (`python app.py`)
- Ouvre la console du navigateur (F12) pour voir les erreurs
- Vérifie que l'ESP32 envoie bien les données (Moniteur Série)

**Le graphique ne se met pas à jour**
- Rafraîchis la page (F5)
- Vérifie la console JavaScript (F12)
- Assure-toi que l'intervalle de rafraîchissement n'est pas trop court

### 🚀 Améliorations Futures

- 📧 Notifications email/SMS lors d'alertes
- 📊 Export CSV des données
- 🔐 Authentification utilisateur
- 💾 Base de données SQLite persistante
- 📱 Application mobile (React Native)
- 🌍 Hébergement cloud (Heroku, Railway)
- 📈 Statistiques hebdomadaires/mensuelles
- 🤖 Prédiction IA du prochain arrosage

---

**Créé avec ❤️ pour surveiller tes plantes 🌱**