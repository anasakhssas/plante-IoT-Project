# 🏗️ Architecture du Système

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                     PLANTE CONNECTÉE - SYSTÈME                  │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐        ┌──────────────┐        ┌──────────────┐
│              │        │              │        │              │
│   ESP32      │───────▶│   Serveur    │◀───────│  Interface   │
│   + Capteur  │  HTTP  │   FastAPI    │  HTTP  │     Web      │
│              │  POST  │              │  GET   │   (Browser)  │
│              │        │              │        │              │
└──────────────┘        └──────────────┘        └──────────────┘
      │                       │                       │
      │                       │                       │
  [Mesure]               [Stockage]              [Affichage]
   Sol ─▶                 Mémoire                 Dashboard
  Humidité                (RAM)                   Graphiques
                                                  Contrôles
```

## Flux de Données

### 1️⃣ Lecture du Capteur (ESP32)

```
Capteur Capacitif
      │
      ▼
 ADC (GPIO34)
      │
      ▼
Conversion → Pourcentage (0-100%)
      │
      ▼
POST /api/measure
{
  "percent": 45,
  "raw_value": 2100
}
```

### 2️⃣ Traitement Serveur (FastAPI)

```
API Endpoint
      │
      ▼
Validation (Pydantic)
      │
      ▼
Stockage Mémoire
      │
      ├─▶ Buffer Circulaire (max 500)
      └─▶ Vérification Seuil
            │
            └─▶ Alerte si < Seuil
```

### 3️⃣ Affichage Interface (Browser)

```
Rafraîchissement (5s)
      │
      ▼
GET /api/status
GET /api/measurements
      │
      ▼
Mise à jour DOM
      │
      ├─▶ Jauge Circulaire
      ├─▶ LEDs Virtuelles
      └─▶ Graphique Chart.js
```

## 🔄 Cycle Complet

```
ESP32 lit capteur (toutes les 5s)
            │
            ▼
Calcul du pourcentage
            │
            ▼
POST vers serveur FastAPI
            │
            ▼
Serveur enregistre + retourne OK
            │
            ▼
Interface rafraîchit automatiquement
            │
            ▼
Utilisateur voit mise à jour en temps réel
            │
            ▼
Utilisateur peut modifier seuil
            │
            ▼
PUT /api/threshold
            │
            ▼
Nouveau seuil appliqué immédiatement
```

## 📡 API REST Endpoints

```
┌─────────────────────────────────────────────────────┐
│                   API REST                           │
├─────────────────────────────────────────────────────┤
│                                                      │
│  POST   /api/measure         ──▶ Enregistrer        │
│  GET    /api/measurements    ──▶ Historique         │
│  GET    /api/status          ──▶ État actuel        │
│  GET    /api/threshold       ──▶ Lire seuil         │
│  PUT    /api/threshold       ──▶ Modifier seuil     │
│  DELETE /api/measurements    ──▶ Effacer données    │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## 🗄️ Modèle de Données

### Mesure (Measurement)

```json
{
  "timestamp": "2025-11-30T21:13:45.123456",
  "percent": 45,
  "raw_value": 2100,
  "alert": true
}
```

### Statut (Status)

```json
{
  "current_humidity": 45,
  "threshold": 35,
  "alert": true,
  "last_update": "2025-11-30T21:13:45.123456",
  "total_measurements": 156
}
```

### Seuil (Threshold)

```json
{
  "threshold": 35
}
```

## 🔌 Connexions Matérielles (ESP32)

```
ESP32 DevKit V1
├─ GPIO34 (ADC) ◀─── Capteur Humidité (AOUT)
├─ GPIO25       ◀─── LED Verte (+ R220Ω)
├─ GPIO26       ◀─── LED Rouge (+ R220Ω)
├─ 3.3V         ◀─── Capteur (VCC)
├─ GND          ◀─── Capteur + LEDs (GND)
└─ Vin/5V       ◀─── Batterie via TP4056
```

## 🌐 Architecture Réseau

```
┌──────────────────────────────────────────────────┐
│            Réseau Local (Wi-Fi)                  │
│                                                  │
│  ┌──────────┐           ┌──────────┐           │
│  │  ESP32   │           │    PC    │           │
│  │ 192.x.x.x│─────Wi-Fi─│ 192.x.x.x│           │
│  └──────────┘           └──────────┘           │
│                              │                   │
│                         Port 8000                │
│                         FastAPI                  │
│                              │                   │
│                    ┌─────────┴─────────┐        │
│                    ▼                   ▼         │
│              [Smartphone]         [Laptop]       │
│              Browser              Browser        │
│                                                  │
└──────────────────────────────────────────────────┘
```

## ⚙️ Technologies Stack

```
┌─────────────────────────────────────────┐
│           FRONTEND                      │
│  HTML5 + CSS3 + JavaScript ES6+         │
│  Chart.js 4.4.0                         │
└─────────────────────────────────────────┘
                  │
                  ▼ HTTP/AJAX
┌─────────────────────────────────────────┐
│           BACKEND                       │
│  FastAPI 0.104.1                        │
│  Uvicorn (ASGI Server)                  │
│  Pydantic (Validation)                  │
└─────────────────────────────────────────┘
                  │
                  ▼ In-Memory
┌─────────────────────────────────────────┐
│           STORAGE                       │
│  Python List (Buffer Circulaire)        │
│  Max 500 mesures                        │
└─────────────────────────────────────────┘
                  │
                  ▲ HTTP POST
┌─────────────────────────────────────────┐
│           HARDWARE                      │
│  ESP32 DevKit V1                        │
│  Capteur Capacitif V1.2                 │
│  LEDs + Résistances                     │
│  Batterie Li-ion + TP4056               │
└─────────────────────────────────────────┘
```

## 🔐 Sécurité

**Actuellement**:
- ❌ Pas d'authentification
- ❌ Pas de HTTPS
- ❌ Réseau local uniquement

**Améliorations futures**:
- ✅ Token API pour ESP32
- ✅ Authentification utilisateur
- ✅ HTTPS (certificat SSL)
- ✅ Rate limiting
- ✅ CORS configuré

## 📈 Évolutivité

### Phase 1 (Actuel) ✅
- Interface web basique
- Stockage mémoire
- Un seul capteur

### Phase 2 (Court terme)
- Base de données SQLite
- Export CSV
- Notifications email

### Phase 3 (Moyen terme)
- Multi-capteurs
- Historique long terme
- Statistiques avancées

### Phase 4 (Long terme)
- Cloud hosting
- Application mobile native
- IA prédictive (prochain arrosage)

---

**Architecture créée le 30/11/2025**
