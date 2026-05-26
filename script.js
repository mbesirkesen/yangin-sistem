// Malatya Province Coordinates (center)
const MALATYA_CENTER = [38.3552, 38.3095];
const MALATYA_BOUNDS = [
    [37.8, 37.8],  // Southwest
    [39.0, 39.0]   // Northeast
];

// Sensor Data - Real locations in Malatya districts
const sensors = [
    { id: 'Sensör-Akçadağ-01', district: 'Akçadağ', lat: 38.3394, lng: 37.9708, status: 'normal', risk: 15, temp: 22, humidity: 65, gas: 120, flame: false, battery: 92 },
    { id: 'Sensör-Battalgazi-02', district: 'Battalgazi', lat: 38.3889, lng: 38.3536, status: 'normal', risk: 12, temp: 24, humidity: 58, gas: 95, flame: false, battery: 88 },
    { id: 'Sensör-Yeşilyurt-03', district: 'Yeşilyurt', lat: 38.2956, lng: 38.2511, status: 'warning', risk: 45, temp: 28, humidity: 42, gas: 280, flame: false, battery: 85 },
    { id: 'Sensör-Doğanşehir-04', district: 'Doğanşehir', lat: 38.0917, lng: 37.8781, status: 'normal', risk: 18, temp: 21, humidity: 68, gas: 110, flame: false, battery: 94 },
    { id: 'Sensör-Hekimhan-05', district: 'Hekimhan', lat: 38.8167, lng: 37.9333, status: 'normal', risk: 22, temp: 23, humidity: 62, gas: 135, flame: false, battery: 90 },
    { id: 'Sensör-Darende-06', district: 'Darende', lat: 38.5500, lng: 37.5167, status: 'normal', risk: 20, temp: 22, humidity: 64, gas: 125, flame: false, battery: 91 },
    { id: 'Sensör-Yazıhan-07', district: 'Yazıhan', lat: 38.5833, lng: 38.1833, status: 'warning', risk: 52, temp: 30, humidity: 38, gas: 320, flame: false, battery: 82 },
    { id: 'Sensör-Kuluncak-08', district: 'Kuluncak', lat: 38.8833, lng: 37.6667, status: 'normal', risk: 25, temp: 20, humidity: 70, gas: 140, flame: false, battery: 89 },
    { id: 'Sensör-Arapgir-09', district: 'Arapgir', lat: 39.0333, lng: 38.4833, status: 'normal', risk: 16, temp: 19, humidity: 72, gas: 105, flame: false, battery: 93 },
    { id: 'Sensör-Arguvan-10', district: 'Arguvan', lat: 38.7833, lng: 38.2667, status: 'normal', risk: 19, temp: 21, humidity: 66, gas: 115, flame: false, battery: 92 },
    { id: 'Sensör-Pütürge-11', district: 'Pütürge', lat: 38.1667, lng: 38.6833, status: 'high-risk', risk: 68, temp: 32, humidity: 35, gas: 450, flame: false, battery: 78 },
    { id: 'Sensör-Kale-12', district: 'Kale', lat: 38.4000, lng: 38.7500, status: 'normal', risk: 14, temp: 20, humidity: 69, gas: 100, flame: false, battery: 95 },
    { id: 'Sensör-Akçadağ-13', district: 'Akçadağ', lat: 38.2800, lng: 37.9200, status: 'normal', risk: 17, temp: 22, humidity: 63, gas: 118, flame: false, battery: 90 },
    { id: 'Sensör-Doğanşehir-14', district: 'Doğanşehir', lat: 38.1200, lng: 37.9000, status: 'warning', risk: 48, temp: 29, humidity: 40, gas: 295, flame: false, battery: 84 },
    { id: 'Sensör-Yeşilyurt-15', district: 'Yeşilyurt', lat: 38.3200, lng: 38.2800, status: 'normal', risk: 21, temp: 23, humidity: 61, gas: 130, flame: false, battery: 91 }
];

// Initialize Map
let map;
let markers = [];
let trendChart;
let selectedSensor = null;

function initMap() {
    map = L.map('map', {
        center: MALATYA_CENTER,
        zoom: 10,
        minZoom: 9,
        maxZoom: 15,
        zoomControl: true,
        attributionControl: true
    });

    // Add OpenStreetMap tile layer with dark theme
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Alternative: Use CartoDB dark theme (uncomment to use)
    // L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    //     attribution: '© OpenStreetMap contributors © CARTO',
    //     subdomains: 'abcd',
    //     maxZoom: 19
    // }).addTo(map);

    // Set map bounds to Malatya province
    map.setMaxBounds(MALATYA_BOUNDS);

    // Add sensor markers
    sensors.forEach(sensor => {
        addSensorMarker(sensor);
    });

    // Initialize sensor list
    updateSensorList();
    
    // Initialize charts
    initCharts();
    
    // Update overall status
    updateOverallStatus();
    
    // Start real-time updates
    startRealTimeUpdates();
}

function addSensorMarker(sensor) {
    const icon = getMarkerIcon(sensor.status);
    
    const marker = L.marker([sensor.lat, sensor.lng], { icon: icon })
        .addTo(map)
        .on('click', () => {
            openSensorPopup(sensor);
            selectSensor(sensor.id);
        });

    markers.push({ marker, sensor });
}

function getMarkerIcon(status) {
    const iconSize = 32;
    const iconAnchor = [16, 16];
    
    let html, className;
    
    switch(status) {
        case 'normal':
            html = '<div class="marker-normal"></div>';
            className = 'marker-normal-container';
            break;
        case 'warning':
            html = '<div class="marker-warning">⚠</div>';
            className = 'marker-warning-container';
            break;
        case 'high-risk':
            html = '<div class="marker-high-risk">🔥</div>';
            className = 'marker-high-risk-container';
            break;
        case 'fire':
            html = '<div class="marker-fire">🔥</div>';
            className = 'marker-fire-container';
            break;
        default:
            html = '<div class="marker-normal"></div>';
            className = 'marker-normal-container';
    }
    
    return L.divIcon({
        html: html,
        className: className,
        iconSize: [iconSize, iconSize],
        iconAnchor: iconAnchor
    });
}

// Add marker styles
const markerStyles = `
    <style>
        .marker-normal-container {
            background: transparent;
            border: none;
        }
        .marker-normal {
            width: 24px;
            height: 24px;
            background: #34a853;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
        .marker-warning-container {
            background: transparent;
            border: none;
        }
        .marker-warning {
            width: 0;
            height: 0;
            border-left: 12px solid transparent;
            border-right: 12px solid transparent;
            border-bottom: 20px solid #fbbc04;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
            font-size: 10px;
            text-align: center;
            line-height: 20px;
            color: #000;
        }
        .marker-high-risk-container,
        .marker-fire-container {
            background: transparent;
            border: none;
        }
        .marker-high-risk,
        .marker-fire {
            font-size: 28px;
            filter: drop-shadow(0 2px 8px rgba(234,67,53,0.6));
            animation: flamePulse 1.5s ease-in-out infinite;
        }
        @keyframes flamePulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.8; }
        }
    </style>
`;
document.head.insertAdjacentHTML('beforeend', markerStyles);

function openSensorPopup(sensor) {
    const popup = document.getElementById('sensorPopup');
    const sensorData = sensors.find(s => s.id === sensor.id || s.id === sensor);
    
    if (!sensorData) return;
    
    document.getElementById('popupSensorId').textContent = sensorData.id;
    document.getElementById('popupDistrict').textContent = sensorData.district;
    document.getElementById('popupTemp').textContent = `${sensorData.temp}°C`;
    document.getElementById('popupHumidity').textContent = `${sensorData.humidity}%`;
    document.getElementById('popupGas').textContent = sensorData.gas;
    document.getElementById('popupFlame').textContent = sensorData.flame ? 'Evet' : 'Hayır';
    
    // Update risk gauge
    updateRiskGauge(sensorData.risk);
    
    popup.classList.add('active');
    selectedSensor = sensorData;
    
    // Update trend chart
    updateTrendChart(sensorData);
}

function updateRiskGauge(risk) {
    const gauge = document.getElementById('gaugeProgress');
    const gaugeText = document.getElementById('gaugeText');
    const circumference = 2 * Math.PI * 50; // radius = 50
    const offset = circumference - (risk / 100) * circumference;
    
    gauge.style.strokeDashoffset = offset;
    gaugeText.textContent = risk;
    
    // Update color based on risk
    gauge.className = 'gauge-progress';
    if (risk < 30) {
        gauge.classList.add('low');
    } else if (risk < 50) {
        gauge.classList.add('medium');
    } else if (risk < 70) {
        gauge.classList.add('high');
    } else {
        gauge.classList.add('critical');
    }
}

function closeSensorPopup() {
    document.getElementById('sensorPopup').classList.remove('active');
    selectedSensor = null;
}

function selectSensor(sensorId) {
    // Update sensor list active state
    document.querySelectorAll('.sensor-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.sensorId === sensorId) {
            item.classList.add('active');
        }
    });
}

function updateSensorList() {
    const sensorList = document.getElementById('sensorList');
    sensorList.innerHTML = '';
    
    sensors.forEach(sensor => {
        const item = document.createElement('div');
        item.className = 'sensor-item';
        item.dataset.sensorId = sensor.id;
        
        const statusClass = sensor.status === 'normal' ? 'normal' : 
                           sensor.status === 'warning' ? 'warning' : 
                           sensor.status === 'high-risk' ? 'high-risk' : 'fire';
        
        const riskClass = sensor.risk < 30 ? 'low' : 
                         sensor.risk < 50 ? 'medium' : 
                         sensor.risk < 70 ? 'high' : 'critical';
        
        item.innerHTML = `
            <div class="sensor-item-header">
                <div class="sensor-status-icon ${statusClass}"></div>
                <div class="sensor-id">${sensor.id}</div>
            </div>
            <div class="sensor-district">${sensor.district}</div>
            <div class="sensor-time">Son güncelleme: ${getTimeAgo()}</div>
            <div class="sensor-risk-bar">
                <div class="sensor-risk-fill ${riskClass}" style="width: ${sensor.risk}%"></div>
            </div>
        `;
        
        item.addEventListener('click', () => {
            openSensorPopup(sensor);
            selectSensor(sensor.id);
        });
        
        sensorList.appendChild(item);
    });
}

function getTimeAgo() {
    const minutes = Math.floor(Math.random() * 5) + 1;
    return `${minutes} dk önce`;
}

function initCharts() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    // Generate 24 hours of data
    const labels = [];
    const tempData = [];
    const humidityData = [];
    const gasData = [];
    
    for (let i = 23; i >= 0; i--) {
        const date = new Date();
        date.setHours(date.getHours() - i);
        labels.push(date.getHours() + ':00');
        
        // Generate realistic data with some variation
        tempData.push(20 + Math.random() * 10);
        humidityData.push(50 + Math.random() * 20);
        gasData.push(100 + Math.random() * 200);
    }
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Sıcaklık (°C)',
                    data: tempData,
                    borderColor: '#ff9800',
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Nem (%)',
                    data: humidityData,
                    borderColor: '#34a853',
                    backgroundColor: 'rgba(52, 168, 83, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y1'
                },
                {
                    label: 'Gaz',
                    data: gasData,
                    borderColor: '#fbbc04',
                    backgroundColor: 'rgba(251, 188, 4, 0.1)',
                    tension: 0.4,
                    yAxisID: 'y2'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#9aa0a6',
                        font: {
                            size: 10
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#9aa0a6',
                        font: {
                            size: 9
                        },
                        maxTicksLimit: 6
                    },
                    grid: {
                        color: '#2d3748'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    ticks: {
                        color: '#9aa0a6',
                        font: {
                            size: 9
                        }
                    },
                    grid: {
                        color: '#2d3748'
                    }
                },
                y1: {
                    type: 'linear',
                    display: false,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    }
                },
                y2: {
                    type: 'linear',
                    display: false,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

function updateTrendChart(sensor) {
    if (!trendChart) return;
    
    // Generate trend data for selected sensor
    const tempData = [];
    const humidityData = [];
    const gasData = [];
    
    for (let i = 23; i >= 0; i--) {
        // Add some variation around sensor's current values
        tempData.push(sensor.temp + (Math.random() - 0.5) * 4);
        humidityData.push(sensor.humidity + (Math.random() - 0.5) * 10);
        gasData.push(sensor.gas + (Math.random() - 0.5) * 50);
    }
    
    trendChart.data.datasets[0].data = tempData;
    trendChart.data.datasets[1].data = humidityData;
    trendChart.data.datasets[2].data = gasData;
    trendChart.update();
}

function updateProvinceAverages() {
    const avgTemp = sensors.reduce((sum, s) => sum + s.temp, 0) / sensors.length;
    const avgHumidity = sensors.reduce((sum, s) => sum + s.humidity, 0) / sensors.length;
    const avgGas = sensors.reduce((sum, s) => sum + s.gas, 0) / sensors.length;
    
    document.getElementById('avgTempText').textContent = `${avgTemp.toFixed(1)}°C`;
    document.getElementById('avgHumidityText').textContent = `${avgHumidity.toFixed(1)}%`;
    document.getElementById('avgGasText').textContent = Math.round(avgGas);
    
    // Update gauge animations
    updateSmallGauge('temp', avgTemp, 40);
    updateSmallGauge('humidity', avgHumidity, 100);
    updateSmallGauge('gas', avgGas, 500);
}

function updateSmallGauge(type, value, max) {
    const percentage = Math.min((value / max) * 100, 100);
    const circumference = 2 * Math.PI * 40; // radius = 40
    const offset = circumference - (percentage / 100) * circumference;
    
    const gauge = document.querySelector(`.${type}-gauge`);
    if (gauge) {
        gauge.style.strokeDashoffset = offset;
    }
}

function updateOverallStatus() {
    const statusCircle = document.getElementById('statusCircle');
    const statusText = document.getElementById('statusText');
    
    // Count sensors by status
    const fireCount = sensors.filter(s => s.status === 'fire').length;
    const highRiskCount = sensors.filter(s => s.status === 'high-risk').length;
    const warningCount = sensors.filter(s => s.status === 'warning').length;
    
    if (fireCount > 0) {
        statusCircle.className = 'status-circle fire';
        statusText.textContent = 'Yangın';
    } else if (highRiskCount > 0) {
        statusCircle.className = 'status-circle high-risk';
        statusText.textContent = 'Yüksek Risk';
    } else if (warningCount > 0) {
        statusCircle.className = 'status-circle warning';
        statusText.textContent = 'Uyarı';
    } else {
        statusCircle.className = 'status-circle';
        statusText.textContent = 'Normal';
    }
}

function updateAlertsTable() {
    const tableBody = document.getElementById('alertsTableBody');
    tableBody.innerHTML = '';
    
    // Get sensors with warnings or higher
    const alerts = sensors
        .filter(s => s.status !== 'normal')
        .sort((a, b) => {
            const priority = { 'fire': 4, 'high-risk': 3, 'warning': 2, 'normal': 1 };
            return priority[b.status] - priority[a.status];
        })
        .slice(0, 10); // Show last 10 alerts
    
    alerts.forEach(sensor => {
        const row = document.createElement('tr');
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const riskClass = sensor.status === 'warning' ? 'warning' : 
                         sensor.status === 'high-risk' ? 'high' : 'critical';
        const riskText = sensor.status === 'warning' ? 'Uyarı' : 
                        sensor.status === 'high-risk' ? 'Yüksek' : 'Kritik';
        
        row.innerHTML = `
            <td>${timeStr}</td>
            <td>${sensor.id}</td>
            <td>${sensor.district}</td>
            <td><span class="alert-risk ${riskClass}">${riskText}</span></td>
            <td>Sıcaklık: ${sensor.temp}°C, Risk: ${sensor.risk}%</td>
        `;
        
        tableBody.appendChild(row);
    });
}

function updateFooterStats() {
    const activeCount = sensors.length;
    const avgBattery = sensors.reduce((sum, s) => sum + s.battery, 0) / sensors.length;
    const warningCount = sensors.filter(s => s.status === 'warning').length;
    const criticalCount = sensors.filter(s => s.status === 'high-risk' || s.status === 'fire').length;
    
    document.getElementById('activeSensors').textContent = `${activeCount}/${activeCount}`;
    document.getElementById('avgBattery').textContent = `${Math.round(avgBattery)}%`;
    document.getElementById('warningCount').textContent = warningCount;
    document.getElementById('criticalCount').textContent = criticalCount;
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    const dateStr = now.toLocaleDateString('tr-TR', options);
    document.getElementById('datetime').textContent = dateStr;
}

function startRealTimeUpdates() {
    // Update time every second
    setInterval(updateDateTime, 1000);
    updateDateTime();
    
    // Simulate sensor data updates every 5 seconds
    setInterval(() => {
        sensors.forEach(sensor => {
            // Simulate small variations in sensor readings
            sensor.temp += (Math.random() - 0.5) * 2;
            sensor.temp = Math.max(15, Math.min(40, sensor.temp));
            
            sensor.humidity += (Math.random() - 0.5) * 3;
            sensor.humidity = Math.max(20, Math.min(80, sensor.humidity));
            
            sensor.gas += (Math.random() - 0.5) * 20;
            sensor.gas = Math.max(50, Math.min(600, sensor.gas));
            
            // Update risk score based on readings
            sensor.risk = calculateRisk(sensor.temp, sensor.humidity, sensor.gas);
            
            // Update status based on risk
            if (sensor.risk >= 80) {
                sensor.status = 'fire';
            } else if (sensor.risk >= 60) {
                sensor.status = 'high-risk';
            } else if (sensor.risk >= 40) {
                sensor.status = 'warning';
            } else {
                sensor.status = 'normal';
            }
            
            // Update marker
            const markerData = markers.find(m => m.sensor.id === sensor.id);
            if (markerData) {
                const newIcon = getMarkerIcon(sensor.status);
                markerData.marker.setIcon(newIcon);
            }
        });
        
        // Update UI
        updateSensorList();
        updateOverallStatus();
        updateProvinceAverages();
        updateAlertsTable();
        updateFooterStats();
        
        // Update popup if open
        if (selectedSensor) {
            const updatedSensor = sensors.find(s => s.id === selectedSensor.id);
            if (updatedSensor) {
                openSensorPopup(updatedSensor);
            }
        }
    }, 5000);
    
    // Initial updates
    updateProvinceAverages();
    updateAlertsTable();
    updateFooterStats();
}

function calculateRisk(temp, humidity, gas) {
    let risk = 0;
    
    // Temperature factor (0-40 points)
    if (temp > 30) risk += 40;
    else if (temp > 25) risk += 25;
    else if (temp > 20) risk += 10;
    
    // Humidity factor (0-30 points) - lower humidity = higher risk
    if (humidity < 35) risk += 30;
    else if (humidity < 45) risk += 20;
    else if (humidity < 55) risk += 10;
    
    // Gas factor (0-30 points)
    if (gas > 400) risk += 30;
    else if (gas > 300) risk += 20;
    else if (gas > 200) risk += 10;
    
    return Math.min(100, Math.round(risk));
}

// Sidebar collapse functionality
document.getElementById('collapseLeft').addEventListener('click', (e) => {
    e.stopPropagation();
    const sidebar = document.getElementById('leftSidebar');
    sidebar.classList.toggle('collapsed');
});

document.getElementById('collapseRight').addEventListener('click', (e) => {
    e.stopPropagation();
    const sidebar = document.getElementById('rightSidebar');
    sidebar.classList.toggle('collapsed');
});

// Close popup
document.getElementById('closePopup').addEventListener('click', closeSensorPopup);

// Emergency button
document.getElementById('emergencyBtn').addEventListener('click', () => {
    if (confirm('Acil alarm bildirimi gönderilsin mi? Bu işlem acil servisleri uyaracaktır.')) {
        alert('Acil alarm bildirimi gönderildi!');
    }
});

// Mobile tab functionality
function initMobileTabs() {
    document.querySelectorAll('.mobile-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Remove active class from all tabs
            document.querySelectorAll('.mobile-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show/hide sections
            if (tabName === 'map') {
                document.getElementById('leftSidebar').classList.remove('active');
                document.getElementById('rightSidebar').classList.remove('active');
            } else if (tabName === 'sensors') {
                document.getElementById('leftSidebar').classList.add('active');
                document.getElementById('rightSidebar').classList.remove('active');
            } else if (tabName === 'stats') {
                document.getElementById('leftSidebar').classList.remove('active');
                document.getElementById('rightSidebar').classList.add('active');
            }
        });
    });
}

// Initialize gauges on load
function initializeGauges() {
    // Set initial gauge states for large gauge
    const largeGauge = document.getElementById('gaugeProgress');
    if (largeGauge) {
        largeGauge.style.strokeDasharray = '314';
        largeGauge.style.strokeDashoffset = '314';
    }
    
    // Set initial gauge states for small gauges
    const smallGauges = document.querySelectorAll('.gauge-svg-small circle.gauge-progress');
    smallGauges.forEach(gauge => {
        gauge.style.strokeDasharray = '251';
        gauge.style.strokeDashoffset = '251';
    });
    
    // Update province averages after initialization
    setTimeout(updateProvinceAverages, 100);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeGauges();
        initMap();
        initMobileTabs();
    });
} else {
    initializeGauges();
    initMap();
    initMobileTabs();
}

