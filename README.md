# Malatya Orman Yangını Erken Uyarı Sistemi

Professional, modern, dark-themed web dashboard for a real-time IoT-based forest fire early warning system exclusively for Malatya province, Turkey.

## Features

- **Interactive Map**: High-resolution map of Malatya province showing all districts with strategic sensor placement
- **Real-time Monitoring**: 15 IoT sensors monitoring temperature, humidity, gas levels, and flame detection
- **Visual Indicators**: 
  - Green circles for normal status
  - Yellow triangles for warnings
  - Red flame icons with pulsing animation for high risk/fire
- **Sensor Details**: Click any sensor marker to view detailed metrics and risk score
- **Province Averages**: Circular gauges showing overall temperature, humidity, and gas levels
- **Trend Analysis**: 24-hour line charts for selected sensor data
- **Alert System**: Real-time alerts table with risk level indicators
- **Responsive Design**: Fully responsive with mobile-optimized layout

## Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern dark theme with animations
- **JavaScript (ES6+)**: Interactive functionality
- **Leaflet.js**: Interactive map library
- **Chart.js**: Data visualization
- **OpenStreetMap**: Map tiles

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Dark theme styling and responsive layout
├── script.js       # Map initialization, sensor data, and interactivity
└── README.md       # Documentation
```

## Usage

1. Open `index.html` in a modern web browser
2. The dashboard will automatically load with:
   - Interactive map of Malatya province
   - 15 sensor markers across different districts
   - Real-time data updates every 5 seconds
   - Live clock and date display

## Key Districts Monitored

- Akçadağ
- Battalgazi
- Yeşilyurt
- Doğanşehir
- Hekimhan
- Darende
- Yazıhan
- Kuluncak
- Arapgir
- Arguvan
- Pütürge
- Kale

## Sensor Data

Each sensor monitors:
- **Temperature** (°C): 15-40°C range
- **Humidity** (%): 20-80% range
- **Gas Level** (MQ-2): 50-600 range
- **Flame Detection**: Boolean
- **Risk Score**: 0-100 calculated from environmental factors
- **Battery Level**: 0-100%

## Status Levels

- **Normal** (Green): Risk < 30%
- **Warning** (Yellow): Risk 30-50%
- **High Risk** (Orange): Risk 50-70%
- **Fire** (Red): Risk > 70% or flame detected

## Responsive Breakpoints

- **Desktop**: Full layout with all sidebars visible
- **Tablet** (≤1024px): Collapsible sidebars, mobile tabs
- **Mobile** (≤768px): Stacked layout, simplified header/footer

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Changing Map Style

In `script.js`, you can switch between map tile providers:

```javascript
// Current: OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {...})

// Alternative: Dark theme (uncomment in script.js)
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {...})
```

### Adding More Sensors

Edit the `sensors` array in `script.js`:

```javascript
{
    id: 'Sensör-District-XX',
    district: 'District Name',
    lat: 38.xxxx,
    lng: 38.xxxx,
    status: 'normal',
    risk: 15,
    temp: 22,
    humidity: 65,
    gas: 120,
    flame: false,
    battery: 92
}
```

## License

This project is created for educational and demonstration purposes.

## Inspiration

- Global Forest Watch
- NASA FIRMS Wildfire Dashboard
- Modern GIS Monitoring Tools

