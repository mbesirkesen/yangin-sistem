# Malatya Orman Yangını Erken Uyarı Sistemi

Malatya ili için IoT tabanlı orman yangını erken uyarı sisteminin gerçek zamanlı izleme paneli. Karanlık temalı, modern ve tamamen duyarlı bir web arayüzü sunar.

> **Not:** Bu proje eğitim ve gösterim amaçlıdır. Sensör verileri simüle edilmektedir; gerçek bir IoT altyapısına bağlı değildir.

## Canlı Demo

GitHub Pages etkinleştirildikten sonra demo adresi:

**https://mbesirkesen.github.io/yangin-sistem/**

## Özellikler

- **İnteraktif Harita** — Malatya ili haritası üzerinde ilçe bazlı sensör konumları
- **Gerçek Zamanlı İzleme** — 15 IoT sensörü (sıcaklık, nem, gaz, alev tespiti)
- **Görsel Göstergeler**
  - Yeşil daire: normal durum
  - Sarı üçgen: uyarı
  - Kırmızı alev ikonu: yüksek risk / yangın
- **Sensör Detayları** — Harita veya listeden tıklayarak metrik ve risk skoru görüntüleme
- **İl Ortalamaları** — Sıcaklık, nem ve gaz seviyesi göstergeleri
- **Trend Analizi** — Seçili sensör için 24 saatlik çizgi grafikleri
- **Uyarı Sistemi** — Risk seviyesine göre anlık uyarı tablosu
- **Duyarlı Tasarım** — Masaüstü, tablet ve mobil uyumlu arayüz

## Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Yapı | HTML5 |
| Stil | CSS3 (karanlık tema, animasyonlar) |
| Mantık | JavaScript (ES6+) |
| Harita | [Leaflet.js](https://leafletjs.com/) |
| Grafik | [Chart.js](https://www.chartjs.org/) |
| Harita katmanı | [OpenStreetMap](https://www.openstreetmap.org/) |

## Proje Yapısı

```
yangin-sistem/
├── index.html              # Ana HTML yapısı
├── styles.css              # Karanlık tema ve duyarlı düzen
├── script.js               # Harita, sensör verisi ve etkileşim
├── .github/workflows/      # GitHub Pages dağıtım iş akışı
├── LICENSE                 # MIT lisansı
└── README.md               # Dokümantasyon
```

## Kurulum ve Çalıştırma

Bu proje saf HTML/CSS/JS olduğu için herhangi bir derleme adımı gerekmez.

### Yerel olarak

1. Depoyu klonlayın:

```bash
git clone https://github.com/mbesirkesen/yangin-sistem.git
cd yangin-sistem
```

2. `index.html` dosyasını tarayıcıda açın veya basit bir yerel sunucu kullanın:

```bash
# Python 3
python3 -m http.server 8080

# Node.js (npx)
npx serve .
```

3. Tarayıcıda `http://localhost:8080` adresine gidin.

### GitHub Pages

1. GitHub deposunda **Settings → Pages** bölümüne gidin.
2. **Source** olarak **GitHub Actions** seçin.
3. `main` dalına push yapıldığında `.github/workflows/pages.yml` otomatik olarak siteyi yayınlar.

## İzlenen İlçeler

Akçadağ · Battalgazi · Yeşilyurt · Doğanşehir · Hekimhan · Darende · Yazıhan · Kuluncak · Arapgir · Arguvan · Pütürge · Kale

## Sensör Verileri

Her sensör şu metrikleri izler:

| Metrik | Aralık |
|--------|--------|
| Sıcaklık | 15–40 °C |
| Nem | %20–80 |
| Gaz seviyesi (MQ-2) | 50–600 |
| Alev tespiti | Evet / Hayır |
| Risk skoru | 0–100 |
| Pil seviyesi | %0–100 |

## Risk Seviyeleri

| Durum | Renk | Koşul |
|-------|------|-------|
| Normal | Yeşil | Risk < %30 |
| Uyarı | Sarı | Risk %30–50 |
| Yüksek Risk | Turuncu | Risk %50–70 |
| Yangın | Kırmızı | Risk > %70 veya alev tespiti |

## Tarayıcı Desteği

Chrome, Firefox, Safari ve Edge'in güncel sürümleri desteklenir.

## Özelleştirme

### Harita teması

`script.js` içinde harita katmanını değiştirebilirsiniz:

```javascript
// Varsayılan: OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {...})

// Alternatif: Karanlık tema (script.js içinde yorum satırını kaldırın)
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {...})
```

### Yeni sensör ekleme

`script.js` dosyasındaki `sensors` dizisine yeni bir giriş ekleyin:

```javascript
{
    id: 'Sensör-Ilce-XX',
    district: 'İlçe Adı',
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

## Katkıda Bulunma

1. Depoyu fork edin
2. Yeni bir dal oluşturun (`git checkout -b ozellik/yeni-ozellik`)
3. Değişikliklerinizi commit edin
4. Dalınızı push edip Pull Request açın

## Lisans

Bu proje [MIT Lisansı](LICENSE) altında yayınlanmaktadır.

## İlham Kaynakları

- [Global Forest Watch](https://www.globalforestwatch.org/)
- [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/)
- Modern GIS izleme araçları
