"""
Serveur FastAPI pour le projet Plante Connectée
Reçoit les données du capteur ESP32 et expose une interface web
"""
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse, FileResponse
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import json
import os

app = FastAPI(title="Plante Connectée API", version="1.0.0")

# Base de données en mémoire (simple pour commencer)
# Pour production: remplacer par SQLite/PostgreSQL
class MeasureData:
    def __init__(self):
        self.measurements: List[dict] = []
        self.threshold = 35  # Seuil par défaut
        self.max_history = 500  # Garder les 500 dernières mesures
        
    def add_measurement(self, percent: int, raw_value: int):
        measurement = {
            "timestamp": datetime.now().isoformat(),
            "percent": percent,
            "raw_value": raw_value,
            "alert": percent < self.threshold
        }
        self.measurements.append(measurement)
        # Limiter l'historique
        if len(self.measurements) > self.max_history:
            self.measurements = self.measurements[-self.max_history:]
        return measurement
    
    def get_recent(self, count: int = 100):
        return self.measurements[-count:]
    
    def get_latest(self):
        return self.measurements[-1] if self.measurements else None

# Instance globale
db = MeasureData()

# Modèles Pydantic
class MeasureRequest(BaseModel):
    percent: int
    raw_value: int

class ThresholdUpdate(BaseModel):
    threshold: int

class StatusResponse(BaseModel):
    current_humidity: Optional[int]
    threshold: int
    alert: bool
    last_update: Optional[str]
    total_measurements: int

# Routes API
@app.post("/api/measure")
async def add_measure(data: MeasureRequest):
    """Endpoint appelé par l'ESP32 pour envoyer une mesure"""
    measurement = db.add_measurement(data.percent, data.raw_value)
    return {
        "status": "success",
        "message": "Mesure enregistrée",
        "data": measurement
    }

@app.get("/api/measurements")
async def get_measurements(limit: int = 100):
    """Récupère l'historique des mesures"""
    return {
        "status": "success",
        "count": len(db.get_recent(limit)),
        "data": db.get_recent(limit)
    }

@app.get("/api/status")
async def get_status():
    """Récupère le statut actuel du système"""
    latest = db.get_latest()
    return StatusResponse(
        current_humidity=latest["percent"] if latest else None,
        threshold=db.threshold,
        alert=latest["alert"] if latest else False,
        last_update=latest["timestamp"] if latest else None,
        total_measurements=len(db.measurements)
    )

@app.get("/api/threshold")
async def get_threshold():
    """Récupère le seuil actuel"""
    return {"threshold": db.threshold}

@app.put("/api/threshold")
async def update_threshold(data: ThresholdUpdate):
    """Modifie le seuil d'alerte"""
    if not 0 <= data.threshold <= 100:
        raise HTTPException(status_code=400, detail="Le seuil doit être entre 0 et 100")
    db.threshold = data.threshold
    return {
        "status": "success",
        "message": f"Seuil mis à jour à {data.threshold}%",
        "threshold": db.threshold
    }

@app.delete("/api/measurements")
async def clear_measurements():
    """Efface l'historique des mesures"""
    db.measurements = []
    return {"status": "success", "message": "Historique effacé"}

# Route pour servir la page web
@app.get("/", response_class=HTMLResponse)
async def read_root():
    """Sert la page d'accueil"""
    html_path = os.path.join("web", "index.html")
    if os.path.exists(html_path):
        with open(html_path, "r", encoding="utf-8") as f:
            return f.read()
    return """
    <html>
        <head><title>Plante Connectée</title></head>
        <body>
            <h1>Interface Web - Plante Connectée</h1>
            <p>Le fichier index.html n'a pas été trouvé dans le dossier web/</p>
        </body>
    </html>
    """

# Monter le dossier static pour CSS/JS
try:
    app.mount("/static", StaticFiles(directory="web"), name="static")
except:
    pass  # Le dossier sera créé

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
