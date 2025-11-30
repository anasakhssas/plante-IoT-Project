#include <WiFi.h>
#include <HTTPClient.h>

// ⚡ Paramètres Wi-Fi
const char* ssid = "TON_SSID";
const char* password = "TON_PASSWORD";

// ⚡ Adresse du serveur API (remplace par l'IP de ton PC)
const char* serverURL = "http://192.168.1.XXX:8000/api/measure";

// ⚡ Pins
const int soilPin = 34;    // Capteur sur GPIO34 (ADC)
const int ledGreen = 25;   // LED verte
const int ledRed = 26;     // LED rouge

// Seuil d'humidité (%) - sera synchronisé avec le serveur
int thresholdPercent = 35;

// Variables de calibration (à ajuster selon tes tests)
const int dryVal = 3000;  // valeur capteur sol sec
const int wetVal = 1200;  // valeur capteur sol humide

void setup() {
  Serial.begin(115200);
  pinMode(ledGreen, OUTPUT);
  pinMode(ledRed, OUTPUT);
  
  // Animation de démarrage
  for(int i = 0; i < 3; i++) {
    digitalWrite(ledGreen, HIGH);
    delay(200);
    digitalWrite(ledGreen, LOW);
    digitalWrite(ledRed, HIGH);
    delay(200);
    digitalWrite(ledRed, LOW);
  }

  // Connexion Wi-Fi
  Serial.println("\n🌱 Démarrage de la plante connectée...");
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("\n✅ Wi-Fi connecté !");
  Serial.print("📍 Adresse IP: ");
  Serial.println(WiFi.localIP());
  Serial.print("🌐 Serveur API: ");
  Serial.println(serverURL);
  
  // Flash LED verte = connexion OK
  for(int i = 0; i < 5; i++) {
    digitalWrite(ledGreen, HIGH);
    delay(100);
    digitalWrite(ledGreen, LOW);
    delay(100);
  }
}

void loop() {
  // Lecture du capteur
  int val = analogRead(soilPin);
  
  // Mapping valeur ADC → pourcentage
  int rawVal = val;
  if (val > dryVal) val = dryVal;
  if (val < wetVal) val = wetVal;
  int percent = map(val, dryVal, wetVal, 0, 100);
  
  // Affichage dans le moniteur série
  Serial.println("\n━━━━━━━━━━━━━━━━━━━━━━━━━");
  Serial.print("💧 Humidité du sol: ");
  Serial.print(percent);
  Serial.println(" %");
  Serial.print("📊 Valeur brute: ");
  Serial.println(rawVal);
  
  // Gestion des LEDs locales
  if (percent < thresholdPercent) {
    digitalWrite(ledRed, HIGH);
    digitalWrite(ledGreen, LOW);
    Serial.println("⚠️  Sol sec — Arrose la plante !");
  } else {
    digitalWrite(ledGreen, HIGH);
    digitalWrite(ledRed, LOW);
    Serial.println("✅ Sol humide");
  }
  
  // Envoi des données au serveur
  sendMeasureToServer(percent, rawVal);
  
  // Récupération du seuil depuis le serveur (optionnel)
  // fetchThresholdFromServer();
  
  delay(5000); // Lecture toutes les 5 secondes
}

/**
 * Envoie les mesures au serveur API
 */
void sendMeasureToServer(int percent, int rawValue) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverURL);
    http.addHeader("Content-Type", "application/json");
    
    // Construction du payload JSON
    String payload = "{\"percent\":" + String(percent) + 
                     ",\"raw_value\":" + String(rawValue) + "}";
    
    Serial.print("📤 Envoi vers serveur... ");
    int httpCode = http.POST(payload);
    
    if (httpCode > 0) {
      Serial.print("✅ Code HTTP: ");
      Serial.println(httpCode);
      
      if (httpCode == 200) {
        String response = http.getString();
        Serial.print("📥 Réponse: ");
        Serial.println(response);
      }
    } else {
      Serial.print("❌ Erreur HTTP: ");
      Serial.println(http.errorToString(httpCode));
    }
    
    http.end();
  } else {
    Serial.println("❌ Wi-Fi déconnecté");
    
    // Tentative de reconnexion
    WiFi.reconnect();
    delay(1000);
  }
}

/**
 * Récupère le seuil depuis le serveur (optionnel)
 * Permet de synchroniser le seuil défini dans l'interface web
 */
void fetchThresholdFromServer() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String thresholdURL = String(serverURL);
    thresholdURL.replace("/measure", "/threshold");
    
    http.begin(thresholdURL);
    int httpCode = http.GET();
    
    if (httpCode == 200) {
      String response = http.getString();
      // Parse simple du JSON {"threshold": 35}
      int startIdx = response.indexOf(":") + 1;
      int endIdx = response.indexOf("}");
      String thresholdStr = response.substring(startIdx, endIdx);
      thresholdStr.trim();
      
      int newThreshold = thresholdStr.toInt();
      if (newThreshold > 0 && newThreshold <= 100) {
        thresholdPercent = newThreshold;
        Serial.print("🔄 Seuil mis à jour: ");
        Serial.print(thresholdPercent);
        Serial.println("%");
      }
    }
    
    http.end();
  }
}
