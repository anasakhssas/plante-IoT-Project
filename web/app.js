// Configuration
const API_BASE = '';
const REFRESH_INTERVAL = 5000; // 5 secondes
const CHART_MAX_POINTS = 50;

// État global
let chart = null;
let currentThreshold = 35;

// Éléments DOM
const elements = {
    humidityValue: document.getElementById('humidityValue'),
    gaugeFill: document.getElementById('gaugeFill'),
    humidityGauge: document.getElementById('humidityGauge'),
    ledGreen: document.getElementById('ledGreen'),
    ledRed: document.getElementById('ledRed'),
    statusText: document.getElementById('statusText'),
    lastUpdate: document.getElementById('lastUpdate'),
    totalMeasures: document.getElementById('totalMeasures'),
    thresholdSlider: document.getElementById('thresholdSlider'),
    thresholdValue: document.getElementById('thresholdValue'),
    updateThresholdBtn: document.getElementById('updateThresholdBtn'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn')
};

// Initialisation du graphique
function initChart() {
    const ctx = document.getElementById('humidityChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Humidité du sol (%)',
                data: [],
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 3,
                pointHoverRadius: 6
            }, {
                label: 'Seuil d\'alerte',
                data: [],
                borderColor: '#ff9800',
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#eaeaea',
                        font: { size: 14 }
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#a0a0a0', maxRotation: 45 },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { 
                        color: '#a0a0a0',
                        callback: value => value + '%'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        }
    });
}

// Mise à jour de l'affichage
function updateDisplay(humidity, alert) {
    // Jauge
    elements.humidityValue.textContent = humidity;
    elements.humidityGauge.style.setProperty('--humidity', humidity);
    
    // Couleur de la jauge selon l'état
    const gaugeColor = alert ? '#f44336' : '#4CAF50';
    elements.humidityGauge.style.background = `conic-gradient(
        ${gaugeColor} 0deg,
        ${gaugeColor} ${humidity * 3.6}deg,
        #2a2a3e ${humidity * 3.6}deg,
        #2a2a3e 360deg
    )`;
    elements.humidityGauge.style.boxShadow = `0 0 20px ${gaugeColor}80`;
    
    // LEDs
    elements.ledGreen.classList.toggle('active', !alert);
    elements.ledRed.classList.toggle('active', alert);
    
    // Texte de statut
    elements.statusText.textContent = alert 
        ? '⚠️ Sol sec - Arrosage nécessaire !' 
        : '✅ Sol humide - Tout va bien';
    elements.statusText.style.color = alert ? '#f44336' : '#4CAF50';
}

// Formater la date
function formatDate(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'À l\'instant';
    if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)}h`;
    
    return date.toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Récupérer le statut
async function fetchStatus() {
    try {
        const response = await fetch(`${API_BASE}/api/status`);
        const data = await response.json();
        
        if (data.current_humidity !== null) {
            updateDisplay(data.current_humidity, data.alert);
            elements.lastUpdate.textContent = formatDate(data.last_update);
        }
        
        elements.totalMeasures.textContent = data.total_measurements;
        currentThreshold = data.threshold;
        
    } catch (error) {
        console.error('Erreur lors de la récupération du statut:', error);
        elements.statusText.textContent = '❌ Erreur de connexion';
        elements.statusText.style.color = '#f44336';
    }
}

// Récupérer l'historique
async function fetchHistory() {
    try {
        const response = await fetch(`${API_BASE}/api/measurements?limit=${CHART_MAX_POINTS}`);
        const result = await response.json();
        const measurements = result.data;
        
        if (measurements && measurements.length > 0) {
            // Mise à jour du graphique
            chart.data.labels = measurements.map(m => {
                const date = new Date(m.timestamp);
                return date.toLocaleTimeString('fr-FR', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                });
            });
            
            chart.data.datasets[0].data = measurements.map(m => m.percent);
            chart.data.datasets[1].data = measurements.map(() => currentThreshold);
            chart.update('none'); // Animation désactivée pour fluidité
        }
        
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'historique:', error);
    }
}

// Mettre à jour le seuil
async function updateThreshold() {
    const newThreshold = parseInt(elements.thresholdSlider.value);
    
    try {
        const response = await fetch(`${API_BASE}/api/threshold`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ threshold: newThreshold })
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            currentThreshold = newThreshold;
            showNotification('✅ Seuil mis à jour avec succès', 'success');
            fetchHistory(); // Mettre à jour le graphique
        }
    } catch (error) {
        console.error('Erreur lors de la mise à jour du seuil:', error);
        showNotification('❌ Erreur lors de la mise à jour', 'error');
    }
}

// Effacer l'historique
async function clearHistory() {
    if (!confirm('Êtes-vous sûr de vouloir effacer tout l\'historique ?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/measurements`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
            chart.data.labels = [];
            chart.data.datasets[0].data = [];
            chart.data.datasets[1].data = [];
            chart.update();
            
            elements.totalMeasures.textContent = '0';
            showNotification('🗑️ Historique effacé', 'success');
        }
    } catch (error) {
        console.error('Erreur lors de l\'effacement:', error);
        showNotification('❌ Erreur lors de l\'effacement', 'error');
    }
}

// Notification toast
function showNotification(message, type = 'info') {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Event listeners
elements.thresholdSlider.addEventListener('input', (e) => {
    elements.thresholdValue.textContent = e.target.value;
});

elements.updateThresholdBtn.addEventListener('click', updateThreshold);
elements.clearHistoryBtn.addEventListener('click', clearHistory);

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    
    // Premier chargement
    fetchStatus();
    fetchHistory();
    
    // Actualisation périodique
    setInterval(() => {
        fetchStatus();
        fetchHistory();
    }, REFRESH_INTERVAL);
});

// Animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
